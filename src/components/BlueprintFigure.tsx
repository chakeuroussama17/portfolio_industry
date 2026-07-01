import { useState } from "react";

interface Props {
  src: string;
  alt: string;
  fig: string;
  caption: string;
  /** CSS aspect-ratio for the frame, e.g. "16 / 7" */
  ratio?: string;
  /** zoom to crop noisy edges (AI-generated label text) out of frame */
  zoom?: number;
  objectPosition?: string;
}

/**
 * A framed "schematic plate" image in the blueprint language: hairline border,
 * crosshair corners, FIG tag, and a mono caption bar. Renders nothing if the
 * image fails to load, so the page stays clean until the asset is dropped in.
 */
export function BlueprintFigure({
  src,
  alt,
  fig,
  caption,
  ratio = "16 / 7",
  zoom = 1.06,
  objectPosition = "center",
}: Props) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;

  return (
    <figure className="bp-figure" style={{ aspectRatio: ratio }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setOk(false)}
        style={{ transform: `scale(${zoom})`, objectPosition }}
      />
      <span className="bp-figure__corner bp-figure__corner--tl" aria-hidden="true" />
      <span className="bp-figure__corner bp-figure__corner--br" aria-hidden="true" />
      <figcaption className="bp-figure__cap">
        <span className="bp-figure__fig">{fig}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
