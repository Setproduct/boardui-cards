# Maintainer notes

Internal layout of the repository. You do not need this to use the cards.

## Paths

| Path | What it is |
| --- | --- |
| `app/cards` | **Fundamentals**: an interactive guide to card UI in 26 chapters, with a live stage and Disney's twelve principles at card scale. |
| `proxy.ts` | Keeps preview and `*.vercel.app` hosts out of the index; only `card-ui.com` is indexable. |
| `app/designs/[category]/[family]` | One static, indexable page per card family (73 in total), built from the card snapshots. |
| `case-study/`, `case-study-landing/` | How the gallery was designed and built. |
| `components/base`, `components/foundations` | The free BoardUI components the cards use. |
| `scripts/verify.mjs`, `scripts/audit-*.mjs` | Playwright checks: contrast, tab stops, focus ring, hit targets, reduced motion, clipping. |
| `.agents/skills` | Agent skills used while building the gallery (accessibility, typography, motion review, and more). |
| `app/dashboard`, `app/login`, `app/signup`, `app/components` | BoardUI starter screens, kept as extra examples. |

## Regenerating images

Run against `npx next start -p 3400`.

| Command | Writes |
| --- | --- |
| `scripts/shoot-cards.mjs` | Card snapshots into `public/shots/` and `components/application/gallery/families.ts`. Re-run after you add or rename cards. |
| `scripts/generate-og.mjs` | Per-family share images `public/og/<id>-<slug>.png`, drawn from the card snapshots. |
| `scripts/shoot-og-pages.mjs` | Per-category share images `public/og/<id>.png` and the site-wide `public/og.png`, shot from the live category pages and home page. |
| `scripts/shoot-readme-cover.mjs` | The README cover, `docs/readme-cover.png`. |
| `scripts/shoot-home.mjs` | The home page showcase into `public/home/` and `components/application/gallery/showcase.ts`. |
| `scripts/generate-*-art.mjs` | Card art for one category, through an AI image model. Needs `VENICE_API_KEY` in `.env.local`. Every image is committed, so the site never needs the key. |
| `scripts/shoot-*.mjs`, `scripts/shot-*.mjs`, `scripts/crop-*.mjs` | Local visual checks into the gitignored `verification/`. |
