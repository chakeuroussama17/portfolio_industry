import { useEffect, useRef } from "react";
import { EDUCATION, EDUCATION_CONVERGENCE } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * The dual-degree story as a schematic: two foundations (mechanical + data
 * science) flow along animated connector lines into a single convergence node,
 * "Industrial AI". The stage tilts in 3D toward the cursor (CSS perspective +
 * per-layer translateZ) — a real 3D feel without a second WebGL canvas.
 * All motion is disabled under prefers-reduced-motion.
 */
export function EducationDiagram() {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const stage = stageRef.current;
    if (!stage) return;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5; // -0.5..0.5
      const py = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        stage.style.setProperty("--ry", `${px * 9}deg`);
        stage.style.setProperty("--rx", `${-py * 9}deg`);
      });
    };
    const reset = () => {
      stage.style.setProperty("--ry", "0deg");
      stage.style.setProperty("--rx", "0deg");
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", reset);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", reset);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const [mech, data] = EDUCATION;

  return (
    <div className="edu">
      <p className="tag-label" style={{ marginBottom: "1.4rem" }}>
        Education · Dual Foundation
      </p>

      <div className="edu-perspective">
        <div className="edu-stage" ref={stageRef}>
          <svg
            className="edu-conn"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="edu-line" d="M0,24 C58,24 46,50 100,50" />
            <path className="edu-line edu-line--amber" d="M0,76 C58,76 46,50 100,50" />
          </svg>

          <article className="edu-card edu-card--a">
            <span className="edu-card__tag edu-card__tag--blue">{mech.tag}</span>
            <h4 className="edu-card__degree">{mech.degree}</h4>
            <span className="edu-card__meta">
              {mech.period} · {mech.place} · {mech.lang}
            </span>
            <p className="edu-card__detail">{mech.detail}</p>
          </article>

          <article className="edu-card edu-card--b">
            <span className="edu-card__tag edu-card__tag--amber">{data.tag}</span>
            <h4 className="edu-card__degree">{data.degree}</h4>
            <span className="edu-card__meta">
              {data.period} · {data.place} · {data.lang}
            </span>
            <p className="edu-card__detail">{data.detail}</p>
          </article>

          <div className="edu-node">
            <div className="edu-node__emblem" aria-hidden="true">
              <span className="edu-node__ring" />
              <span className="edu-node__diamond" />
              <span className="edu-node__dot" />
            </div>
            <span className="edu-node__kicker">{EDUCATION_CONVERGENCE.kicker}</span>
            <strong className="edu-node__label">{EDUCATION_CONVERGENCE.label}</strong>
            <p className="edu-node__text">{EDUCATION_CONVERGENCE.text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
