/**
 * Static blueprint rendering of the hero object, shown when WebGL is
 * suppressed (prefers-reduced-motion or low-power devices). Same visual
 * language as the live scene: steel-blue gear linework + amber nodes,
 * fanning into a neural-graph hint.
 */
export function HeroFallback() {
  const cx = 150;
  const cy = 150;
  const teeth = 12;
  const outerR = 96;
  const valleyR = 80;
  const hubR = 34;

  // build a toothed gear outline
  const pts: string[] = [];
  const seg = teeth * 6;
  for (let i = 0; i < seg; i++) {
    const a = (i / seg) * Math.PI * 2 - Math.PI / 2;
    const r = i % 6 < 3 ? outerR : valleyR;
    pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
  }

  const spokes = Array.from({ length: teeth }).map((_, k) => {
    const a = (k / teeth) * Math.PI * 2 - Math.PI / 2;
    return {
      x1: cx + Math.cos(a) * hubR,
      y1: cy + Math.sin(a) * hubR,
      x2: cx + Math.cos(a) * valleyR,
      y2: cy + Math.sin(a) * valleyR,
    };
  });

  // neural hint on the right
  const layers = [
    [90, 150, 210],
    [70, 130, 190, 250],
    [110, 170, 230],
  ];
  const layerX = [330, 400, 470];

  return (
    <svg
      className="hero__canvas"
      viewBox="0 0 520 300"
      role="img"
      aria-label="Wireframe gear morphing into a neural-network node graph"
      fill="none"
    >
      {/* gear */}
      <g stroke="#6e93b5" strokeWidth="1.4">
        <polygon points={pts.join(" ")} />
        <circle cx={cx} cy={cy} r={hubR} />
        {spokes.map((s, i) => (
          <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r="5" fill="#f5a524" />

      {/* connective fan gear -> net */}
      <g stroke="#f5a524" strokeWidth="1" opacity="0.5">
        {layers[0].map((y, i) => (
          <line key={i} x1={cx + outerR} y1={cy} x2={layerX[0]} y2={y} />
        ))}
      </g>

      {/* neural net */}
      <g>
        {layers.map((col, li) =>
          col.map((y, ni) => {
            const next = layers[li + 1];
            return (
              <g key={`${li}-${ni}`}>
                {next?.map((ny, nj) => (
                  <line
                    key={nj}
                    x1={layerX[li]}
                    y1={y}
                    x2={layerX[li + 1]}
                    y2={ny}
                    stroke="#f5a524"
                    strokeWidth="0.8"
                    opacity="0.45"
                  />
                ))}
              </g>
            );
          })
        )}
        {layers.map((col, li) =>
          col.map((y, ni) => (
            <circle
              key={`n-${li}-${ni}`}
              cx={layerX[li]}
              cy={y}
              r="4.5"
              fill="#f5a524"
            />
          ))
        )}
      </g>
    </svg>
  );
}
