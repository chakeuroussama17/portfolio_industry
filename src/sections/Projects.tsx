import { PROJECTS } from "../data/content";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="proj-h">
      <div className="wrap">
        <Reveal>
          <SectionHead index="03" title="Projects" headingId="proj-h" />
        </Reveal>

        <Reveal delay={40}>
          <p style={{ maxWidth: "60ch", marginBottom: "2.5rem" }}>
            Shipped, live, and clickable — each one solves a concrete operations
            or data problem end to end. Tap a card to open the running demo.
          </p>
        </Reveal>

        <div className="proj-grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 80} className="card" as="article">
              <div className="card__top">
                <span className="card__fig">{p.fig}</span>
                {p.status ? <span className="card__status">{p.status}</span> : null}
              </div>

              <h3 className="card__name">
                <a
                  className="card__name-link"
                  href={p.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {p.name}
                </a>
              </h3>

              <p className="card__blurb">{p.blurb}</p>

              <div className="card__tags">
                {p.tags.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              <span className="card__link" aria-hidden="true">
                Live demo <span className="arrow">→</span>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
