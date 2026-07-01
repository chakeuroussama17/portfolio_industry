import { useState } from "react";
import { NAV_SECTIONS, PROFILE } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";

function BrandMark() {
  // A tiny blueprint gear glyph reused as the logo.
  return (
    <svg
      className="mark"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      stroke="var(--amber)"
      strokeWidth="1.4"
    >
      <circle cx="16" cy="16" r="5.5" />
      <circle cx="16" cy="16" r="1.6" fill="var(--amber)" stroke="none" />
      <g stroke="var(--steel-blue)">
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          const x1 = 16 + Math.cos(a) * 7;
          const y1 = 16 + Math.sin(a) * 7;
          const x2 = 16 + Math.cos(a) * 10.5;
          const y2 = 16 + Math.sin(a) * 10.5;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
    </svg>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_SECTIONS.map((s) => s.id));

  return (
    <nav className={`nav ${open ? "nav--open" : ""}`} aria-label="Primary">
      <div className="nav__inner">
        <a className="nav__brand" href="#top" aria-label="Chakeur Rosama — home">
          <BrandMark />
          <span>C. ROSAMA</span>
        </a>

        <ul className="nav__links" id="nav-menu">
          {NAV_SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="num">{s.index}</span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <a className="nav__cta" href={`mailto:${PROFILE.email}`}>
          Get in touch
        </a>

        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "CLOSE" : "MENU"}
        </button>
      </div>
    </nav>
  );
}
