import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/content";
import { useInView } from "../hooks/useInView";
import { useIsLowPower, useReducedMotion } from "../hooks/useReducedMotion";
import { HeroFallback } from "./HeroFallback";

const HeroScene = lazy(() => import("./HeroScene"));

export function Hero() {
  const progress = useRef(0);
  const heroRef = useRef<HTMLElement>(null);

  const reduced = useReducedMotion();
  const low = useIsLowPower();
  const use3D = !reduced && !low;

  // mount the Canvas only after first paint, and only once it's scrolled into view
  const [canMount, setCanMount] = useState(false);
  const [mountOnce, setMountOnce] = useState(false);
  const { ref: visRef, inView } = useInView<HTMLDivElement>({
    once: false,
    threshold: 0,
    rootMargin: "0px",
  });

  useEffect(() => {
    setCanMount(true);
  }, []);
  useEffect(() => {
    if (inView) setMountOnce(true);
  }, [inView]);

  // drive morph progress from scroll position through the hero
  useEffect(() => {
    if (!use3D) return;
    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const span = el.offsetHeight * 0.9 || window.innerHeight;
      progress.current = Math.min(1, Math.max(0, window.scrollY / span));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [use3D]);

  const show3D = use3D && canMount && mountOnce;

  return (
    <header className="hero" id="hero" ref={heroRef}>
      <div className="hero__frame" aria-hidden="true" />

      <div className="hero__content">
        <span className="hero__eyebrow">
          <span className="dot" aria-hidden="true" />
          <span className="tag-label">Industrial AI &amp; Automation</span>
        </span>

        <h1 className="hero__title">
          Chakeur
          <br />
          Rosama<span className="amber">.</span>
        </h1>

        <p className="hero__role">{PROFILE.title}</p>

        <p className="hero__statement">{PROFILE.positioning}</p>

        <div className="hero__meta">
          <span>
            <span className="tag-label tag-label--blue">DEG_01</span>
            <b>Electromechanical Eng.</b>
          </span>
          <span>
            <span className="tag-label tag-label--blue">DEG_02</span>
            <b>CS · Data Science</b>
          </span>
          <span>
            <span className="tag-label tag-label--blue">LOC</span>
            <b>Shah Alam, MY</b>
          </span>
        </div>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            View projects <span aria-hidden="true">→</span>
          </a>
          <a className="btn btn--ghost" href={`mailto:${PROFILE.email}`}>
            Get in touch
          </a>
        </div>
      </div>

      <div className="hero__visual" ref={visRef}>
        <span className="annot annot--tl">FIG. 01 · GEAR→GRAPH</span>
        <span className="annot annot--br">{PROFILE.coords}</span>

        {show3D ? (
          <Suspense
            fallback={<div className="hero__loading">Initializing scene…</div>}
          >
            <HeroScene progress={progress} paused={!inView} />
          </Suspense>
        ) : (
          <HeroFallback />
        )}
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
        <span>Scroll</span>
        <span className="scroll-cue__bar" aria-hidden="true" />
      </a>
    </header>
  );
}
