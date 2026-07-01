import { EXPERIENCE } from "../data/content";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";
import { BlueprintFigure } from "../components/BlueprintFigure";
import { EducationDiagram } from "../components/EducationDiagram";

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <Reveal>
          <SectionHead index="02" title="Experience" headingId="exp-h" />
        </Reveal>

        <Reveal delay={40}>
          <BlueprintFigure
            src="/images/hicom-floor.jpg"
            alt="Blueprint schematic of a monitored factory floor: a CCTV camera with an amber detection cone over conveyors, a robot arm, CNC machine and presses."
            fig="SECTION 4"
            caption="HICOM DIECASTINGS — live CCTV + PPE detection across the assembly line"
            ratio="16 / 6"
            zoom={1.02}
            objectPosition="center"
          />
        </Reveal>

        <div className="exp">
          {EXPERIENCE.map((item, i) => (
            <Reveal
              key={item.company}
              delay={i * 60}
              className={`exp__item ${item.anchor ? "exp__item--anchor" : ""}`}
            >
              <div className="exp__aside">
                <span className="fig">{item.fig}</span>
                <span className="period">{item.period}</span>
                <span className="meta">{item.meta}</span>
              </div>
              <div className="exp__main">
                <h3 className="exp__role">{item.role}</h3>
                <p className="exp__company">{item.company}</p>
                <ul className="exp__bullets">
                  {item.bullets.map((b, j) => (
                    <li key={j}>
                      {b.label ? <b>{b.label}: </b> : null}
                      {b.text}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60}>
          <EducationDiagram />
        </Reveal>
      </div>
    </section>
  );
}
