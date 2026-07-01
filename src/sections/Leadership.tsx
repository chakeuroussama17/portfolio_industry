import { LEADERSHIP } from "../data/content";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";

export function Leadership() {
  return (
    <section className="section" id="leadership" aria-labelledby="lead-h">
      <div className="wrap">
        <Reveal>
          <SectionHead index="04" title="Leadership & Awards" headingId="lead-h" />
        </Reveal>

        <div className="lead-grid">
          <Reveal className="panel">
            <span className="tag-label">{LEADERSHIP.fig}</span>
            <h3 style={{ marginTop: "0.6rem" }}>{LEADERSHIP.role}</h3>
            <p className="org">
              {LEADERSHIP.org} · {LEADERSHIP.period}
            </p>
            <ul>
              {LEADERSHIP.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="panel" delay={120}>
            <span className="tag-label tag-label--blue">RECOGNITION</span>
            <h3 style={{ marginTop: "0.6rem" }}>Awards &amp; Certifications</h3>
            <ul className="awards" style={{ marginTop: "1.3rem" }}>
              {LEADERSHIP.awards.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
