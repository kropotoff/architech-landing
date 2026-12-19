---
type: Plan
title: ArchiTech landing — SEO fixes
description: Plan and state for the architech.pt SEO overhaul (images, pre-rendering, crawl basics, headings, JSON-LD, copy); read first when working on this task.
generated:
  by: claude-code/claude-opus-5-5
  at: 2026-12-19T19:30:00Z
---

# SEO fixes

**State:** active · **Next step:** phase 2, pre-render the page to static HTML at build time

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
- Phase 1: images. Resize to 1600px on the long edge and encode as WebP (`cwebp`, already installed) with `scripts/convert-images.mjs`; logo as WebP with alpha; real favicon sizes.
- Phase 2: pre-render the page to static HTML at build time.
- Phase 3: crawl basics: `robots.txt`, `sitemap.xml`, canonical, 404 handling, www → apex redirect (Cloudflare, needs the user).
- Phase 4: search signals: title, meta description, h1/h2, JSON-LD `Person` with `sameAs`, alt text.
- Phase 5: copy: genre words, gigs and booking section (needs the user's input).

## Progress
- [x] Phase 1: images — 11 images 44.8 MB → 0.97 MB WebP (1600px photos, 900px logo), imports swapped, favicon 32px + Apple touch icon 180px; build passes, desktop and mobile screenshots checked
- [ ] Phase 2: pre-rendering
- [ ] Phase 3: crawl basics
- [ ] Phase 4: search signals
- [ ] Phase 5: copy

## Tried and rejected

## Decisions
| Date | Decision | Why | By |
|---|---|---|---|
| 2026-12-19 | WebP, not AVIF | Supported everywhere, `cwebp` already installed, encodes fast; AVIF saves a little more but needs a new tool | claude-code |
| 2026-12-19 | One 1600px size per photo for grid and lightbox | Smallest change that removes ~95% of the weight; `srcset` with a smaller grid size can come later | claude-code |
| 2026-12-19 | Keep gallery images eager | Commit `226fced` made them eager on purpose; with small files it matters much less | claude-code |
| 2026-12-19 | `og-image.jpg` stays JPEG | Some link-preview bots don't read WebP | claude-code |

## Open questions
- Delete the original multi-MB photos from `src/assets/` once the WebP copies are approved? — needs: Andrei
- Which 2–3 genres to target in title, h1 and JSON-LD (organic house, deep house, melodic or tribal techno)? — needs: Andrei
- RA profile URL and whether there is a personal YouTube channel, for `sameAs` — needs: Andrei

## Findings to promote
