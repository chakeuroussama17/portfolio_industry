import { type FormEvent, useState } from "react";
import { PROFILE } from "../data/content";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";

export function Contact() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry — ${name || "Hello"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${from ? `\n${from}` : ""}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="section" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <Reveal>
          <SectionHead index="05" title="Contact" headingId="contact-h" />
        </Reveal>

        <div className="contact">
          <Reveal>
            <p className="tag-label" style={{ marginBottom: "1rem" }}>
              Open to Industrial AI / ML roles · relocation ready
            </p>
            <p className="contact__head">
              Let&apos;s put AI<br />
              <span className="amber">on the floor.</span>
            </p>
            <p className="contact__sub">
              Hiring for industrial AI, automation, or computer-vision work? I
              reply fast. Use the form, or reach me directly below.
            </p>

            <div className="contact__links">
              <a href={`mailto:${PROFILE.email}`}>
                <span className="k">Email</span>
                <span>{PROFILE.email}</span>
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer noopener">
                <span className="k">LinkedIn</span>
                <span>/in/chakeur-rosama →</span>
              </a>
              <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}>
                <span className="k">Phone</span>
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form className="form" onSubmit={onSubmit}>
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Operator"
                />
              </label>
              <label>
                Your email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="jane@company.com"
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What are you building, and where?"
                />
              </label>
              <button className="btn btn--primary" type="submit">
                Send message <span aria-hidden="true">→</span>
              </button>
              <p className="form__note">
                Opens in your mail app — no data is stored or sent anywhere else.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
