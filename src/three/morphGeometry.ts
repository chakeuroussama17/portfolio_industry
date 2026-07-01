/**
 * Builds two co-indexed vertex layouts that share the same point count:
 *   - a mechanical GEAR wheel (the "machine" state)
 *   - a layered NEURAL NETWORK graph (the "AI" state)
 *
 * The hero scene lerps each point from its gear position to its net position
 * (machine -> intelligence) while cross-fading two edge sets, so the structure
 * appears to "rewire" itself. Topology is fixed; only positions interpolate.
 */

export interface MorphData {
  count: number;
  gearPositions: Float32Array; // count * 3
  netPositions: Float32Array; // count * 3
  gearEdges: Uint16Array; // pairs of indices
  netEdges: Uint16Array; // pairs of indices
  /** per-point size weighting (joints slightly larger) */
  sizes: Float32Array;
}

const RIM_COUNT = 72; // 12 teeth * 6 points
const HUB_COUNT = 24;
const SPOKE_COUNT = 12;

const NET_LAYERS = [16, 24, 28, 24, 16]; // sums to 108

export function buildMorphData(): MorphData {
  const gearCount = RIM_COUNT + HUB_COUNT + SPOKE_COUNT; // 108
  const netCount = NET_LAYERS.reduce((a, b) => a + b, 0); // 108
  const count = Math.max(gearCount, netCount);

  const gearPositions = new Float32Array(count * 3);
  const netPositions = new Float32Array(count * 3);
  const sizes = new Float32Array(count).fill(1);

  // ---------------------------------------------------------------
  // GEAR layout (XY plane, near-flat disc)
  // ---------------------------------------------------------------
  const outerR = 2.15;
  const valleyR = 1.78;
  const hubR = 0.8;
  const spokeR = (hubR + valleyR) / 2;

  // rim — alternating tip / valley radius produces square gear teeth
  for (let i = 0; i < RIM_COUNT; i++) {
    const a = (i / RIM_COUNT) * Math.PI * 2;
    const phase = i % 6;
    const r = phase < 3 ? outerR : valleyR;
    gearPositions[i * 3] = Math.cos(a) * r;
    gearPositions[i * 3 + 1] = Math.sin(a) * r;
    gearPositions[i * 3 + 2] = Math.sin(a * 3) * 0.04; // micro depth
  }
  // hub ring
  for (let j = 0; j < HUB_COUNT; j++) {
    const idx = RIM_COUNT + j;
    const a = (j / HUB_COUNT) * Math.PI * 2;
    gearPositions[idx * 3] = Math.cos(a) * hubR;
    gearPositions[idx * 3 + 1] = Math.sin(a) * hubR;
    gearPositions[idx * 3 + 2] = 0;
    sizes[idx] = 1.3;
  }
  // spoke midpoints (one per tooth center)
  for (let k = 0; k < SPOKE_COUNT; k++) {
    const idx = RIM_COUNT + HUB_COUNT + k;
    const a = (k / SPOKE_COUNT) * Math.PI * 2;
    gearPositions[idx * 3] = Math.cos(a) * spokeR;
    gearPositions[idx * 3 + 1] = Math.sin(a) * spokeR;
    gearPositions[idx * 3 + 2] = 0;
  }

  // ---------------------------------------------------------------
  // NEURAL NET layout (layered, spread in 3D)
  // ---------------------------------------------------------------
  const width = 4.3;
  const height = 3.25;
  const L = NET_LAYERS.length;
  const layerStart: number[] = [];
  {
    let cursor = 0;
    for (let l = 0; l < L; l++) {
      layerStart[l] = cursor;
      const s = NET_LAYERS[l];
      const x = (l / (L - 1) - 0.5) * width;
      for (let m = 0; m < s; m++) {
        const idx = cursor + m;
        const y = s > 1 ? (m / (s - 1) - 0.5) * height : 0;
        // deterministic pseudo-random depth so it reads as a 3D cloud
        const z = Math.sin(idx * 12.9898) * 0.6;
        netPositions[idx * 3] = x;
        netPositions[idx * 3 + 1] = y;
        netPositions[idx * 3 + 2] = z;
        // edge (input/output) layers slightly emphasised
        if (l === 0 || l === L - 1) sizes[idx] = Math.max(sizes[idx], 1.25);
      }
      cursor += s;
    }
  }

  // ---------------------------------------------------------------
  // EDGES
  // ---------------------------------------------------------------
  const gearEdgeList: number[] = [];
  // rim outline (closed loop)
  for (let i = 0; i < RIM_COUNT; i++) {
    gearEdgeList.push(i, (i + 1) % RIM_COUNT);
  }
  // hub ring (closed loop)
  for (let j = 0; j < HUB_COUNT; j++) {
    gearEdgeList.push(RIM_COUNT + j, RIM_COUNT + ((j + 1) % HUB_COUNT));
  }
  // spokes: hub -> spoke-mid -> rim tip
  for (let k = 0; k < SPOKE_COUNT; k++) {
    const spoke = RIM_COUNT + HUB_COUNT + k;
    const hub = RIM_COUNT + ((k * 2) % HUB_COUNT);
    const rimTip = (k * 6 + 1) % RIM_COUNT; // middle of a tooth's tip
    gearEdgeList.push(hub, spoke, spoke, rimTip);
  }

  const netEdgeList: number[] = [];
  for (let l = 0; l < L - 1; l++) {
    const s = NET_LAYERS[l];
    const sNext = NET_LAYERS[l + 1];
    for (let m = 0; m < s; m++) {
      const from = layerStart[l] + m;
      // project this node onto the next layer and connect to 2 neighbours
      const proj = sNext > 1 ? Math.round((m / (s - 1 || 1)) * (sNext - 1)) : 0;
      const targets = [proj, Math.min(proj + 1, sNext - 1)];
      for (const t of targets) {
        netEdgeList.push(from, layerStart[l + 1] + t);
      }
    }
  }

  return {
    count,
    gearPositions,
    netPositions,
    gearEdges: new Uint16Array(gearEdgeList),
    netEdges: new Uint16Array(netEdgeList),
    sizes,
  };
}
