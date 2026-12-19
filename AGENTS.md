<!-- owner: human:andrei · follows: Context Architecture Spec v0.2 (~/code/knowledge/specs/context-architecture-spec.md) -->

# ArchiTech landing

One-page site for ArchiTech, a Lisbon DJ and co-founder of Elevator Music, live at https://architech.pt. React 19 + TypeScript + Vite, MUI, YouTube and Vimeo embeds, deployed on Cloudflare. Shared repo on GitHub (`kropotoff/architech-landing`): work on a `feat/ak/<task-slug>` branch, never commit to main, no push or merge without approval.

## Before you act
| Before you… | Read | Because |
|---|---|---|
| start or resume work | the task's `tasks/<slug>/plan.md` | Current state and decisions |
| write or edit code | `../../knowledge/conventions/code-style.md` | House style |
| add or replace an image | `tasks/seo-fixes/plan.md` (Decisions) | Images ship as resized WebP made by `scripts/convert-images.mjs` |

## Working agreements
- Build with `npm run build`; output goes to `dist/` (gitignored). `.env` holds `VITE_WHATSAPP_NUMBER` and is gitignored.
- The build pre-renders the page: a second Vite build of `src/entry-server.tsx`, then `scripts/prerender.mjs` writes the HTML and MUI styles into `dist/index.html`, and `main.tsx` hydrates it. Components must render the same on the server and in the first browser render: read `window`, `document` or media queries only inside effects. Check with `npm run build`, then the page with JavaScript off and the console for hydration errors.
- Fonts are self-hosted in `public/fonts` (`scripts/download-fonts.mjs`), declared at the top of `src/App.css` and preloaded in `index.html`.
- Images in `src/assets/` are imported by components, so Vite bundles only what is imported. Large originals stay as source; the site imports the `.webp` copies.
- Copy and tone for the bio follow the artist's own wording; don't add genres the artist doesn't play.

## Layout
- `index.html`: head tags (title, description, Open Graph)
- `src/App.tsx`: page order; `src/components/`: sections (Hero, Gallery, About, SoundCloud, intro overlay)
- `src/assets/`: photos and logo (originals plus WebP copies)
- `public/`: files served as is (favicon, `og-image.jpg`)
- `scripts/`: one-off asset scripts
- `tasks/`: task plans · `log.md`: history, newest first
