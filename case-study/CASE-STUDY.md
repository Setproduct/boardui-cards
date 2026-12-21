# Case Study log — Card UI lab on BoardUI

Append-only chronological log. Every entry is written while the work happens, never
reconstructed later. It holds two runs — the original card lab (`## Timeline`) and the
Shopping expansion (`## Second run`) — followed by an enumeration of the second run
restructured for writing, not for dating.

- **Project start:** 2026-11-26, 17:20 MSK (14:20 UTC)
- **Workspace:** `~/Desktop/boardui-card-lab`
- **Base:** [BoardUI](https://github.com/BoardUI/boardui) — React + Tailwind CSS v4 design system, components install as source
- **Brief:** stress-test BoardUI in a real build, then design in code every card variant
  described in *Card UI design with eight-zone anatomy and CSS grids that scale*
  (setproduct.com/blog/card-ui-design), using design skills chosen from
  *13 design skills for AI agents compared* (setproduct.com/blog/design-skills-for-ai-agents-compared)
- **Deliverables:** working `/cards` playground inside the app, a static case-study landing
  in `case-study-landing/`, and this log

---

## Timeline

### 17:20 — Phase 0: environment check

Node `v24.16.0`, npm `11.13.0`, git `2.50.1`, Python `3.9.6`. Both source URLs return HTTP 200,
so no offline fallback is needed. Desktop workspace already holds eight unrelated projects;
the new one gets its own directory so nothing collides.

### 17:20 — BoardUI cloned

```
git clone --depth 1 https://github.com/BoardUI/boardui boardui-card-lab
```

Shape of what arrived: Next.js `16.3.3`, React `19.2.4`, Tailwind v4 via PostCSS,
`react-aria-components` `1.17.0`, `@remixicon/react`, `recharts`, `motion`.
150 component files under `components/`, split into `base/` (primitives) and
`application/` (blocks: agent chat, dashboard, data grid, auth, settings).

Free-tier base catalogue covers exactly the primitives a card needs:
`avatar`, `badges` (badge / chip / counter / status-dot), `buttons` (button / icon-button /
link-button / button-group / close-button), `carousel`, `checkbox`, `checkbox-card`,
`dropdown`, `skeleton`, `segmented-control`, `switch`, `tag-group`, `tooltip`, `spinner`.

There is **no** card primitive in the base catalogue. Existing card-shaped code is
`application/docs/showcase-card.tsx` (preview + caption, whole card a link),
`application/dashboard/stat-cards.tsx` (KPI tiles in `plain` and `footer` variants),
`application/dashboard/revenue-chart-card.tsx`, `application/app-shell/pro-offer-card.tsx`.
So the card has to be built — which is precisely the thing worth testing BoardUI on.

### 17:21 — BoardUI's own agent contract read

`AGENTS.md` is explicit and enforceable, which matters for a design-system test:

- semantic color tokens only (`text-text-primary`, `bg-background-primary-default`,
  `border-border-button-default`, `chart-1`…`chart-5`, `accent-50`…`accent-950`);
  raw palette classes and hex literals are banned;
- composite type utilities only (`text-title-3-semibold`, `text-body-medium`,
  `text-caption-1-semibold`), never stacked `text-sm font-medium leading-5`;
- cards and panels: `rounded-3xl` + `border-border-button-default`;
- class merging through `cx()` from `@/utils/cx`, never `clsx` or string concat;
- icons as component references (`leadingIcon={RiAddLine}`), never rendered elements;
- dark mode flips tokens via `.dark` on `<html>`; writing `dark:` color overrides is forbidden;
- RTL through logical properties (`ms`/`me`, `ps`/`pe`, `text-start`), `DirectionProvider`
  with an explicit BCP 47 locale.

The last rule is the one I would not have written by hand, and it already dictates card
structure: every card uses logical padding, the heart button sits `end-2` not `right-2`.

### 17:22 — Source articles extracted

`curl` + a small Python strip turned both posts into plain text for reading
(`research/skills-compared.txt`, `research/card-ui.txt`). All 23 body figures downloaded to
`research/figures/`. Images are read, not hotlinked: the landing gets its own SVGs.

### 17:23 — Card spec, as extracted from the article

Hard numbers the article commits to, now the acceptance criteria for the build:

| Rule | Value |
| --- | --- |
| Min width, card with media | 280px (narrower: two-line title breaks into three) |
| Min width, text-only card | 240px |
| Max width | 400px (past it a 4:3 image exceeds 300px and the grid stops being a grid) |
| Grid track | `repeat(auto-fill, minmax(min(280px, 100%), 1fr))` |
| `auto-fill` vs `auto-fit` | `auto-fill`, so two cards do not stretch to 600px |
| Gap / padding, comfortable | 24px / 16px |
| Gap / padding, compact | 16px / 12px |
| Groups inside card | 4–8px; one 4/8/12/16/24 scale |
| Feature card | `span 2`, pad 24px, guarded by container query at 584px |
| Horizontal card switch | container query at 480px (200px media + text) |
| Shelf | `grid-auto-flow: column`, `82%` on phone, `280px` from 768px |
| Breakpoints output | 390→1×358, 768→2×340, 1024→3×304, 1440→4×282 |
| Title clamp | `line-clamp: 2`, `min-height: 2lh` reserved even when short |
| Media | `aspect-ratio` 4/3 cover; 1/1 contain on `#f7f5ff` for products |
| Nested radius | `max(8px, calc(var(--card-radius) - var(--card-pad)))` |
| Shadows | exactly two levels: resting, raised |
| Touch target | 24×24 floor (WCAG 2.2 SC 2.5.8), 44×44 on touch |
| Border contrast | 3:1 only when the border is the sole affordance (SC 1.4.11) |
| Skeleton | zone-for-zone, `1lh` title bar, shimmer 1.5s, off under reduced motion |
| Empty card | icon + ≤60 characters + one button |
| Tab stops | max two per card; skip link above a grid |

Eight zones, top to bottom: **media, meta, title, body, status, key value, actions, footer**.
Only `title` is mandatory plus at least one action. Zones become three presets: media card
(media/title/action), content card (meta/title/body/footer), data card (title/key value/status).

Eight states: default, hover, focus, selected, dragging, loading, error, disabled —
each with a visual signal that never moves neighbouring cards.

### 17:24 — Skill selection decided

The comparison article's own routing table sends "a React app with a design system where the
agent breaks details" to `jakubkrehel/skills` plus `emil-design-eng`, with `ponytail` against
extra dependencies. That is exactly this project, so the stack follows it:

- **jakubkrehel/skills** — `better-interface` (ranked report), `better-typography`,
  `better-colors`, `better-accessibility`, `build-design`. Chosen because it respects existing
  tokens instead of inventing a theme; BoardUI is 400+ semantic tokens and would fight anything
  that re-themes.
- **emilkowalski/skills** — `emil-design-eng`, `review-animations`, `break-ui`, `pick-ui-library`.
  BoardUI already ships a motion language in `plugins/boardui/skills/boardui/references/motion.md`,
  so the pack is used for review, not for inventing timings.
- **DietrichGebert/ponytail** — anti-overbuilding ladder, keeps card internals dependency-free.
- **pbakaus/impeccable** — `detect` only, as a CI-style gate with exit codes, telemetry off.
  Its builder is skipped: a second page pipeline would fight BoardUI's own registry.
- **BoardUI skill** (already in the repo at `plugins/boardui/skills/`) — source of truth for
  component APIs and install commands.

Rejected, with the reason the article supplies: `hallmark` (self-contained HTML landing pages,
wrong tool inside a React design system), `huashu-design` (decks/PPTX/MP4 breadth), `Stageshow`
(fake product UI for marketing), `archify` and `diagram-design` (diagrams), `ui-ux-pro-max`
(searchable advice base that never builds), `elayadesign` (compilation, 16 commits).

Rule applied from the article: one tool per lane, stop at three. Two tools in the same lane
compete; tools in different lanes stack.

### 17:25 — Decision: where the case study lives

A separate static landing under `case-study-landing/`, in English, self-contained HTML + CSS
with no build step, so it can be opened from the filesystem or dropped on any host.
This log stays in Markdown as the source of truth; the landing is generated from it at the end.

### 17:26 — Dependencies, then a token audit before a single card

`npm install` — 129 packages, ~2 min, one `critical` advisory reported by npm and left alone
(fixing it means bumping a transitive dep of a vendored template, outside the scope of the test).
Next 16.3.3, React 19.2.4, Tailwind v4 through PostCSS.

Read `styles/theme.css` in full before writing anything. The base layer the card layer will sit on:

| Concern | Token | Value |
| --- | --- | --- |
| Surface | `--color-background-primary-default` | neutral-0 / neutral-950 |
| Hairline | `--color-border-button-default` | neutral-200 / neutral-800 |
| Text | `--color-text-primary` | neutral-950 / neutral-50 |
| Accent | `--color-accent-50…950` | indigo ramp |
| Elevation | `--shadow-card`, `--shadow-lg` | two shadows, no third |
| Radius | borrowed from `rounded-3xl` | 1.5rem |

Decision recorded: the card layer declares **no** raw palette value. Everything is a semantic
token, so `.dark` flips the whole system without a single `dark:` override in a component.

### 17:31 — `styles/cards.css`: the layer itself

Tokens scoped to `.card-scope` so the card system can be lifted out without touching globals:
`--card-radius: 1.5rem`, `--card-pad: 1rem`, `--card-gap: 1.5rem`, `--card-min: 17.5rem`,
`--card-media-ratio: 4/3`, `--card-accent`. Compact density re-points pad/gap to 0.75/1rem.

Written in this order, each piece justified by a number from the article:

1. `.card-grid` — `repeat(auto-fill, minmax(min(var(--card-min),100%),1fr))`. `auto-**fill**`,
   not `auto-fit`: two cards in a wide container must stay card-sized.
2. `.card--feature` — `grid-column: span 2` only inside `@container (min-width: 36.5rem)`,
   which is two 280px tracks plus a 24px gap.
3. `.card` — flex column, `height:100%`, `min-width:0`, 1px hairline, 24px radius,
   `--shadow-card`, transition on transform/shadow/border only.
4. Hover lift — gated behind `(hover:hover) and (pointer:fine)` so a touch device never
   gets a sticky hover state.
5. `.card__link::after` — the stretched link, `inset:0`, `z-index:5`; inner controls sit at
   `z-index:10` on `.card__above`.
6. Focus — `@supports selector(:has(*))` moves the ring to the card and only then removes the
   link's own ring, so a browser without `:has()` keeps a visible indicator.
7. Eight `data-state` rules: default, hover, focus, selected, dragging, loading, error, disabled.
8. Skeleton — zone-for-zone, title block at `height:1lh`, 1.5s shimmer, killed by
   `prefers-reduced-motion`.
9. Four surfaces — flat, glass (`color-mix` + `backdrop-filter`), neumorphic, clay; the two
   that are physically impossible on dark get an explicit `.dark` recipe, and they are the only
   `dark` rules in the whole layer.

### 17:38 — Primitives

`components/application/cards/card.tsx` — `Card` with every zone as a slot (`media`, `meta`,
`title`, `body`, `status`, `value`, `actions`, `footer`, `mediaOverlay`), three size presets
(`compact`, `standard`, `feature`), four surface variants, and a `state` prop that writes
`data-state`. Title renders as an anchor when the card is linked and as `role="link"` with
`aria-disabled` when it is disabled. Also exports `CardMedia`, `CardSkeleton`, `CardEmpty`.

`card-controls.tsx` — `SelectableCard` puts a real `<input type="checkbox">` inside a label in
`mediaOverlay`, above the stretched link, so selection is keyboard- and screen-reader-native
rather than a click handler on a div. `DraggableCard` toggles `dragging` on pointer events and
keeps a `.card-slot` placeholder behind it.

`illustrations.tsx` — six hand-drawn SVG scenes (chair ×3, desk, handbook, chart). Reason
recorded in `DESIGN.md`: the article's images are the publisher's assets, so the lab draws its
own and tints them from tokens (`--color-accent-100`, `--color-status-*-background`).

### 17:52 — Twelve variants, then the page

`card-variants.tsx`: `DataCard`, `StatCard` (with `DeltaPill` and an axis-less `Sparkline`),
`ProductCard`, `TaskCard`, `EventCard`, `FileCard`, `ContentCard`, `HorizontalCard`,
`AnatomyCard`, `FeatureCard`, plus `WorkTable` and `WorkList` for the view switcher.

`app/cards/page.tsx` — nine labelled sections: eight zones, grid arithmetic, card types,
eight states, skeleton/empty toggle, surfaces, horizontal + shelf, grid/table/list, mobile.
`styles/globals.css` got one line: `@import "./cards.css";`.

First `tsc --noEmit` run: clean. Dev server on port 3311, `/cards` 200.

### 18:02 — Verification, and the first honest finding

Two scripts. `scripts/shoot.mjs` drives Playwright at 390/768/1024/1440 in both themes and
reports the computed grid tracks. `scripts/verify.mjs` measures what a screenshot cannot.

Problem in the first contrast run: dark readings came back 1.05–1.49:1, which was obviously
wrong. Cause: the parser pulled numbers out of the computed string with a regex, and BoardUI's
dark tokens resolve to `lab()`, not `rgb()`. Fix: paint each computed colour onto a 1×1 canvas
(`willReadFrequently`) and read the sRGB bytes back. Numbers became believable, and then ugly:

| Reading | Before | Cause | After |
| --- | --- | --- | --- |
| Light meta text | 2.58:1 | `--color-text-tertiary` = neutral-400 | 4.74:1 |
| Dark body text | 3.19:1 | `--color-text-secondary` had **no** dark override | 10.21:1 |
| Dark meta text | 1.94:1 | `--color-text-tertiary` = neutral-600 | 5.86:1 |

These are BoardUI's own tokens failing AA, not my components. Fixed at the token level in
`styles/theme.css` — three lines, and every future card inherits it. This is the finding the
case study is actually about: the page looked finished and was not.

### 18:09 — Tab-stop ceiling

The article's budget is two focusable elements per card. The first measurement: 3, 3, 3, 3.
Three separate causes, three different fixes — none of them "delete an affordance":

- `ProductCard` had title + wishlist + Add-to-cart. Split into `variant: "shop" | "wishlist"`.
  A wishlist card is a browsing card; a shop card is a buying card. Never both.
- `FileCard` had title + Download + Share + menu. Share moved into the menu, whose
  `aria-label` now names the actions: `More actions for {name}: share, rename, delete`.
- `FeatureCard` had a CTA and a secondary Preview button. Preview removed.

Final: `tab stops per card: 2, 2, 2, 2, 0, 0, 0` — the zeroes are the skeleton row, which is
correctly not focusable. Touch targets under 24px: none. Reduced motion: `transform: none`.

### 18:14 — Four columns at 1440, not three

Measured 3 columns where the spec says 4. Two causes compounding: the container was
`max-w-6xl` (1152px) and my gap was 28px. 4 × 280 + 3 × 28 = 1204 > 1152, so `auto-fill`
correctly refused a fourth track. Fix: gap to the spec's 24px, container to `max-w-7xl`.
Re-measured: 390 → 1×358, 768 → 2×348, 1024 → 3×309.3, 1440 → 4×290, gap 24px. Matches the
table in the article within 8px, which is the width of the extra container padding.

### 18:20 — Production build

`npm run build` — 9/9 pages static, `/cards` included, `/api/chat` dynamic. No type errors, no
lint failures introduced by the card layer.

### 18:24 — Regressions I caused myself

Recorded because they are the honest part of a build log:

1. An `apply_diff` with an empty replacement deleted the feature card's `<li>`. Nothing threw.
   It was caught only because the column count fell from 4 to 3 — the metric I had added to
   measure the grid was the thing that caught a layout deletion.
2. Removing a duplicate error card also removed its opening `<Card ...>` tag, which broke JSX
   and returned HTTP 500 for about five minutes.
3. A stray `=======` inside a diff payload was rejected by the tooling; the retry was clean.

Lesson held to afterwards: read the region, then diff exact lines, then re-run the metrics.

### 18:31 — The landing

Built `case-study-landing/` per the earlier decision: self-contained `index.html` +
`styles.css`, English, no build step, six numbered sections, and six cropped screenshots in
`assets/`. `styles.css` carries its own `prefers-color-scheme` dark block so the page works
standalone even though the lab itself uses BoardUI's `.dark` class.

### 18:36 — Verifying the landing, and four defects in my own writing

Screenshotted it at 1440 light, 1440 dark, 390 light. Findings, in the order they appeared:

1. **Images did not load.** `naturalWidth: 0` for all five. Cause: `loading="lazy"` on a
   `file://` page — the images below the fold never entered the viewport. Removed; a static
   page with five images gains nothing from lazy loading.
2. **`<a>` printed as nothing.** The text read "Wrapping the card in an  breaks all
   three" — I had written a raw `<a>` inside `<code>` and the browser parsed it as a real
   element. Two occurrences, `<a>` and `<li>`, both escaped.
3. **Screenshots were 8,000–15,000px tall.** They were full-page captures, so each one
   rendered as an unreadable grey column in the post. Re-cropped to the grid itself, ending on
   a row boundary, capped at 1040px.
4. **Skill name and tag ran together.** `.mini p` (specificity 0,1,1) beat `.tag` (0,1,0), so
   the pill inherited the paragraph's size and colour. Fixed with `.mini > .tag`.
5. **Anchors landed under the sticky header.** Added `scroll-padding-top: 84px` on `html`,
   which fixes every anchor at once instead of adding `scroll-margin` per section.

Also crop-script bugs worth noting because both were mine, not the browser's:
`boundingBox()` is viewport-relative while a screenshot `clip` is document-relative (needed
`window.scrollY`), and `page.screenshot` rejects a clip past the first screen unless
`fullPage: true`.

### 18:36 — Final state

- Lab: `/cards`, nine sections, production build green, verification saved in `verification/`.
- Log: this file, written as the work happened.
- Landing: `case-study-landing/index.html`, openable directly from the filesystem.
- Skills: 15 installed under `.agents/skills/`; a duplicate `agent/skills/` left by an
  interrupted `npx skills add` was removed.

### 18:38 — Closing checks

- `tsc --noEmit`: no output.
- `npm run build`: 9/9 static routes, `/cards` prerendered, exit 0.
- Landing markup: no unclosed or mismatched tags, all five image paths resolve, no dead
  in-page anchors.
- Dev server on port 3311 still up; it is only there for screenshots and can be stopped.

### 18:49 — Cost of the run

Wall-clock time, from the timestamps above rather than from memory:

| Span | Duration | What ran |
| --- | --- | --- |
| 17:20 → 17:25 | 5 min | Recon: env check, clone, two articles, 23 figures |
| 17:26 → 17:52 | 26 min | `npm install`, token audit, `cards.css`, primitives, 12 variants |
| 17:52 → 18:02 | 10 min | `/cards` page, first `tsc`, dev server |
| 18:02 → 18:20 | 18 min | Verification, three token fixes, tab-stop fixes, grid fix, build |
| 18:20 → 18:36 | 16 min | Landing: writing, screenshots, five defects fixed |
| 18:36 → 18:49 | 13 min | Closing checks, log, this section |
| **Total** | **89 min** | 1 h 29 min, hands-on |

Longest single block is the build itself (26 min); the second longest is verification
(18 min), which is the honest ratio for a design-system test — measuring cost almost as much
as making.

Token usage — no counter was exposed to me, so this is arithmetic over the files on disk,
not a reading from a meter. Formula: output tokens ≈ characters ÷ 4; input, file reads,
screenshots and tool round-trips are not represented on disk at all, so they are estimated
at 3–5× output.

| Measure | Value |
| --- | --- |
| Source written (14 files) | 4,157 lines, 153,791 characters |
| Estimated output tokens | ~38,000 |
| Estimated total tokens, this session | ~150,000–190,000 |
| Trust | Low. Order-of-magnitude only; treat as "around 40k written, under 200k all-in". |

If real numbers matter, they have to come from the provider's usage log — nothing in this
repository records them, and I did not invent a counter to fill the gap.

---

## Second run — the Shopping expansion

Run 2, 2026-12-01, MSK like the rest of this log. Same repo, same rules, new scope: the shop
section becomes **Shopping**, and 32 more cards are added on top of the 11 that already
existed — all of them carrying real product photography rather than placeholder art.

The run spans two sittings, so the first eight entries are marked **earlier session** instead
of carrying a made-up clock time. From the open-debts entry onwards, each one is anchored to a
real timestamp.

### Earlier session — Scope, and the one number that does not add up

The request was *"32 different ecommerce cards in different formats and variations, use real
product photos, generate them with seedream 5.5"*. Before writing anything I counted what was
already there, and the two figures disagreed with each other:

| Claim made by the UI | Reality in `site-config.ts` |
| --- | --- |
| "Ten cards per category" | 11 formats shipped in `/shop` |
| "18 Formats shipped" | 11 formats + 9 fundamentals = 20 |
| "10 formats" in the rail footer | 11 |

None of the three was true at the time it was displayed. That is worth logging on its own: a
gallery that counts its own contents and gets it wrong is worse than one that never counted.
The counters now derive from a single `count` / `target` pair per category in
[`site-config.ts`](components/application/gallery/site-config.ts:37), so the index, the rail,
the drawer and the section footer cannot drift apart again.

That fix was only half of it. The counter was honest about *how many*, and silent about *what*:
the card lab's nine sections were being added to sixteen categories of cards, and Shopping's
"forty-eight" counted numbered tiles while several tiles hold two or six cards. A `unit` field
now travels with every category (`cards` or `sections`), and `SHIPPED_FORMATS` never adds the
two together. Current state: **761 cards shipped** across sixteen card categories, plus **9 lab
sections** in the fundamentals, with 60 cards still planned — 821 cards at completion (830
counted with the sections, which is how the old number got inflated).

### Earlier session — Eight families, not 32 variants of one card

32 cards built by mutating a single template would have been 32 cards and one design. The
structure chosen instead: **8 families × 4 cards**, where the family name states the argument
the card makes and the four cards inside it are different *strategies* for the same argument.

| Family | What carries the decision | Cards |
| --- | --- | --- |
| **Poster** | the photograph | Studio tile, tinted well, tall split, framed plate with catalogue number |
| **Spec** | the numbers | Ledger, scorecard bars, badge row, on-demand disclosure |
| **Editorial** | the sentence | Cover story, two columns, pull quote, index line |
| **Price** | the figure | Strike-through, volume ladder, savings ring, price timeline |
| **Shelf** | the density | 150px rail tile, pager above a wide card, stack of recently viewed, one-line strip |
| **Proof** | other people | Buyer-photo wall, rating histogram, named verified review, live signals |
| **Action** | the control | In-card stepper, variant picker, subscription cadence, bundle with combined price |
| **Edge** | the absence | Skeleton, empty filter state, sold-out card that still sells, draft with no photo |

The families are also a deliberate test of the design system rather than of my taste: Poster
and Proof stress image handling, Spec and Price stress tabular numerals and alignment across
four different layouts, Action stresses `react-aria-components` form primitives inside a card,
and Edge is the one that catches token mistakes, because a skeleton or an empty state has no
content to hide behind.

### Earlier session — Art pipeline: Seedream through Venice, and the transparency trap

No fal key and no `OPENAI_API_KEY` existed on disk; the only usable credential was
`VENICE_API_KEY`. Venice's `/models?type=image` exposes `seedream-v5-5` with
`"supportsTransparentBackground": true`. Three parameter spellings were probed against the
real endpoint before anything was generated in bulk:

| Body field | Result |
| --- | --- |
| `background: "transparent"` | `400` — Unrecognized key(s) |
| `transparent: true` | `400` — Unrecognized key(s) |
| `transparent_background: true` | `200`, RIFF/WEBP with the VP8X alpha bit set |

Two hours of generation later this turned out to matter more than expected — see the cut-out
entry below. The generator ([`scripts/generate-shopping-art.mjs`](scripts/generate-shopping-art.mjs:1))
runs at 4-way concurrency with `--force` and `--only`, and writes `public/products/gen/*.png`.

### Earlier session — Design defects found by reading the screenshots, not the code

Screenshot review of all 8 families in both themes. Four findings, all real, none visible in
`tsc`:

1. **`accent-50` does not flip in dark mode.** `.shopx-ladder__row.is-best` and
   `.shopx-radio.is-on` used `background: var(--color-accent-50)`. That is a fixed blue-50, so
   in dark mode the row stayed near-white while the text on it became near-white too — the
   "Best value" row and the selected subscription tier were both unreadable. Replaced with
   `color-mix(in srgb, var(--color-accent-500) 9%, transparent)`, which is a wash over whatever
   surface is underneath and therefore inherits the theme.
2. **`accent-600` as accent text is too dark on a dark card.** Introduced a local
   `--shopx-accent-ink`, `600` in light and `400` in dark, and pointed the pressed icon button
   and the pressed size chip at it.
3. **The timeline dot's ring was `accent-100`**, a bright halo in dark mode. Now
   `color-mix(... accent-500 22% ...)`.
4. **A synthetic swatch.** `ActionConfig` fabricated a "Standard" colour swatch from
   `--color-chart-1` for products with no colour options, so a keyboard with one finish showed
   a purple dot the shopper could not change. The row is now rendered only when
   `product.colors?.length`.

The generalisation is the useful part: **every one of these was a token that does not respond to
`.dark`.** BoardUI's rule "never write `dark:` overrides, pick a different token" only works if
the chosen token actually flips. `accent-50` is a static step, not a surface.

### Earlier session — The real defect: my media wells stayed white in dark mode

The user's report, and the reason this run exists:

> "why is it that for the cards from section 01 the background recolours to dark when you switch
> the theme, but for all the new cards it stays white, which really hurts the eyes in dark mode?"

The cause was structural, not cosmetic. The eleven original formats paint their media well with
`var(--color-background-secondary-default)` and display **transparent cut-outs**. The well is a
token; there is nothing opaque in front of it; so it follows the theme for free. The original
layer contained exactly one exception — `[data-art="generated"]` forced `var(--color-text-white)`
— because the generated art it had was opaque. I had reproduced the exception without noticing
that it only ever existed to work around opaque files.

So the fix was not CSS. The fix was to stop shipping opaque files.

**Generation.** `transparent_background: true` in the request, and the prompt changed from "a
white field" to "a clean product cut-out isolated on a fully transparent background … no shadow,
no floor, no reflection, no gradient".

**Post-processing.** Venice returns WebP, not PNG, so each file goes through `sharp`:
`hasAlpha` check → `trim({ threshold: 1 })` to the alpha bounding box → fit into 1024² on a
transparent background → 24px margin → `png({ compressionLevel: 9 })`. The trim is the part that
earns its keep: 32 unrelated objects, generated in 32 separate calls, end up at one optical size
because each one is cropped to its own silhouette and then padded by the same fixed amount.
Verified 32/32 with alpha, e.g. `pour-over-kettle.png` at 70.3% transparent pixels.

**CSS.** `--shopx-well: #fff` deleted; `.shopx-art` now carries
`background: var(--color-background-secondary-default)`, and the file's own 2.3% margin is why a
40–56px thumbnail can drop padding entirely (`.shopx-art--thumb img { padding: 0 }`, with a
separate `Thumb` component at 7 call sites). Result: eight dark families, eight dark wells.

**The honest cost.** These are now opaque-format PNGs at full alpha: 32 files, 30 MB, 0.93 MB
mean, 2.2 MB worst case. The old opaque renders were a fraction of that. Nothing in the pipeline
resizes responsively yet — every card downloads the 1024² master. That is a real bill and it is
not paid.

### Earlier session — Returning the hover shadow

The new card shell had a hairline border and no elevation, so it read flat next to the first
series and the `translateY(-2px)` had nothing to lift off. Copied the first series' formula
exactly rather than inventing a third one:

| | First series (`.shop-card`) | Shopping (`.shopx`), now |
| --- | --- | --- |
| Resting | `--shadow-card` | `--shadow-card` |
| Hover | `translateY(-3px)` + `--shadow-lg` | `translateY(-3px)` + `--shadow-lg` |
| Duration | `transform 280ms`, `box-shadow 280ms`, `border-color 180ms` | same |

Gated on `[data-interactive="true"]`, also as in the first series — the Edge family has two
non-interactive panels (skeleton, "No matches"), and lifting those invites a click that does
nothing. Confirmed via Playwright in both themes: hover computes to
`transform: matrix(1,0,0,1,0,-3)` and `--shadow-lg`, and the shadow is denser in dark mode
because `--shadow-*` is redefined in `.dark` — no `dark:` override was written.

### Earlier session — Verification

- `npx tsc --noEmit` — clean.
- `npx next build` — 10 routes, `/shopping` prerendered.
- `node scripts/shoot-gallery.mjs` — "No overflow, no console errors, topbar sticks".
- 8 families × 2 themes + 4 phone captures re-shot after every change; saved under
  `verification/families/`.
- Grep for raw colour in the new layer (`#fff`, `white`, `gray-*`, `neutral-*`): zero hits in
  CSS, only explanatory comments in TSX.

### Earlier session — What this run says about the design system

Four generalisable findings, which is what a case study needs rather than a changelog:

1. **A design system can only finish half of a dark-mode story.** BoardUI correctly forbids
   `dark:` overrides and correctly supplies flipping tokens — and my cards still glared, because
   the failure was in a binary asset, not in a class. No token audit would have caught it; only
   looking at the screenshot did.
2. **Reproducing a pattern means reproducing its preconditions.** `[data-art="generated"]` was a
   documented exception for opaque files. Copying the exception without copying the reason
   produced exactly the bug the user saw.
3. **Static accent steps are not surfaces.** `accent-50` / `accent-100` look like backgrounds and
   are the easiest token to reach for, but they do not respond to `.dark`. Anything that must
   flip has to be a surface token or a `color-mix` over one.
4. **Screenshots catch what the compiler cannot.** Four of the six defects this run were found by
   reading images: the two unreadable states, the fake swatch, and the clipped thumbnail. Zero
   were found by `tsc`.

| Measure | Value |
| --- | --- |
| Source written this run | 5 files, 4,585 lines |
| Cards added | 32 (8 families × 4) in [`shopping-cards.tsx`](components/application/shopping/shopping-cards.tsx:1) |
| Family CSS | 1,621 lines in [`styles/shopping.css`](styles/shopping.css:1) |
| Catalogue | 32 products in [`shopping-catalog.ts`](components/application/shopping/shopping-catalog.ts:1) |
| Page | 727 lines in [`app/shopping/page.tsx`](app/shopping/page.tsx:1) |
| Assets | 32 PNG cut-outs, 30 MB, 0.93 MB mean, 2.2 MB worst |
| Defects found by screenshot review | 6 of 6 |
| Defects found by `tsc` | 0 |

### 17:12 — Open debts

Written in a separate, later sitting — this is the first entry with a real clock time.

Logged so a later entry can close them rather than quietly forget them:

1. **No responsive image sizes.** Every card requests the 1024² master. A `srcset` at 200 / 400 /
   800 with a smaller source render would cut the page weight by an order of magnitude; nothing
   needs the full master inside a 280px tile.
2. **PNG at full alpha is the expensive format.** Lossless alpha is why 32 files weigh 30 MB.
   WebP with alpha at q≈85 is usually 60–75% smaller for photographic cut-outs, and
   `transparent_background` already gives WebP back — the PNG step exists only because `sharp`'s
   trim is easier to verify there.
3. **Swatches are chart tokens.** Product colours come from `--color-chart-1…5`, so "Cream" reads
   as sand and "Ink" as teal. Consistent with the first series and still on-token, but a shopper
   would expect the actual finish. Needs real swatch values in the catalogue.
4. **`Thumb` is only 7 call sites.** `PosterSplit`'s half and `ActionConfig`'s main art still use
   the padded `Art`; both are small enough that the padding is defensible, but it is an
   inconsistency rather than a decision.

### 19:49 — The radio group that was painted, not wired

The subscription-cadence card was reported as "clicking does nothing". It was not a handler
bug: the `onChange` was correct and the state changed the moment the input received a press.
The press never arrived.

The card carries a stretched title link — `.shopx-link::after` at `z-index: 1` over the whole
surface, which is what makes the card clickable. Interactive children opt out with
`.shopx-above` (`position: relative; z-index: 2`). The rule was applied to the `<input type=radio>`,
which is `position: absolute; opacity: 0; pointer-events: none` — so the class raised an
element that could not be hit anyway, and the labels stayed in the static flow at
`z-index: auto`. `document.elementFromPoint` on every row returned `A.shopx-link`. Playwright's
click timed out on interception, which is the tell: a timeout, not a failed assertion.

The fix is one class moving from the input to the label. The label forwards both press and focus,
so the input never needed to be in the stacking context at all. Measured after: hit target
`SPAN.shopx-radio__label`, `z-index 2`, click changes state and the CTA copy follows.

Arrow keys were never affected — native same-`name` radios get them from the platform — but they
are now verified from the checked option: down, down (wraps to the first), up. The row ring
resolves to `2px solid` at 3.76:1 on the light card and 4.02:1 on the dark one, above the 3:1
floor of 1.4.11. The group is a real `fieldset` with an `sr-only` legend, so the three radios are
one tab stop, not three.

Worth recording as a class of bug, not an incident: **a stacking-context escape hatch applied to
the wrong element fails silently.** Nothing throws, nothing looks wrong, and the only symptom is
that a surface swallows input. Every other `shopx-above` in the layer is on a real button or
link; this was the only one on a control that opts out of pointer events.

### 20:30 — Is it a class of bug? The sweep, and what it found

One silent bug invites the question: how many others. So the finding was turned into a detector
rather than a patch. `scripts/audit-hit-targets.mjs` walks all 18 gallery routes in both themes,
collects every focusable inside anything card-like, and asks `document.elementFromPoint` what
actually owns the centre of each one. A control fails when the answer is neither itself, nor a
descendant, nor an ancestor, nor its own `<label>`.

It found 15. All real, in five distinct mechanisms:

1. **Missing stacking escape on a control.** `Save` in the `shopx` layer had `shopx-above` at two
   of four call sites; `WishlistButton` in the `shop` layer had neither. The stretched title link
   took the press and the heart silently navigated instead of filling. Fixed inside the component,
   not at the call sites — three of four call sites had already forgotten.
2. **A control painted over by a later positioned sibling.** Both travel heroes placed an
   absolutely-positioned wishlist disc *before* a `relative` copy block. DOM order decided the
   paint order, so the copy sat on top. `z-10` on the disc, once each.
3. **Decorative layers eating presses.** Every scrim, veil and curtain was a plain `div` or an
   opaque gradient. `pointer-events: none` written once per family, plus a blanket rule for the
   `fx-scrim` / `lf-veil` / `tr-scrim` / `ent-scrim` naming convention. In the opera card the
   curtain covered the ticket button outright.
4. **A flip card's hidden face owning pixels.** `backface-visibility: hidden` hides paint, not the
   box, the tab order, or the accessibility tree. The reverse side sat on top of the visible
   controls. Fixed twice over: `pointer-events: none` on the turned-away face (with `*` on its
   descendants, because `pointer-events` does not re-inherit past an explicit `auto`), then
   `inert` on both faces, which also removes the hidden side from the focus path — a keyboard user
   could previously tab into a control they could not see. Four cards needed it; the fifth, a
   single-button postcard, has no interactive content inside its faces.
5. **Fan frames that coincided.** Four duplicate photos in the utilities card were 8px apart at
   rest, so the topmost frame took all four presses. Spreading them by index gives each frame its
   own strip; verified that it still reads as a fan before keeping it.

Then the counter-check that mattered most: **the detector was wrong more often than the UI.** Six
of its early verdicts were artefacts.

- The sticky topbar floats over the page; a control centred beneath it is scrolled past, not
  intercepted.
- `scroll-snap` rails keep moving for a few frames after a scroll, so a hit-test in the same tick
  measures the pre-move position. Fixed by scrolling, settling, then measuring.
- A range input paints nothing itself — the thumb and track are its own sibling visuals drawn on
  top. Landing on them is correct. Proven by dragging, which moves the value.
- A horizontal rail clips its last card; reaching it means scrolling the rail.
- The hidden face of a flip card *should* be unhittable. One of my own scripts reported that as a
  bug and I nearly "fixed" behaviour that was correct.
- `inert` does not rewrite `tabIndex`, so an assertion built on that number reads as a failure.
  The honest test is where focus actually lands.

Final state: **0 intercepted controls across 36 route-and-theme passes**, and a second script,
`scripts/audit-behaviour.mjs`, that presses the controls rather than merely reaching them — 10 of
10 pass, including all four fan frames picking themselves, both hero hearts, and the ticket button
after the curtain parts.

The lesson worth keeping is the ordering. Reachability was the question; the detector answered it;
but the detector's own false positives were the harder problem, because each one looked exactly
like a real interception. A test that reports a bug is not evidence until the test itself is
proven.

### 21:40 — The bug I had not been looking for: a card clipping its own content

The user sent a screenshot that the earlier sweeps could not have produced: the "Maya Okafor" name
plate on the social profile card, hanging past the card's rounded corner. Honest answer — no, I had
not found it. Both audits asked whether a control *receives* a press, and `shoot-gallery.mjs` asked
whether the *document* scrolls sideways. Neither asked whether a card's own content fits inside the
card. A card is `overflow: hidden` with a `1.5rem` radius, so anything wider than the card is not
scrolled — it is sliced, silently, with no console error and no scrollbar.

The measure that works is on the container, not on the text: `card.scrollWidth - card.clientWidth`.
A card that clips has content whose floor is wider than its box. Naming the culprit needs the
opposite filter from the click audit — here the *decorative* oversized layers are legitimate
(marquees, `-inset-6` glows, sweeps), so they are excluded by walking for
`position: absolute | fixed` or a `marquee` class.

`scripts/audit-clipping.mjs` across 18 routes × 4 widths found **8 cards**. Two distinct causes:

**Seven of eight: an implicit grid column.** `display: grid` on the card with no base
`grid-cols-1` leaves one *implicit* column, and an implicit track is `auto` — i.e. `max-content`.
The column therefore sized to the widest unbreakable thing inside it and ignored the card. Adding
`grid-cols-1` (a `minmax(0, 1fr)` column) fixes all of them: shop "Shop the look" (360px inside
288px), food "Custom cake" (326 in 288), food "Order again" (298), maps "Train departures" (298),
music "Synth patch" (309), photo "Wedding package" (291), plus the social profile hero, which had
the same trap in a different shape — `aspect-[21/9]` *plus* `min-h-40` sets a minimum **width** of
`160 × 21/9 ≈ 373px`, because a ratio ties width to height; dropping `min-h-40` below `sm` freed it.

**One of eight: a fixed-pixel illustration.** The education learning path is a 300×270 field whose
`offset-path` is in px, so the walker, its SVG and the seat dots must share one coordinate space —
it cannot re-flow. At 320px the card's content box is 248px. `zoom: 0.82` below 400px is the right
tool rather than `transform: scale()`: zoom scales *layout*, so the walker's px path and the
absolutely-positioned dots follow the same shrink. A right-side node label at the curve's end also
flipped to the left of its dot.

Two more defects surfaced only by reading the after-screenshots, not the numbers: cake's price was
still cut to "$84." because the stepper and price shared one unwrappable row (a price must never be
the thing that shrinks — `shrink-0 whitespace-nowrap`, and the row wraps), and every "Order again"
row truncated its restaurant name to "Poke Lab ·…" because the image and a 75px button left ~80px
for the title (the row wraps and the middle column takes `basis-32`).

**Final state: 0 cards clip their own content at 320 / 390 / 768 / 1440**, with the click audit
still at 0 and the behaviour audit still 10/10. The new detector is kept beside the other two.

### 22:10 — The same blindness, one layer down: an emoji that is not centred

The next screenshot was a yellow disc with a waving hand sitting near its top edge, overlapping
the two avatars beside it. Also not something the earlier tooling could see: no click is
intercepted, nothing overflows, the document does not scroll. The glyph is simply in the wrong
place inside its own box.

The cause is that `place-items: center` centres the **line box**, not the **ink**. Chromium paints
a 20px emoji about 25px tall (ascent 20 + descent 5), so inside a 24px line it leans up; on a 48px
disc that measured **10px off centre**, leaving an equal band of empty background below. Worse,
`.sc-wave` set `display: inline-block` on the same element, which silently cancelled the grid and
with it all centring — so the disc had *never* centred the hand, it just looked plausible at one
size.

Fixing it properly needed a measurement, not a guess. Sweeping font size 16–32 and both line
heights across 32 / 48 / 56px discs showed that `line-height: normal` puts the ink within 0.7px
of centre at **every** size, while any numeric line height leaves it 2–10px off. That became one
class, `.emoji-badge`, applied to every emoji badge found by a new detector,
`scripts/audit-emoji-centring.mjs`: it reads real ink metrics from a canvas, compares the ink
centre with the box centre, and flags anything more than 2px off or filling under 40% of the box.
It found **13** badges across entertainment, social, productivity and health — including two where
the emoji sat in its own inline `<span>` inside a centred button, so the button's centring did
nothing for the glyph at all.

The detector's own first version had a false positive worth recording: `line-height: normal`
resolves to a *keyword*, so `parseFloat()` returns `NaN` and my fallback of `fontSize × 1.2`
re-reported every glyph it had just fixed. The range rect already carries the real line box; the
audit now trusts that instead of guessing. **Final state: 0 emoji badges off centre**, verified
both by the metrics and by screenshotting the discs at 4× and reading them.

### 23:20 — Charts: a line that stops early and a fill that runs on

The third screenshot was an area chart in mint. The filled shape climbed to the top-right corner,
but the stroke that was supposed to trace its roof ended about three quarters of the way across,
with a clean round cap and a straight diagonal of fill continuing without it. It looked like two
shapes drawn from different data.

They were not. Both paths start with the same `d`; the fill is `line + L lastX,100 L 0,100 Z`.
The stroke was the one lie, and the geometry audit that compared their bounding boxes found
nothing wrong, because the geometry *is* right — it is the **paint** that stops early.

The mechanism is a three-way interaction, and each part is innocent alone:

1. `pathLength={1}` renormalises the path so the whole length counts as **1 unit** — the trick
   that lets one CSS rule (`stroke-dasharray: 1; stroke-dashoffset: 0→0`) draw any path at any size.
2. `.fx-draw` sets `stroke-dasharray: var(--len)` = `1`.
3. `vector-effect="non-scaling-stroke"` makes the stroke width ignore the viewBox scale — but
   Chromium also applies that "screen space" reading to **stroke-dasharray**. So the dash is one
   *screen pixel*, not one path unit, and the line paints one pixel of its start and then a gap.

A pixel-level matrix isolated it exactly: with all three, 77.6% of the line painted; remove any
one and it reaches 99.7%. The measurements also ruled out the two tempting wrong fixes —
`stroke-dasharray: 100%` (paints correctly but breaks the draw animation) and a big fixed
`dasharray` in screen pixels (same problem, it becomes a different length per viewport).

The honest fix is one attribute: **drop `vector-effect` on paths that use `pathLength`
normalisation.** The stroke then scales with the viewBox — 2.5 → 2.68px across the whole
320–1440 range measured, a 7% change nobody can see — while the dash returns to path units, the
whole line paints, and the draw animation still reads correctly.

Because the symptom is invisible to geometry checks, the new detector,
`scripts/audit-charts.mjs`, **renders each line to a canvas in the page and looks at the last
painted pixel**, then compares it with where `getPointAtLength()` says the path ends. It measures
only `.fx-draw` paths without an arc (progress rings are *meant* to stop at their value) and
honours a `--to` fraction on lines that deliberately stop short, like a flight's flown leg.

It found **18 truncated charts** across crm, education, finance, food, health, news, social and
travel. Eight files carried the defect; all now pass. **Final state: 37 draw-stroke charts, zero
stop short of their geometry**, in light and dark, at 320px and 1440px.

**Postscript — the same bug with a second face, and the check that missed it.** A later screenshot
showed the sprint burndown in exactly the state the sweep was supposed to have removed: a stub of
teal ending mid-chart, a distant dot at the right edge, and a fill running past both. The card was
already clean in the source — no `non-scaling-stroke` on the `pathLength` path — and
`audit-charts.mjs` reported 37/37 passing. Both facts were true and the render was still broken.

The detector had been measuring the *wrong invariant*, and the mistake is instructive: it scanned
for the rightmost painted pixel and compared it with `getPointAtLength()`. Under the defective
combination Chromium paints the first dash, leaves a gap, then paints the remainder — so the
line's last pixel lands exactly where the geometry ends. Nothing was truncated; the line was
*fractured*. The rightmost check is blind to a hole by construction.

Rather than patch the chart, I reproduced the old attribute in-page on the fixed build and measured
contiguity: `worstGap` went 0 → **197px at x=205**, with `dasharray: 1px` and
`vector-effect: non-scaling-stroke`. That is the reported picture, pixel for pixel. Then the same
attribute was put back in the real source, the build restarted, and the extended auditor fired
with the exact finding — proving the check against the code path, not against a canvas recreation.

`scripts/audit-charts.mjs` now also builds a per-column ink map and fails any solid stroke with an
interior gap over 6px. A two-token `stroke-dasharray` is a deliberate dash pattern (the forecast
lines) and is exempt; the draw trick's `dasharray: 1` computes to one token, so it is not. The
chart itself needed no change — the sweep had already fixed it, and this was a regression in the
*test*, not in the line.

### 00:12 — The notch under the scrim, and why the card's own clip never helped

The next screenshot was a crop: "1,284 posts · 3 friends checked in" over a photo, and then a
light horizontal seam exactly where the photo's bottom edge met the white body — with the line
stopping short on the right.

My first probes measured the wrong thing. The media box, the photo and the scrim all reported the
same rect (`239.547px` at 1440), so nothing looked wrong. A row scan at the boundary was dark all
the way through, then white. No gap. At 320, 390, 768 and 1440, rest state, the seam did not exist.

It existed under the pointer. `.fx-card:hover .fx-photo { transform: scale(1.04) }` — the zoom that
makes a photo feel alive — grows the bitmap on all four sides: the image box became `249.13` against
a `239.55` well, **9.58px taller, 7.2px wider per side**. The scrim is painted `inset-0` at the
*unzoomed* size. So 4.8px of enlarged, **unscrimmed** photo sat below the scrim's bottom stop and
above the body: a thin bright band, strongest on the right where the photo is brightest. The ratio
`1.04` is the whole bug; nothing about gradients was wrong.

The card has `overflow: hidden` and it never helped, because the spill lands *inside* the card —
just outside the well. The well (`div.relative.aspect-[3/2]`) was the one box in the chain with no
clip.

The fix is one rule, not 78 edits. A sweep found **78 photo wells** with no clipping between photo
and card, across all 18 routes; clipping them individually would have drifted the moment someone
added a card. Instead `styles/fx.css` now says:

```css
.fx-card *:has(> .fx-photo):not([class*="overflow-"]) { overflow: clip; }
```

`clip` rather than `hidden` so no scroll container and no new formatting context appear; the
`:not([class*="overflow-"])` guard so wells that already chose their own overflow keep it (the
post photo's `overflow-hidden` button, the carousel). Before writing it I checked the cost: a
`:has()` probe measured **zero card dimension changes and identical document heights on all 18
routes**, and a structural scan found exactly one element overhanging a well — a decorative laser
already inside its own clip. In-page A/B then measured the fix on the reported card: at 1440 the
row above the boundary dropped from a max luma of 190 to 54, matching the row at the boundary
(53→53), and at 320 from 45 to 50-52. Same for dark mode.

The new detector, `scripts/audit-seams.mjs`, states the invariant rather than the symptom: every
photo well must compute a clipping overflow *and* must contain the bitmap once hovered.
**237 wells measured, every one clips.** Five scrimmed heroes (profile header, run club, Iceland
ring road, live DJ set, smart-home scenes) were re-shot at 2× to confirm no caption, avatar or
glass control was clipped away by the new boundline.

### 00:41 — A line through a face, and why geometry said it was fine

Then a crop of the Comments card: the pale reply connector ran straight down the middle-left of
leo's portrait, over the denim jacket, and curved into zara's avatar below. Nothing about the line
looked broken. The line was broken.

The natural response is to look at the rule and shrink the `-top-10` that reaches up from zara's
row. That would have been wrong, for a reason the measurements made obvious: the elbow starts at
`-top-10` (40px) from a row whose top moves with the parent's text. The parent comment is 62px
tall when it wraps to two lines at 320–390 and 768–1440, and 44px when it fits one line at 430 and
560. So the elbow reached **4px** into leo's 32px avatar at most widths and **22px** at the two
one-line widths. One fixed offset cannot be both attached and clear: shrink it to 22 and the two-line
cases float in mid-air, keep it at 40 and the wide cases cut through the face. The geometry is not
the bug.

The bug is paint order. In `sc-chat.tsx` the elbow is a `<span>` placed *after* leo's `<Face>` inside
a `relative` row. Both are positioned; neither has a `z-index`; so the later sibling paints on top.
`getBoundingClientRect` overlaps were identical at every width — the line was drawn exactly where it
was supposed to be, just in the wrong layer. The same file already contains the correct pattern:
`ThreadCard` in `sc-feed.tsx` puts its rail in a `flex-col` avatar column, so it can never overlap.

The fix is two class additions on one element:

```tsx
<span className="sc-thread absolute -start-7 -top-10 -z-10 h-12 w-5 rounded-es-xl border-b-2 border-s-2 border-separator-border" aria-hidden />
```

`-z-10` because `.fx-card { isolation: isolate }` gives every card a stacking context: a negative
z-index lands behind the card's content but still above the card's own background, which is exactly
"under the avatar, not under the card". `rounded-es-xl` replaces `rounded-bl-xl`: the elbow curves
toward the reply, and in RTL that corner is on the right, so the logical corner has to follow.
Measured in RTL by flipping the real `DirectionProvider` boundary: the line moves to
`x=317`, its curve swaps to `0px / 12px`, and it still starts under the mirrored avatar.

The sweep is `scripts/audit-lines.mjs`. It walks all 18 routes, finds every absolutely positioned
decorative line (a thin box with a border or background, or a two-adjacent-border empty elbow up to
40×64), and for each one finds the small round avatars and real controls it overlaps, deciding
who paints first from stack level then document order. Two false-positive classes were removed
before it was trusted: scan lines drawn over QR codes and before/after dividers are intentional, and
a transparent `absolute inset-0` hit target is not a control. The detector was then proven the hard
way — the fix was reverted, the build restarted, and it reported exactly one finding:

```
│ 0 │ 'social' │ 'Comments' │ 'sc-thread absolute -start-7 -top-10 h-12 w-5 rounded-bl-xl …' │ 'img' │ 'leo.webp' │ '16x4' │ 'auto' │ '1' │
```

With the fix back: `Line/content overlaps inspected: 1` / `No decorative line paints over a photo or
a control.` The one inspected overlap is the elbow over the gap between avatars, which paints under
both. Verified visually at 320 / 390 / 430 / 1440 in light and dark, plus RTL at 390.

### 01:33 — Three black discs, and the state nobody had rendered

The next crop was four checklist rows: three pairs of a solid black circle and struck-through grey
text, one hollow circle and live black text. "Is this a design or a bug?"

A design — the checklist is the evening shutdown ritual, the black discs are done, the hollow one is
not. Every piece was right. The *tick inside the disc* had never been rendered.

`.fx-check-mark` starts at `stroke-dashoffset: 16` and is only drawn by
`.fx-check[data-checked="true"] .fx-check-mark`. `Tick` filled its box from `on` but relied on the
caller to supply the `.fx-check` wrapper. The interactive callers do — they wrap each row in
`.fx-check` with `data-checked` for the squash. The static paper checklist does not; it just maps
`<Tick on={i < 3} round tone="ink" />`. So `on` painted the disc black and nothing ever pulled the
white stroke into view.

Measured, not guessed: on that card every filled box was `lab(2.75 0 0)` with `dashoffset: 16px`
and `checkedAncestor: false`, while working checkboxes elsewhere on the route read `0px`.

The fix is one wrapper inside `Tick`, not four edits in the card: `<span className="fx-check"
data-checked={on}>` around the box. Nesting it inside an interaction row that already has one is
harmless — the inner box finds its own ancestor — and now `on` alone is enough to show a mark. A
sweep of all 18 routes found **93 check boxes and exactly this one card affected**: the same
"correct in the interactive path, never rendered in the static path" shape as the unclipped media
well.

`scripts/audit-ticks.mjs` states the invariant: a box that computes a filled background must not
have its mark still offset. Proven by reverting the wrapper — build restarted, three findings, all
on «Evening shutdown ritual» — then restored: **93 boxes, every filled box draws its tick**.

### 02:10 — A word cut in half, and the axis nobody audited

The next crop was the «Today's agenda» card: the `09:00 Standup` block sliced through its glyphs,
the top half of the letters visible, the rest gone. "Is this normal, in your opinion?" No.

The agenda places each event absolutely, with its height computed from its duration. A 15-minute
standup came out as a 13px `li` holding a 16px line of text, and the block's own `overflow-hidden`
cut the line. The fix is a floor, not a new formula: `min-h-6` on the `li`. A height derived from
data must never go below the height of the text it carries.

The more important finding was why this was never caught. `audit-clipping.mjs` — the auditor
written at 21:40 for exactly this class, a card clipping its own content — only compared
`scrollWidth` against `clientWidth`. It was horizontal-only. `.fx-card` is `overflow: hidden`, and
every card that fixes its shape with `aspect-*` silently cuts whatever does not fit underneath. That is
the same one-axis blindness the chart auditor had.

Extending it to both axes found **22 cards** on the first run. Five were false positives, and each
taught the auditor something:

- **Staged transforms are not overflow.** The QR result sheet waits at `translateY(110%)`, and news
  captions slide in. The auditor now flattens transforms, animations and transitions inside cards
  before it measures.
- **Entrance animations must settle.** The safari log stamps scale in at 2.2× over 560ms plus 180ms
  per item, so the auditor waits 2.2s after scrolling.
- **Decor inflates `scrollHeight`.** The decision is now made from in-flow boxes against the card's
  inner bottom edge, not from `scrollHeight`. Absolutely positioned decor, odometer columns and
  textless `aria-hidden` art are excluded.
- **A closed accordion keeps its boxes.** In «Syllabus», `.edu-acc` collapses to `0fr`, but its rows
  still have layout boxes below the fold. The auditor skips content that an inner clip holds on
  purpose.

That left **17 real cards**, and each one had something the user would need. «Open an account»
lost its CTA and the FDIC line at 1440. «Dispatch from the field» lost its byline by 80.8px. «Key
questions» cut the open answer, and «QR scanner» cut its result sheet. The rest were heroes and
posters: Certificate, Today, Priority matrix, October, Do not disturb, Golden hour and others.

The fix follows one rule. `min-height` beats `aspect-ratio`, so `aspect-*` keeps its shape where
the content fits, and a measured `min-h-[…]` lets the box grow where it does not. Where the ratio
was only a preference, as on Open an account, Dispatch, Key questions and QR, it was removed and
the card simply grows. The first `min-h` guesses were too small more than once. Every value was
re-measured as card height plus reported excess, then rebuilt and re-audited.

Proof by revert: Dispatch was put back to `aspect-square min-h-80` and rebuilt. The auditor
reported exactly one card, Dispatch, downwards by **80.8px**, which is the same number the first
measurement gave (`verification/clip/audit-proof-reverted.txt`). With the fix restored, the result is
**0 cards clipping at 320 / 390 / 768 / 1440 on either axis**. Screenshots in
`verification/clip/` show the Standup label, the FDIC line, the QR sheet and October's last row
fully rendered.

Full regression after the change: tsc clean, build OK, tab-stop ceiling and reduced motion OK,
emoji OK, hit targets 0, behaviour 10/10, charts 37 OK, seams 237 OK, lines 0 findings, ticks 93 OK,
clipping 0. Recorded as DESIGN.md rule 17. The same pass fixed the rule numbering: ticks are 15 and
the line is 16.

### 16:20 — The card that looked perfect and did not work

The next screenshot was the `Neon Rain` trailer: a still frame, fully painted, nothing clipped,
title legible, controls drawn, time at `0:00 / 2:14`. "Find a bug in this card yourself."

A still frame cannot show it, so I pressed the controls instead of looking at them. The whole
bottom row was dead. Play, pause, the elapsed time, the scrubber: every control in it was
`pointer-events: none` from the first frame, while painting normally.

The cause was three lines of CSS written two sweeps earlier, for a different bug. To stop a
decorative scrim from eating presses on the control drawn above it, I had switched off six
families of paint with:

```
[class*="fx-scrim"], [class*="lf-veil"], [class*="tr-scrim"], [class*="ent-scrim"] { pointer-events: none }
```

That is an attribute *substring* match. It was meant to match layer class names, and it does — but
Tailwind writes token references into the class attribute verbatim, so the trailer's control bar,
whose class list contains

```
bg-[linear-gradient(to_top,var(--fx-scrim),transparent)]
```

also contains the text `fx-scrim`. The rule landed on the bar, the bar went `pointer-events: none`,
and every control inside it inherited the dead pointer path. Nothing threw. The card never
responded, and every screenshot of it looked correct. All four families end in a segment (`-b`,
`-s`, `-t`, `-call`), so one character fixes it: `[class*="fx-scrim-"]` matches a layer and no
longer matches a utility that merely names the token.

That was not the whole card. Pressing the centre button on a phone profile showed a second
failure: the staging fades the title bar and the big button out on play, and the only rule that
brought them back was `@media (hover: hover)`. A touch user lost every control and had no way to
stop the film. Even on a desktop, the faded centre button still had `pointer-events: auto` at
`opacity: 0` — an invisible 80×80 target in the middle of the video, eating the tap meant for it.
So hiding became two acts: `visibility` switches with the fade (delayed by its duration, so the
transition is still seen), and the row that must stay — play/pause, time, scrubber — is no longer
part of the fade at all.

The third defect was geometry, and it is the same class as the section above. At 320 the card is
`aspect-video`, 288 wide and 162 tall, and its two chrome bars measure 82 + 76 = 158 of that: the
title ran under the play circle and the photograph was a 4px sliver. Measured across widths, the
floor that clears the baseline of «Neon Rain» from the button is **13.5rem**. That is rule 17
again, applied to a card whose content is its own chrome.

One measurement lesson, because it nearly sent me the wrong way: my first overlap test compared
the title *bar* with the button and reported a clash at 320 and 390. The bar spans the full card
and overlaps the circle by design. The test was wrong, not the card. Measuring the painted text
and the badge against the circle — closest point to the centre versus the radius — reported 0 at
320 and 390 once the floor was in place, which the screenshots confirm.

`scripts/audit-trailer.mjs` now states all of it: on both a mouse and a touch profile, while
playing, there must be a pause control that is visible *and* receives its own press; a control that
has faded out must be out of the pointer path; the elapsed time must stay readable; the painted
title must clear the circle at 320 / 390 / 768 / 1440; and no in-card control on any of the 17
routes may be switched off by a scrim substring match. Proven by revert: with the old selectors
restored and rebuilt, two checks fail on `pointerEvents: none`; restored, **15/15**.

The sweep for the class found exactly one instance — the trailer — because it is the only place
where a token reference and a control share an element. That is worth stating plainly: the bug was
rare, but the *rule* was unsound everywhere, and it would have returned the next time someone
wrote a gradient with a scrim token on a bar that holds buttons.

### 19:15 — The button that jumped out from under the finger

I had reported that card as fixed. It was not, and the reporter said so: "the play button in the
circle shifts left and up when you click it."

They were right, and my audits were structurally blind to it. Every check I had measured the
button *at rest*. This defect only exists during the press, for as long as the pointer is down,
and it resolves the moment the press ends. A screenshot, a bounding-box audit and a hit-test all
agree the card is perfect — because none of them holds the button down.

Measured with the pointer held: the disc sat at the card centre at rest, then jumped to
**−40px / −40px** and shrank to 72px. Released, it snapped back to 0/0.

The cause is Tailwind v4's split of transforms. `-translate-x-1/2 -translate-y-1/2` are written
into the `translate` property, and `transform` stays `none`. The press rule was:

```
.ent-bigplay:active { transform: translate(-50%, -50%) scale(0.9) }
```

which applies the −50% offset a second time, on top of the one already in `translate`. Half of an
80px disc is 40px in each axis, exactly the number measured. The fix is to stop duplicating the
centring: `.ent-bigplay:active { transform: scale(0.9) }`. Center belongs to `translate`, size
belongs to `transform`.

One more place had the same mistake, quieter: the hover-reveal rule restored the button with
`transform: translate(-50%, -50%)`, so on a desktop the disc also sat 40px off-centre for as long
as the pointer was over a *playing* card. Both now use `transform: none`.

The audit learned to press things. `scripts/audit-trailer.mjs` now sends a real `mouse.down()`,
holds, measures the disc against the card centre, asserts that the centre does not move while the
width does, releases, and checks it returns. Proven the same way as everything else here: with the
old rule restored and rebuilt, one check fails with exactly `held -40/-40`; restored, **18/18**.

The general lesson is the one I keep relearning on this project, in a new form. Two earlier
sweeps were blind to an axis — the clipping auditor only checked width, the chart auditor only
checked the final frame. This one was blind to a *moment*: the pressed state is not the resting
state, and a control that is correct at rest can still be wrong under a finger.

### 20:40 — The gold that was mud, and the check that would have agreed with it

"Fix the yellow in this card." The screenshot showed a trophy tile and a `+50G` badge in a colour
I would have called dirty olive, not gold, on an otherwise correct black toast.

The card had a comment defending the choice. It said that a `chart-*` fill does not flip in dark
mode while `text-text-primary` does, so white on yellow-400 would be 1.4:1 — and therefore a wash
over the local surface keeps the accent hue while letting the ink follow the theme. Every clause
of that is true. The conclusion was wrong, because the surface it washes over is `ent-ink`, which
is `neutral-950` plus `white` in *both* themes — a "physical object" class that deliberately
ignores the theme.

So the wash had nothing to lighten. Measured:

- `color-mix(in srgb, chart-8 24%, transparent)` over `rgb(10 10 10)` composites to
  `rgb(69 56 8)` — hue still 47°, but **15% lightness**. Gold at 15% lightness is a brown.
- The ink was `text-text-primary`, which does follow the theme, so in light mode it painted
  `rgb(10 10 10)` on that brown: **1.71:1**. The trophy and the score were not muddy.
  They were unreadable.

Both halves were independently legal — a translucent token is a legal background, a semantic ink
is a legal colour — and only the composite was wrong, which is why nothing above the browser had
noticed in four rounds of audits.

The fix is the pair the codebase already uses three times for yellow on a dark object:
`bg-chart-8` opaque with `text-accent-950`. Measured **9.31:1**, hue 47°, saturation 100%. Looks
like gold in both themes, because there is no theme-dependent step left in it.

The sweep for the class found exactly one other instance, and it was the same author's same idea:
the cassette label in `ent-sound.tsx`, 28% over `ent-ink` with `text-text-primary`, **1.93:1**.
Two instances, one construction, one rule.

`scripts/audit-contrast-wash.mjs` composites every translucent token wash through its real
ancestor chain and its real ink on all 18 routes in both themes, and requires 4.5:1. Two things it
does that a plain contrast check would not:

1. It also requires a gold accent to *look* like gold — solid, hue 35–65°, saturation above 55%.
   `rgb(69 56 8)` with white ink would have passed a contrast check at 8:1 while still being the
   brown in the screenshot. Contrast says "readable"; it does not say "is the colour you meant".
2. It asserts the dark pass actually rendered dark. This project themes with `.dark` on `<html>`
   from `localStorage`, not `prefers-color-scheme`, and my first run of the audit silently
   compared light against light — the same class of error as the bug itself, one layer down. The
   screenshot of the "dark" card came back white, which is how I caught it.

Proven by revert, as usual: with both washes restored and rebuilt, **0/8** with the exact numbers
`1.71:1` and `1.93:1`; fixed, **10/10**.

### 21:05 — "Something is wrong with the text next to the knob"

That was the whole report, and it was accurate: not "the labels are misaligned" but *something*
is wrong. The transfer tracker showed a rail, a plane on it, and four words underneath, and
nothing about it could be measured with a ruler and pronounced broken.

It was three faults stacked, each invisible alone:

1. The rail carried `mx-2`, a fixed 8px inset. The label row carried none. So the two
   coordinate systems began 8px apart at the left and ended 8px apart at the right.
2. The knob walked `pct = step / 3`, i.e. 0 / 33.3 / 66.7 / 100% of the rail. Four equal
   columns put their centres at 12.5 / 37.5 / 62.5 / 87.5%. Those two ladders intersect
   nowhere — the offset alone was 14.3px at 1440 on the step shown in the report.
3. The first and last labels were `text-start` and `text-end`, so even their glyphs were not
   centred on the column they belonged to.

The drift also *changed* with every step: 14.3px on one, 12.9 on the next, 8 on the last.
That is why it read as "off" rather than "broken" — a fixed offset looks like a design
choice; a wandering one looks like a mistake.

The geometry that closes it is a single sentence: inset the rail by half a column on each
side. Then its ends sit exactly under the outer labels' centres, the knob walks between two
points that both belong to words, and each of the four steps lands on the middle of its own
label. `mx-[12.5%]` is that sentence in CSS; centring *all* four labels is the second half,
and the correction is only complete because of it.

Two details came out of checking it rather than reasoning about it. The inline offset had to
move from `left` + `-translate-x-1/2` to `insetInlineStart` + RTL-mirrored nudge, or the
whole track walks backwards in an RTL page while the words read forwards. And at 320px the
four cells are 61px while «Converted» sets 61.4px in caption-1 — the words were touching, 5px
apart, and the word was wider than the column that was supposed to hold it. Dropping to
`caption-2` (11px, same scale) buys 9.2px of gap and keeps every glyph inside its cell.

`scripts/audit-track-labels.mjs` does not trust the markup. It finds the rail by shape (a
long, thin bar) and the knob by shape (a small square span with an icon), reads the current
step from `aria-current="step"` rather than from a counter, and compares the knob's centre
with the *painted glyph box* of that step's label. All four steps, all four widths: 28/28.
Proven by revert — old markup restored and rebuilt, **8/28**, with the misses printing as
`knob 198.3 vs glyph centre 190.7`. Restored: 28/28.

My first version of that audit passed 0 findings on broken markup, because it found the
knob and called it the rail. Writing a check about geometry is not exempt from the rule that
the check must be about the right geometry.

### 21:20 — The chips that stacked on each other

The wallet pocket spaced three cards 38px apart. A card's EMV chip sits 16px down from its top edge and is 27px tall, so its bottom lands at 43px. The card below covered the bottom 5.2px of that chip at rest. It did not read as a clear overlap, only as a smudge, which is why the layout was never flagged.

The first fix, a 48px step, cleared the rest state. The user then hovered the second card and it pushed into the chip above by 17.2px. Hover lifts a card 22px, and my first audit only looked at rest. I had shipped a fix I had not measured in its moving state.

The fix is a 72px step with the pocket at `h-96` and the first card at `top: 30`: chip bottom at 43px, plus the 22px lift, plus 7px clearance, and the lift of the top card stays inside the pocket's clip. `scripts/audit-wallet-chips.mjs` checks the rest state and the hover state of every card, at 320 / 390 / 768 / 1440 in both themes: 32/32. Reverting to 48px passes rest and fails 16/32 on hover, which is the proof that the hover state is covered.

### 21:40 — The ring that was squeezed into an oval

The "38%" in the mortgage card looked off-centre inside its circle. The label was centred on its box to the pixel. The box itself was the problem: the ring sits in a `flex items-center gap-4` row, and the row let it shrink. Measured, it was 89px wide at 320, 96px at 390 and 768, and 67px at 1440, while its style said 96px. The SVG fills that box, so the arc was stretched into an oval.

The fix is one class, `shrink-0`, on the `Ring` root, so every caller is covered rather than only this card. `scripts/audit-ring.mjs` asserts the box is 96×96 and the label centre matches the ring centre at 320 / 390 / 768 / 1440 in both themes: 32/32. Without the class the audit gives 28/32.

The next bug was in my own fix. Adding `z-index: 1` to the lifted card drew it over its neighbours, and the text of the card below came through the gap. The text was not a chip problem, so the chip audit could not see it. The real cause was that `Plastic`'s inner layers (`z-10`) had no stacking context of their own and escaped the card. `Plastic` is now `isolate`. The chip audit still passes 32/32 without this, so it does not prove the text is clean. That check is still missing.

## Enumeration for the case study

The log above is chronological. For writing the story, here is the same run restructured.

### The problem in one paragraph

Eleven shopping cards already existed and behaved correctly in dark mode. Thirty-two more were
added on top, and every one of them showed a white block that glared in the dark theme. The
interesting thing is *why*: the original cards work because their media well is a semantic token
and their art is a transparent cut-out, so the theme shows through the image. The new cards broke
that contract at the asset level, not the CSS level — and the original CSS contained a
one-line exception for opaque art that made the wrong approach look sanctioned.

### The numbers

| | Before this run | After |
| --- | --- | --- |
| Shopping cards | 11 formats | 11 formats + 32 in 8 families = 43 |
| Cards site-wide | 20 | 52 |
| Route | `/shop` | `/shopping` |
| Index counters | three claims, all wrong | derived from one `count` / `target` pair |
| Media well | white in dark mode on new cards | `--color-background-secondary-default` everywhere |
| Product art | opaque photo on white field | alpha cut-out trimmed to object |
| Hover | hairline only, `-2px` lift | `--shadow-card` → `--shadow-lg`, `-3px` |

### Decisions worth defending in an interview

| Decision | Alternative rejected | Why |
| --- | --- | --- |
| Regenerate all 32 assets as cut-outs | Patch the CSS to dim the well in dark mode | The CSS patch fakes the outcome. The well is a token; the asset was the thing out of contract. Fixing the asset means the next card inherits the behaviour for free instead of needing a rule. |
| 8 families of 4, each family named for its argument | 32 variations of one card | The families turn the page into a matrix: same argument, four strategies. It also spreads the work across different parts of the design system (images, numerals, forms) instead of hammering one. |
| Trim to the alpha box + fixed 24px margin | Let the model centre the object | 32 independent generations have 32 different ideas of "centred". Trimming to the silhouette and padding by a constant is the only way to get one optical size without per-image manual work. |
| Zero padding on thumbnails | Same 8% padding at every size | 8% of a 56px well is 9px per side — most of the thumbnail. The file already carries a 2.3% margin from the trim, so the small well can go to zero and still look framed. |
| Hover gated on `data-interactive` | `.shopx:hover` for every card | Two Edge panels are deliberately inert. A lift there promises a click that does nothing, and the empty-filter state is exactly where a user is most likely to click in frustration. |
| Copy the first series' shadow rather than tune a new one | Invent a third elevation | Two cards on one page with two different hover feelings is a craft failure that no individual rule reveals. |
| Leave the chart-token swatches alone | Replace with real finish colours | They are on-token, theme-aware, and identical in behaviour to the first series. Changing them in one run without the other would make the two halves disagree — a worse defect than a slightly-off cream. |

### Candidate narrative arcs

1. **"The bug was in a PNG."** Best title, cleanest arc: a token-audit-clean component that is
   still wrong, because the contract it broke lives in the binary asset. Ends on the general
   lesson that design systems cannot reach past the boundary into the assets they display.
2. **"Copying an exception without copying the reason."** The `[data-art="generated"]` white
   override is the villain: a documented workaround that survived long enough to be copied as
   if it were a rule. Ends on how exceptions should be deleted when their cause is removed.
3. **"Eight arguments, not 32 cards."** Design-led rather than debugging-led: the family table,
   why each family stresses a different part of the system, and what four layouts of the same
   product prove that one does not.
4. **"Six defects, zero from the compiler."** The verification story: what screenshot review
   caught that `tsc` could not, with the four dark-mode findings as evidence, ending on the
   implied cost of any process that treats a green build as done.

### Evidence map

| Artifact | Path |
| --- | --- |
| Families, both themes | `verification/families/family-*-{light,dark}.png` |
| Phone captures | `verification/families/phone-*.png` |
| First series vs new cards, same theme | `verification/families/format-01-dark.png` next to `family-poster-dark.png` |
| Hover, resting vs lifted | `verification/hover/card-{light,dark}-{rest,hover}.png` |
| Index and rail counters | `verification/gallery/index-1440-{light,dark}.png` |
| Nav grouping (Formats / Families) | `verification/gallery/drawer-shop.png` |
| Card source | [`shopping-cards.tsx`](components/application/shopping/shopping-cards.tsx:1) |
| Family CSS | [`styles/shopping.css`](styles/shopping.css:1) |
| Catalogue | [`shopping-catalog.ts`](components/application/shopping/shopping-catalog.ts:1) |
| Art generator | [`scripts/generate-shopping-art.mjs`](scripts/generate-shopping-art.mjs:1) |

### What is still weak, stated plainly

The page is a gallery of formats, not a product grid, so the 32 cards were never load-tested
together under real data. The asset weight is the concrete symptom: 30 MB of PNGs for a demo
section, no `srcset`, no WebP. The swatches do not describe the product. These are the three
things a sharp reviewer would raise, and they are the three things listed under open debts
above.

## Third run — the polish pass (2026-12-20)

A session driven entirely by screenshots and one-line complaints, no new types, no new routes.
Seven reports came in; four were real defects in the code, one was a real defect in my own fix,
one was a real regression I had introduced, and one was not a bug at all. The ratio is the
interesting part: a report is a *perception*, and perception can be right about the feeling and
wrong about the cause.

Each entry below follows the same shape on purpose — **symptom → measurement → cause → fix →
proof** — because that is the shape a publication can be built from without re-deriving anything.

### 1 · The progress bar nobody could read

**Symptom.** "The grey progress bar doesn't read over the lime container."

**Measurement.** The fill and the surface behind it were the same hue family at nearly the same
lightness, so the filled portion and the empty portion were distinguished only by a small
contrast step. On a lime surface the bar disappeared into the card.

**Cause.** The track was a neutral token (`bg-background-tertiary-default`) chosen for the
default card surface. The card, however, is `bg-status-lime-background` in its first mode. A
token that is correct on one surface is not correct on every surface — the track has to be
derived from the *card* it sits on, not from the palette in the abstract.

**Fix.** In [`tr-ground.tsx`](components/application/travel/tr-ground.tsx:410), the first mode
uses `bg-background-primary-default` as the track with `bg-status-lime-text` as the fill; the
other modes keep `bg-background-tertiary-default` with `bg-text-tertiary`. Text and icon contrast
was already fine — only the fill needed the reset.

**Proof.** Screenshots at 390 light, 390 dark, 1440 light.

### 2 · The hover that did nothing (and then the hover that jumped)

**Symptom.** "Check the hover effect on these cards — it jerks sharply on hover."

**Measurement.** Moving the pointer onto an `FxCard` and reading `getAnimations()` showed
`fx-rise` still attached with `fill: both`, holding `transform: none`. The computed transform
never reached `translateY(-3px)`. Once the first frames were past, the card jumped instead of
lifting.

**Cause.** A CSS animation with `animation-fill-mode: both` keeps writing its final value after
it finishes, and animated values outrank normal declarations in the cascade. `fx-rise` ends at
`transform: none`, so it was silently overriding the `:hover` transform — and the transition on
that same property — for the entire life of the card. The reveal animation was correct in
isolation and had been poisoning every hover state since it was written.

**Fix.** One keyword in [`fx.css`](styles/fx.css:52): `both` → `backwards`. The animation now
only applies its *from* state before it starts and releases the property when it ends.

**Proof.** Measured the card transform mid-hover: it reaches `-3px` over 200–250 ms and the photo
scales to `1.04`, i.e. both the lift and the media zoom are alive again.

**The mistake worth publishing.** The first measurement attempt reported "no change" and I nearly
wrote that off as a browser quirk. The pointer had simply not been over the card. The real cause
was found only after looking at `getAnimations()` rather than at the rendered pixels — a reminder
that "it doesn't respond" and "I didn't touch it" look identical from the outside.

### 3 · The now-line that was three lines

**Symptom.** "Align the current state: 13:24, the round dot, the dark red line."

**Measurement.** The label, the dot, and the rule each carried their own vertical offset. The
dot additionally had `-translate-y-1/2` while its `pr-now-dot` keyframe was animating
`transform: scale()` — two writers for one property, so the nudge was being overwritten every
frame the breathe animation ran.

**Cause.** Three elements, three coordinate systems, and one property animated by two owners.

**Fix.** In [`pr-time.tsx`](components/application/productivity/pr-time.tsx:176) the row became a
single alignment context: `absolute inset-x-0 z-10 flex h-4 -translate-y-1/2 items-center`, the
label `w-9 text-end text-caption-2-bold leading-none`, the dot `ms-2 size-2 shrink-0
rounded-full`, the rule `h-0.5 flex-1`. The vertical offset now lives on the container, once;
the dot only breathes.

**Proof.** Measured centres of label, dot and rule at 390 px: equal at 450.27 px.

### 4 · The skeleton that looked like a chart

**Symptom.** "Improve the design: the paddings are too large, the spacing on the right is
asymmetric, and I don't understand these grey horizontal lines — is this a progress bar, or
dividers, or something else?"

**Measurement.** Three rows in the "New posts" card, each a face, a name and a 2 px-high bar at
`w-4/5`. The card itself was `p-4` with `min-h-72`, so at three rows it held a large empty well.
The `w-4/5` bar left 20% of the row empty on the *end* side, which read as a broken right margin
rather than as a truncated line of text.

**Cause.** Two separate faults. The bar was a loading placeholder with no context around it — no
label, no shimmer, no "loading" wording — so a user has no way to read it as anything other than
a chart or a rule. And the placeholder was deliberately narrower than its text column, which is
correct inside a real skeleton list and wrong when the only thing in the card is the skeleton.

**Fix.** In [`NewPostsPill`](components/application/social/sc-feed.tsx:426): paddings `p-3`, rows
`p-2.5` / `gap-2.5`, avatar `size-8`, no `min-h-72`, `gap-2` between rows, and the placeholder is
now `h-1.5 w-full rounded-full bg-background-tertiary-default` with `aria-hidden` — full-width,
so the row is symmetric, and quiet enough to read as absence rather than as data.

**Proof.** Build passes; the real check is the sentence the user wrote, which is the actual
acceptance criterion for this card.

**The lesson for the write-up.** Not every report is a code defect. This one was *four-fifths a
comprehension defect*: the component was doing what skeleton lists do, in a place where nothing
said "this is a skeleton". A grey bar is not self-explanatory; if a designer cannot tell a
placeholder from a chart, the placeholder is wrong.

### 5 · The cable car that was not on its cable

**Symptom.** "Re-check and fix the cable car animation so it syncs with the slider — right now
everything is crooked."

**Measurement.** The photo `public/travel/cable-car.webp` already contained a painted gondola, so
any SVG cabin drawn on top had a twin behind it, and the only way to make the pair agree was to
hand-match a fixed illustration to a photographic cable that is not straight in the frame.

**Cause.** The artwork and the motion were designed separately. A physics layer cannot be
synchronised to a bitmap that already decided where the cable is.

**Fix.** Three steps, in this order:
1. Regenerate the asset through Venice with the cabin removed, same frame (mountains, sky, cable)
   — [`generate-travel-art.mjs`](scripts/generate-travel-art.mjs:1), prompt updated for the
   `cable-car` slug, previous file kept as a backup while the new one was inspected.
2. Draw the cabin as SVG in [`tr-tools.tsx`](components/application/travel/tr-tools.tsx:194),
   hanging from a group at `translate(150 190)` on a wire `M 0 80 L 300 300`, and swing it with a
   `requestAnimationFrame` loop that reads the slider value through `windRef` instead of
   re-rendering.
3. Keep the geometry in one place so the wire, the cabin and the slider read the same number.

**What is still wrong.** `status-red-background` does not exist in [`theme.css`](styles/theme.css:1),
so the cabin is painted with `chart-3` and renders pink rather than red. The cabin's wire does not
yet sit exactly on the photographic cable at 1440. Both are listed as open debts below rather than
claimed as done.

### 6 · The avatar that was squashed, which I could not find

**Symptom.** A screenshot with one face flattened: narrower than it was tall.

**Measurement.** All six orbit avatars in `CommunityHero` measured `36 × 36` at 1024, 1280 and
1440, sampled four times per width across a rotation cycle, with `transform: none` and
`scale: none` on every image. At 390 the orbit is not rendered at all — its wrapper is `lg:block`
— so the `0 × 0` readings there are correct, not a bug.

**Outcome.** Not reproduced. A defensive change was still kept in
[`sc-community.tsx`](components/application/social/sc-community.tsx:62): the wrapper is
`flex shrink-0` and the image carries `aspect-square shrink-0`, so no future flex context can
squeeze a circle into an oval.

**The lesson for the write-up.** This is the honest entry, the one that keeps the rest credible.
An absolutely positioned avatar inside a rotating wrapper is exactly the shape of bug that can
depend on a sub-pixel layout the headless browser does not reproduce. Saying "fixed" without a
reproduction would have been a lie; saying "covered defensively, still unconfirmed" is the truth
and it costs one sentence.

### 7 · The fan that was not portrait and was not centred

**Symptom.** "Improve these cards — originally they weren't portrait, and the centring broke."

**Measurement.** In [`DuplicatePhotos`](components/application/utilities/ut-device.tsx:221) the
fan wrapper was `mx-auto mt-2 w-[46%] flex-1` — a 46%-wide box centred inside a square card — and
each frame was `width: 58%` of *that* box, offset by `(i − 1.5) × 28%`. Two consequences: the
frames were near-square because the box was narrow, and the group's optical centre sat left of the
card's axis because the fan's own overflow was not accounted for.

**Cause.** The fan was sized against its own container instead of against the card, so every
number in it was a percentage of the wrong thing.

**Fix.** The wrapper is now `w-full`; each frame is `width: 40%` with
`insetInlineStart: calc(30% + (i − 1.5) × 12%)`. Frames are still overlapped, each still owns a
reachable strip for its own press target, and the four centres fall symmetrically around 50%.

**Proof.** Measured card centre vs group centre and the two side insets:

| Width | Card centre | Group centre | Left / right inset | Frame size |
| --- | --- | --- | --- | --- |
| 390 | 195.0 | 195.0 | 42.4 / 42.4 | 130–137 × 200–204 |
| 1440 | 850.0 | 850.0 | 42.5 / 42.6 | 131–138 × 204–208 |

The frames are portrait again (height ≈ 1.5 × width) and the group is centred to a tenth of a
pixel at both widths.

## Enumeration for the third run

### The numbers

| | Before | After |
| --- | --- | --- |
| Reports received | 7 | 7 |
| Real code defects | — | 4 (progress bar, hover, now-line, fan) |
| Comprehension defects | — | 1 (skeleton bars) |
| Regressions I had introduced | — | 1 (hover, from my own reveal animation) |
| Not reproducible | — | 1 (squashed avatar) |
| Files touched | — | 6 |

### The one-paragraph version

Seven one-line complaints, seven screenshots, no failing test anywhere. Four of the reports were
real bugs that no compiler and no token audit could see, because each one lived in geometry: a
freshly drawn bar that vanished on the surface it was drawn for, a reveal animation that kept
owning `transform` for the rest of the card's life and quietly killed every hover, an agenda row
in which three elements each had their own vertical axis and one property had two owners, and a
photo fan sized against its container instead of the card it sits in. One report was not a bug at
all but a failure of comprehension — the grey bars were skeleton placeholders and read as a chart,
which is still the component's fault. One was my own animation poisoning a state I had never
re-rendered. One could not be reproduced at any of four widths and is documented as such rather
than closed.

### Candidate narrative arcs

1. **"Seven screenshots, zero stack traces."** The safest, most reusable arc: one bug per section,
   each opened by the user's own sentence, each closed by a measurement. Ends on the ratio — four
   real defects, one comprehension failure, one regression of my own, one ghost.
2. **"The animation that ate the hover."** The most technical and the most satisfying: a single
   keyword, `fill-mode: both`, that makes a finished animation keep asserting `transform: none`
   over every `:hover` in the card. General lesson: an animation must release the properties it
   borrowed.
3. **"You cannot sync motion to a bitmap."** The cable car as a pipeline story: the asset had to
   be regenerated before the physics could exist, and the honest ending is the two open debts
   (a missing red token, a wire that is still 3 px off the photographic cable).
4. **"A grey bar is not self-explanatory."** The design-criticism arc, shortest of the four:
   a skeleton in the wrong place reads as data. Ends on the rule that placeholders need context,
   not just calmness.
5. **"I could not reproduce one of the seven."** The credibility arc. Every other article in this
   space claims a clean sweep; this one shows the entry that stayed open, and why writing
   "covered defensively, unconfirmed" is worth more than a green checkmark.

### Evidence map

| Artifact | Path |
| --- | --- |
| New posts card | [`sc-feed.tsx`](components/application/social/sc-feed.tsx:426) |
| Orbit avatars | [`sc-community.tsx`](components/application/social/sc-community.tsx:56) |
| Duplicate photo fan | [`ut-device.tsx`](components/application/utilities/ut-device.tsx:221) |
| Reveal animation and hover lift | [`fx.css`](styles/fx.css:52) |
| Agenda now-line | [`pr-time.tsx`](components/application/productivity/pr-time.tsx:176) |
| Greenest progress bar | [`tr-ground.tsx`](components/application/travel/tr-ground.tsx:410) |
| Cable car physics | [`tr-tools.tsx`](components/application/travel/tr-tools.tsx:194) |
| Cable car asset generator | [`scripts/generate-travel-art.mjs`](scripts/generate-travel-art.mjs:1) |

### What is still weak, stated plainly

The cable car's wire is still not exactly on the photographic cable, and the cabin is pink because
the red token I reached for does not exist. The squashed avatar has no reproduction and therefore
no proof. The FxCard hover fix was verified on `/photo` and the fan on `/utilities`, but not across
every route and not in dark mode. Three of the seven fixes have a measured number behind them and
four have only a screenshot — which is exactly the imbalance a sharp reviewer would point at.
