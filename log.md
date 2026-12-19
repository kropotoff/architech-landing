---
type: Log
title: ArchiTech landing — log
description: History of agent work on the ArchiTech landing site, newest first; read to see what changed last.
generated:
  by: claude-code/claude-opus-5-5
  at: 2026-12-19T19:45:00Z
---

# Log

## 2026-12-19
- WhatsApp button gets its wa.me link only after hydration (Hero.tsx), so the phone number isn't in the pre-rendered HTML (Andrei's call). It's still in the JS bundle, as before pre-rendering.
- Elevator Music card: dropped the "The collective · Co-founder" label (redundant); text now "An electronic music & art collective in Lisbon…", same wording in `llms.txt`.
- Elevator Music highlight: "Elevator Music" in the bio links to elevatormusic.pt, and a card after The Journey (`ElevatorMusicCard.tsx`, image from Elevator Music's link-preview image) links there too. elevatormusic.pt is still behind its pre-launch password gate (401); Andrei chose to link now, so both links work once the gate is dropped.
- Visible Resident Advisor link (ra.co/dj/architech) in the hero icon row as an "RA" text button, between SoundCloud and YouTube.
- Removed the "Played at" list (redundant with the bio); `llms.txt` groups venues under Portugal. Friday Night Pizza Party caption briefly changed to "FridayHappyness, Portugal", then put back to "FridayHappyness" at Andrei's request.
- SEO phases 3–5: `robots.txt`, `sitemap.xml`, `llms.txt`, canonical; title, description, h1 label, h2 section titles, JSON-LD `Person`; alt text; video captions with cities; "Played at" list under the bio; footer with Lisbon. Genres chosen by Andrei: deep house, downtempo, techno.
- `npm audit fix` (two passes): 18 known vulnerabilities → 0, all in build tools (Vite 6.3.5 → 6.4.6, Rollup, PostCSS, ESLint deps); lockfile only. `main.tsx` hydrates only when `#root` has pre-rendered HTML, else renders from scratch (dev server, or a build without the pre-render step).
- SEO phase 2: the build pre-renders the page (`src/entry-server.tsx`, `scripts/prerender.mjs`, MUI styles via `@emotion/server`) and the client hydrates; intro overlay works from the first paint (CSS fade, hold timed from page load), no-JS fallback styles; fonts self-hosted in `public/fonts`; image fetch priorities. Checked with JS off, slow 4G and for hydration errors.
- Added `AGENTS.md`, `CLAUDE.md` shim and `tasks/seo-fixes/plan.md` on branch `feat/ak/seo-fixes`.
- SEO phase 1: converted the site's photos and logo to WebP with `scripts/convert-images.mjs` (44.8 MB → 0.97 MB) and swapped the imports; favicon now `public/favicon-32.png` and `public/apple-touch-icon.png`. Originals left in `src/assets/` pending a decision.
