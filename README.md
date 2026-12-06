# Piyush Kumar — Portfolio

React + Vite + TypeScript + Tailwind CSS v4 + Motion + Lucide.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Edit content
All text, links and projects live in `src/data/profile.ts`. The resume served by the site is `public/resume.pdf`.
Project feature lists were written from each repository's code.

Extras: interactive hero terminal (`help`), command palette (Ctrl/⌘ K), editor status bar (desktop),
live telemetry pipeline demo in Experience (`src/components/TelemetryDemo.tsx`).

## Project screenshots
Cards show illustrated previews built in code. To use real screenshots, put an image in `public/projects/`
(e.g. `wanderlust.webp`, 1600×1000) and set `image: './projects/wanderlust.webp'` on that project.

## Structure
```
src/
  data/profile.ts          content
  components/              Nav, Button, Reveal, SectionHeader, CodeWindow, ProjectCard, BrandIcons
  components/previews/     illustrated project previews
  sections/                Hero, About, Experience, Projects, Skills, Achievements, Contact, Footer
  hooks/useActiveSection   scroll-spy for the nav indicator
```

## Deploy
Static site — deploy `dist/` to Vercel, Netlify, GitHub Pages or Render. `base: './'` in `vite.config.ts`
makes it work from any sub-path.
