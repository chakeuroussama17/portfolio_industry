import { ABOUT, SKILLS } from "../data/content";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";
import { BlueprintFigure } from "../components/BlueprintFigure";

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <Reveal>
          <SectionHead index="01" title="About" headingId="about-h" />
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__body">
            <p className="lead about__lead">{ABOUT.lead}</p>
            {ABOUT.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={120}>
            <div className="stat-stack">
              {ABOUT.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <span className="stat__value mono">{s.value}</span>
                  <span className="stat__label">{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={60} className="about__plate">
          <BlueprintFigure
            src="/images/neural-gears.png"
            alt="Schematic: a neural-network graph layered over a mechanical gear train — learned decision-making driven by mechanical control."
            fig="FIG. 02"
            caption="NEURAL-GEARS MECHANISM — where mechanical control meets learned decision"
            ratio="16 / 8"
            zoom={1.14}
            objectPosition="center 30%"
          />
        </Reveal>

        <Reveal className="skills" delay={80}>
          <p className="tag-label" style={{ marginBottom: "1rem" }}>
            Capability matrix
          </p>
          {SKILLS.map((row) => (
            <div className="skills__row" key={row.group}>
              <span className="skills__group">{row.group}</span>
              <div className="skills__items">
                {row.items.map((it) => (
                  <span className="chip" key={it}>
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
