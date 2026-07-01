# Chakeur Rosama — Industrial AI & Automation Engineer

A single-page, scroll-based portfolio built in the **Industrial Blueprint**
aesthetic: blueprint-navy canvas, drafting-paper text, safety-amber accent, and
schematic linework. The hero is a code-built Three.js moment — a wireframe gear
that morphs into a neural-network graph as you scroll, over a cursor-reactive
"sensor floor" dot grid.

## Stack

- **React 18 + Vite + TypeScript**
- **Three.js** via **@react-three/fiber** (hero scene only)
- No animation library — scroll reveals use a tiny `IntersectionObserver` hook + CSS

## Run it

```bash
npm install
npm run dev        # local dev server (http://localhost:5173)
npm run build      # type-check + production build to /dist
npm run preview    # serve the production build
```

## Performance & accessibility

- The page shell is ~8 kB gzip. **Three.js is a separate, lazy-loaded chunk** —
  it never blocks first paint and only loads when the hero is in view.
- The 3D scene **pauses** (`frameloop="never"`) when scrolled off-screen.
- `prefers-reduced-motion` **and** low-power / small-screen devices get a
  **static SVG** of the hero instead of WebGL.
- Semantic landmarks, `aria-labelledby` sections, visible amber focus rings,
  a skip link, and AA-contrast text on the dark theme.

## Editing content

All résumé-derived copy lives in one file: [`src/data/content.ts`](src/data/content.ts).
Update experience, projects, skills, awards, and contact details there.

> **One placeholder to fill in:** `PROFILE.linkedin` in `content.ts` is set to a
> generic LinkedIn URL. Replace it with your real profile link (and the displayed
> handle in [`src/sections/Contact.tsx`](src/sections/Contact.tsx)).

## Design tokens

Palette and type are defined as CSS variables at the top of
[`src/index.css`](src/index.css):

| Token | Value | Role |
|-------|-------|------|
| `--navy` | `#0D131A` | Base background |
| `--paper` | `#ECE6D8` | Headlines / primary text |
| `--amber` | `#F5A524` | Single accent (safety amber) |
| `--steel-blue` | `#6E93B5` | Secondary accent |

Fonts: **Saira Condensed** (display), **IBM Plex Sans** (body),
**IBM Plex Mono** (data/HUD).

## Structure

```
src/
  components/    Nav, Hero, HeroScene (R3F), HeroFallback (SVG), Reveal, SectionHead
  sections/      About, Experience, Projects, Leadership, Contact
  three/         morphGeometry.ts  — gear & neural-net vertex/edge generator
  hooks/         useInView, useActiveSection, useReducedMotion / useIsLowPower
  data/          content.ts        — single source of truth for all copy
```
