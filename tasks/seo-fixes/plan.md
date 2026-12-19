---
type: Plan
title: ArchiTech landing — SEO fixes
description: Plan and state for the architech.pt SEO overhaul (images, pre-rendering, crawl basics, headings, JSON-LD, copy); read first when working on this task.
generated:
  by: claude-code/claude-opus-5-5
  at: 2026-12-19T19:30:00Z
---

# SEO fixes

**State:** active · **Next step:** Andrei QA on localhost:4173, then approve the push of `feat/ak/seo-fixes`

## Goal
architech.pt ranks for "ArchiTech DJ Lisbon" and the artist's genres in Lisbon, and crawlers (Google, Bing, AI search) can read the whole page.

## Done when
- [ ] Page weight under 3 MB on first load (was ~45 MB)
- [ ] Page text present in the served HTML without JavaScript
- [ ] `robots.txt` and `sitemap.xml` served as real files; unknown paths return 404; www redirects to the apex
- [ ] Title, h1, h2s, canonical and JSON-LD in place; Rich Results Test passes

## Inputs
| Read | Because |
|---|---|
| `../../../../knowledge/conventions/code-style.md` | House style |

## Approach
- Phase 1: images as resized WebP (`scripts/convert-images.mjs`, `cwebp`), real favicon sizes.
- Phase 2: first paint. Pre-render the page at build time (Vite SSR build + `renderToString`, Emotion styles extracted into the head, `hydrateRoot` on the client); intro overlay part of the pre-rendered HTML; self-hosted fonts.
- Phase 3: crawl basics. Cloudflare Pages serves `index.html` for every path unless the build has a `404.html`, so adding one gives real 404s.
- Phase 4: search signals: title, description, h1/h2, JSON-LD, alt text.
- Phase 5: content (needs the artist's input).
- Phase 6: performance extras.
- Off-site: the artist's own list, tracked here so nothing gets lost.

## Progress
Legend: V = visitors see it, I = invisible to visitors.

### Phase 1: images
- [x] I: 11 images 44.8 MB → 0.97 MB WebP (1600px photos, 900px logo), imports swapped; build passes, desktop and mobile screenshots checked
- [x] I: favicon 32px + Apple touch icon 180px (was the 1 MB logo)

### Phase 2: first paint
- [x] I: SSR entry (`src/entry-server.tsx`) and `scripts/prerender.mjs` that fills `#root` in `dist/index.html`; `npm run build` runs both
- [x] I: Emotion (MUI) styles extracted during the pre-render into the head (`@emotion/server`), so nothing shows unstyled
- [x] I: `hydrateRoot` in `main.tsx`
- [x] V: intro overlay in the pre-rendered HTML; logo fades in with CSS from the first paint; hold times count from page load; hidden for reduced motion and without JS
- [x] I: fade-in sections visible without JS (`<noscript>` style, `!important` because it sits before the main stylesheet)
- [x] I: hero photo and logo `fetchPriority="high"`, gallery images `"low"` (still eager)
- [x] V: self-hosted Space Mono 400/700 and Bebas Neue in `public/fonts` (Latin + Latin Extended, 52 KB), `font-display: swap`, Space Mono 400/700 preloaded; Google Fonts `@import` gone
- [x] Check: JS off shows the full page (same 1,647 characters as hydrated); no console or hydration errors; no Google font requests; slow 4G cold load (gzip, HTTP/1.1 locally): page revealed at 8 s vs 12 s live, intro logo visible from ~4–6 s vs black screen live

### Phase 3: crawl basics
- [x] I: `public/robots.txt` (all crawlers, AI included) with the sitemap line
- [x] I: `public/sitemap.xml`
- [x] I: `<link rel="canonical" href="https://architech.pt/">`
- [ ] I: `404.html` so unknown paths return 404
- [ ] I: 301 `www.architech.pt` → `architech.pt` (Cloudflare redirect rule, Andrei in the dashboard)

### Phase 4: search signals
- [x] V: title "ArchiTech — Deep House, Downtempo & Techno DJ in Lisbon" (55 chars)
- [x] V: meta description and Open Graph description with the genres (og:title kept short)
- [x] V: h1 "ArchiTech · DJ · Lisbon" as a small label above the landing text
- [x] I: section titles as h2 (same look)
- [x] I: JSON-LD `Person` with `sameAs` (RA, Instagram, SoundCloud, YouTube @ElevatorMusicPT), `memberOf` Elevator Music, `homeLocation` Lisbon, genres
- [x] I: descriptive alt text on photos, hero and video thumbnails
- [x] V: footer with "Lisbon, Portugal" (no Book link: the booking modal lives in Hero)

### Phase 5: content (needs Andrei)
- [ ] V: chosen genre words woven into the landing text and bio
- [x] V: video captions with venue and city or country (Friday Night Pizza Party keeps "FridayHappyness" as is, Andrei's call)
- [x] V: past venues stay in the bio and video captions only (a separate "Played at" list was tried and dropped as redundant); upcoming gigs and `MusicEvent` data once there are dates
- [x] V: Elevator Music highlight: bio link and card to elevatormusic.pt (site still password-gated, 401, until Andrei launches it; links go live then)
- [ ] V: booking line (clubs, festivals, private events in Lisbon and Portugal)
- [ ] V: optional press kit section on the page instead of only the Drive link
- [x] I: `llms.txt` summary for AI tools

### Phase 6: performance extras
- [ ] I: trim the 671 KB JS bundle (check `react-phone-number-input`, lazy-load the booking modal and Vimeo player)
- [ ] V: shorter intro hold (up to 3.2s today)
- [ ] I: smaller grid images via `srcset`, lazy-load below the fold (eager by choice in `226fced`, revisit)
- [ ] I: delete the original multi-MB photos once Andrei agrees

### Off-site (Andrei)
- [ ] I: Google Search Console and Bing Webmaster Tools, submit the sitemap, request indexing
- [ ] V: RA: location Lisbon, genre words in the first lines, link to architech.pt
- [ ] V: SoundCloud: display name ArchiTech, same bio, link; handle change if possible
- [ ] V: YouTube and SoundCloud titles as `ArchiTech @ [Venue], Lisbon — [Genre] Set`
- [ ] V: Instagram bio link to architech.pt
- [ ] V: Elevator Music profile link text (`elevator-music/src/data/people.ts`)
- [ ] V: Lisbon event guides (Shotgun, XCEED, blogs) linking back
- [ ] Check the nightlifetokyo listing that reuses the bio; ask for removal or a link

## Tried and rejected
- Intro logo fade gated on React's `onLoad` (`is-loaded` class) — with pre-rendering the overlay shows from the first paint, so visitors saw a black screen until JS loaded; replaced by a pure CSS fade
- "Played at" venue list under the bio — repeated the venues the bio and captions already name (Andrei, 2026-12-19); Friday Night Pizza Party is in Portugal, not Lisbon
- Intro hold timers counted from hydration — doubled the wait on slow connections; now counted from page load

## Decisions
| Date | Decision | Why | By |
|---|---|---|---|
| 2026-12-19 | WebP, not AVIF | Supported everywhere, `cwebp` already installed, encodes fast; AVIF saves a little more but needs a new tool | claude-code |
| 2026-12-19 | One 1600px size per photo for grid and lightbox | Smallest change that removes ~95% of the weight; `srcset` with a smaller grid size can come later | claude-code |
| 2026-12-19 | Keep gallery images eager | Commit `226fced` made them eager on purpose; with small files it matters much less | claude-code |
| 2026-12-19 | `og-image.jpg` stays JPEG | Some link-preview bots don't read WebP | claude-code |
| 2026-12-19 | Full pre-render at build time, not a hand-written static fallback | One source of truth for the copy; Andrei agreed | Andrei |
| 2026-12-19 | Fonts in `public/fonts` with fixed names | Lets `index.html` preload them without build-time hash lookups | claude-code |
| 2026-12-19 | Logo stays 900px | Smaller would be soft on retina desktops during the intro; the slow-phone gain is small next to priorities | claude-code |

## Open questions
- Cloudflare: is it Pages with build command `npm run build` (needed for the pre-render) and which Node version? `prerender.mjs` avoids `import.meta.dirname` so Node 18 works. Also confirms the `404.html` approach in phase 3 — needs: Andrei (dashboard)
- Delete the original multi-MB photos from `src/assets/` once the WebP copies are approved? — needs: Andrei
- Which 2–3 genres to target in title, h1 and JSON-LD (organic house, deep house, melodic or tribal techno)? — needs: Andrei
- RA profile URL and whether there is a personal YouTube channel, for `sameAs` — needs: Andrei

## Findings to promote
