import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Projects } from "./sections/Projects";
import { Leadership } from "./sections/Leadership";
import { Contact } from "./sections/Contact";
import { PROFILE } from "./data/content";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>

      <span id="top" />
      <Nav />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Leadership />
        <Contact />
      </main>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {PROFILE.name} · Built in React + Three.js
        </span>
        <span>Industrial Blueprint — FIG. ∞</span>
      </footer>
    </>
  );
}
