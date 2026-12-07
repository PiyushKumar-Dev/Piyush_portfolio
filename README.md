# Piyush Kumar — Portfolio

React 19 + Vite + TypeScript + Tailwind CSS v4 + Lucide. No animation library: reveals are CSS +
IntersectionObserver, and heavy extras (terminal, command palette, telemetry demo) are lazy-loaded.

```bash
npm install
npm run dev                                   # http://localhost:5173
SITE_URL=https://your-domain npm run build    # production build in dist/
```

`SITE_URL` is needed for link previews: it adds the canonical URL, `og:url`, absolute
`og:image`/`twitter:image`, `sitemap.xml` and a robots.txt that points to it. Without it the build
still works but prints a warning.

## Edit content
- All text, links and projects: `src/data/profile.ts`
- Competitive-programming numbers: the `cp` object in `profile.ts` (hero, stats and terminal read from it).
  Also update the same numbers in `index.html` (meta description) and `scripts/og-image.html`.
- Résumé: `public/resume.pdf`. After replacing it, run `scripts/render-resume.sh` to refresh the
  on-site preview images in `src/assets/resume/` (needs poppler `pdftoppm` + Python Pillow).
  Any link to `#resume` opens the in-page viewer; `yoursite/#resume` can be shared directly.
- Contact form: posts to FormSubmit (`contactFormEndpoint` in `profile.ts`). The first message
  sends an activation email to that address; click "Activate" once and later messages arrive normally.
- Project screenshots: `src/assets/projects/*.webp` (imported, so every build includes them) (real screenshots — see below)

## Project screenshots
- `ground-tracker.webp`: Real-Time-Ground-Tracker repo running locally (Flask app, after ~6 telemetry polls)
- `gharkakhana.webp`: GharKaKhana client running locally (sign-up section)
- `wanderlust.webp`: live site at wander-lust-ryqx.onrender.com/listings

To replace one, save a new image with the same name in `src/assets/projects/` and update `imageSize` in `profile.ts`. A project without `image` renders as a text-only card.

## Social preview image
`public/og.png` (1200×630) is rendered from `scripts/og-image.html`. To regenerate after editing it,
open the HTML at 1200×630 in a browser and screenshot it (or use Playwright).

## Structure
```
src/
  data/profile.ts           content
  components/               Nav, Button, Reveal, SectionHeader, ProjectCard, BrandIcons,
                            Terminal (desktop, lazy), CommandPalette + PaletteLoader (Ctrl/⌘ K, lazy),
                            TelemetryDemo (lazy, loads near viewport)
  sections/                 Hero, About, Experience, Projects, Skills, Achievements, Contact, Footer
  hooks/                    useActiveSection, useNearViewport, useInViewport, useReducedMotion
scripts/og-image.html       source for public/og.png
```

## Single-file version
`npx vite build -c vite.single.config.ts` writes one self-contained `dist-single/index.html`
that opens by double-click (no server).
