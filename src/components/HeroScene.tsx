import { type MutableRefObject, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { buildMorphData } from "../three/morphGeometry";

const AMBER = new THREE.Color("#f5a524");
const STEEL = new THREE.Color("#6e93b5");

interface Props {
  /** scroll progress through the hero, 0..1, updated outside React */
  progress: MutableRefObject<number>;
  paused: boolean;
}

function smootherstep(x: number) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/* --------------------------------------------------------------
   The morphing gear -> neural-graph object
   -------------------------------------------------------------- */
function MorphObject({ progress }: { progress: MutableRefObject<number> }) {
  const data = useMemo(() => buildMorphData(), []);
  const tiltRef = useRef<THREE.Group>(null!);
  const spinRef = useRef<THREE.Group>(null!);
  const smooth = useRef({ x: 0, y: 0 });

  // Shared, morphing position buffer. Each renderable gets its own
  // BufferAttribute wrapping the SAME array (data shared, disposal safe).
  const current = useMemo(
    () => new Float32Array(data.gearPositions),
    [data]
  );

  const pointsGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(current, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(data.sizes, 1));
    return g;
  }, [current, data]);

  const gearGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(current, 3));
    g.setIndex(new THREE.BufferAttribute(data.gearEdges, 1));
    return g;
  }, [current, data]);

  const netGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(current, 3));
    g.setIndex(new THREE.BufferAttribute(data.netEdges, 1));
    return g;
  }, [current, data]);

  const nodeMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uSize: { value: 7.0 },
          uColor: { value: AMBER.clone() },
        },
        vertexShader: /* glsl */ `
          attribute float aSize;
          uniform float uSize;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = (uSize * aSize) * (3.4 / -mv.z);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float edge = smoothstep(0.5, 0.30, d);
            gl_FragColor = vec4(uColor, edge);
          }
        `,
      }),
    []
  );

  const gearMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: STEEL.clone(),
        transparent: true,
        opacity: 1,
      }),
    []
  );
  const netMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: AMBER.clone(),
        transparent: true,
        opacity: 0,
      }),
    []
  );

  const attrs = useMemo(
    () => [
      pointsGeo.getAttribute("position") as THREE.BufferAttribute,
      gearGeo.getAttribute("position") as THREE.BufferAttribute,
      netGeo.getAttribute("position") as THREE.BufferAttribute,
    ],
    [pointsGeo, gearGeo, netGeo]
  );

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const { pointer } = state;
    // ease pointer for smooth parallax
    smooth.current.x += (pointer.x - smooth.current.x) * 0.05;
    smooth.current.y += (pointer.y - smooth.current.y) * 0.05;

    // idle "breathing" so the gear<->neural blend reads even before scrolling;
    // scroll progress takes over and drives the full morph as you move down.
    const scrollT = progress.current;
    const breathe = 0.5 - 0.5 * Math.cos(state.clock.elapsedTime * 0.45);
    const idleBlend = 0.28 + breathe * 0.4; // oscillates ~0.28..0.68
    const t = smootherstep(Math.max(scrollT, idleBlend * (1 - scrollT)));

    // interpolate every vertex gear -> net
    const g = data.gearPositions;
    const n = data.netPositions;
    for (let i = 0; i < current.length; i++) {
      current[i] = g[i] + (n[i] - g[i]) * t;
    }
    for (const a of attrs) a.needsUpdate = true;

    // cross-fade edge sets
    gearMat.opacity = 1 - smootherstep((t - 0.0) / 0.85);
    netMat.opacity = smootherstep((t - 0.18) / 0.82);

    // continuous spin: gear spins on its face early, settles as it becomes a net
    const spin = spinRef.current;
    spin.rotation.y += d * (0.18 + (1 - t) * 0.05);
    spin.rotation.z += d * (1 - t) * 0.22;

    // pointer parallax tilt
    const tilt = tiltRef.current;
    const targetX = -0.12 + smooth.current.y * 0.18;
    const targetY = smooth.current.x * 0.26;
    tilt.rotation.x += (targetX - tilt.rotation.x) * 0.06;
    tilt.rotation.y += (targetY - tilt.rotation.y) * 0.06;
  });

  return (
    <group ref={tiltRef}>
      <group ref={spinRef}>
        <points geometry={pointsGeo} material={nodeMat} />
        <lineSegments geometry={gearGeo} material={gearMat} />
        <lineSegments geometry={netGeo} material={netMat} />
      </group>
    </group>
  );
}

/* --------------------------------------------------------------
   Ambient cursor-reactive "sensor floor" dot grid behind the object
   -------------------------------------------------------------- */
function SensorGrid() {
  const cols = 34;
  const rows = 22;
  const w = 15;
  const h = 9.5;
  const groupRef = useRef<THREE.Group>(null!);
  const smooth = useRef({ x: 0, y: 0 });

  const geo = useMemo(() => {
    const positions = new Float32Array(cols * rows * 3);
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        positions[i++] = (c / (cols - 1) - 0.5) * w;
        positions[i++] = (r / (rows - 1) - 0.5) * h;
        positions[i++] = 0;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMouse: { value: new THREE.Vector2(999, 999) },
          uCold: { value: STEEL.clone() },
          uHot: { value: AMBER.clone() },
        },
        vertexShader: /* glsl */ `
          uniform vec2 uMouse;
          varying float vInfl;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            float dist = distance(position.xy, uMouse);
            vInfl = smoothstep(3.0, 0.0, dist);
            gl_PointSize = (1.6 + vInfl * 4.0) * (30.0 / -mv.z);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uCold;
          uniform vec3 uHot;
          varying float vInfl;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float edge = smoothstep(0.5, 0.25, d);
            vec3 col = mix(uCold, uHot, vInfl);
            float alpha = edge * (0.16 + vInfl * 0.7);
            gl_FragColor = vec4(col, alpha);
          }
        `,
      }),
    []
  );

  useFrame((state) => {
    const { pointer } = state;
    smooth.current.x += (pointer.x - smooth.current.x) * 0.07;
    smooth.current.y += (pointer.y - smooth.current.y) * 0.07;
    (mat.uniforms.uMouse.value as THREE.Vector2).set(
      smooth.current.x * (w / 2),
      smooth.current.y * (h / 2)
    );
    // gentle parallax counter to the foreground object
    groupRef.current.position.x = -smooth.current.x * 0.4;
    groupRef.current.position.y = -smooth.current.y * 0.4;
  });

  return (
    <group ref={groupRef} position={[0, 0, -3]}>
      <points geometry={geo} material={mat} />
    </group>
  );
}

export default function HeroScene({ progress, paused }: Props) {
  return (
    <Canvas
      className="hero__canvas"
      dpr={[1, 1.8]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <SensorGrid />
      <MorphObject progress={progress} />
    </Canvas>
  );
}
