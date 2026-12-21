# Card design decisions — BoardUI card lab

Spec source: *Card UI design with eight-zone anatomy and CSS grids that scale* (setproduct).
This file records what was decided, not what was described. Anything that departs from the
article carries a reason.

## Base

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next 16.3.3 / React 19.2.4 (from BoardUI) | No reason to swap; the registry is Next-first |
| Styling | Tailwind v4 + BoardUI semantic tokens | Article forbids raw values; the token layer already exists |
| Shape | `rounded-3xl` cards, `rounded-md`–`rounded-xl` inner, `rounded-full` pills | BoardUI rule; matches the article's 24px radius |
| Surface | `bg-background-primary-default` + `border-border-button-default` | Same pair BoardUI uses on every panel |
| Accent | `accent-500`/`accent-600` ramp | Selection, focus ring, primary button |
| Shadow | `shadow-card` resting, `shadow-lg` raised | Article allows exactly two levels |
| Type | `text-title-3-semibold` title (18px), `text-body-2-regular` body, `text-caption-1-*` meta | On the ramp; no hand-stacked sizes |

## Card tokens (scoped to the card layer, not global)

```css
.card-scope {
  --card-radius: 1.5rem;   /* 24px, matches the article and BoardUI rounded-3xl */
  --card-pad: 1rem;        /* 16px comfortable */
  --card-gap: 1.75rem;     /* 28px — must exceed the largest inner group gap */
  --card-media-ratio: 4 / 3;
  --card-accent: var(--color-accent-500);
}
.card-scope[data-density="compact"] { --card-pad: 0.75rem; --card-gap: 1rem; }
```

Density is a variable pair on the grid, as the article prescribes, so one screen can hold a
compact KPI row above a comfortable report grid without a class per card.

## Eight zones → three presets

| Zone | Element | Token / rule |
| --- | --- | --- |
| media | `<img>` or SVG, `aspect-ratio` from token | 4/3 cover; 1/1 contain on tinted fill for products |
| meta | `<p>` 12–14px | `text-caption-1-regular` `text-text-tertiary`; chips allowed |
| title | `<h3>` + real `<a>` | `text-title-3-semibold`, `line-clamp-2`, `min-height: 2lh` |
| body | `<p>` | `text-body-2-regular` `text-text-secondary`, clamp 3 |
| status | Chip or Badge | Chip for semantic tone, Counter for counts |
| key value | `<p>` 32–40px | `text-title-1-semibold`, `tabular-nums` |
| actions | Button / IconButton / ButtonLink | 1 primary filled, ≤2 secondary, rest in menu |
| footer | `<div>` `mt-auto` | avatars, timestamp; pins to bottom edge |

Presets: **media** (media/title/action), **content** (meta/title/body/footer),
**data** (title/key value/status).

## Grid

```
repeat(auto-fill, minmax(min(17.5rem, 100%), 1fr))
```

17.5rem = 280px. `auto-fill`, never `auto-fit`. Feature card spans 2 columns behind a
container query at 36.5rem (584px). Horizontal card flips at 30rem (480px). Shelf uses
`grid-auto-flow: column` with 82% tracks on phone and 17.5rem above 48rem.

## Interaction rules baked into the primitive

1. Stretched link: the `<a>` wraps only the title; `::after` covers the card. Buttons and
   copyable text sit above it with `relative z-10`.
2. Focus ring moves to the card through `:has(:focus-visible)` inside `@supports`, so a
   browser without `:has()` keeps the link's own ring instead of losing all focus indication.
3. Hover lift lives inside `@media (hover: hover) and (pointer: fine)`; `transform` only,
   never margin, so neighbours never move.
4. Selected reads a real checkbox via `:has(:checked)`; the check icon carries the meaning
   so colour alone is never the signal.
5. Disabled: no `href`, `aria-disabled="true"`, `role="link"`, opacity 40%, plus a reason line.
6. Two tab stops per card maximum; a skip link sits above the grid.
7. Anything painted over the surface is paint, never a control: scrims, veils, curtains and
   decorative frames carry `pointer-events: none`. A layer that must intercept says so out loud.
8. A flipped card's turned-away face is `inert`, not merely hidden by `backface-visibility`.
   Hidden paint is not hidden focus.
9. A card that switches to `display: grid` still declares `grid-cols-1`. The implicit column of a
   bare grid is `auto`, i.e. `max-content`, so it grows to the widest string inside it, and the
   overflow is clipped by the card's radius with no scrollbar and no warning. `grid-cols-1` is a
   `minmax(0, 1fr)` track — the card's own width.
10. Never pair a fixed `aspect-[…]` with `min-h-*` on the same box. A ratio ties width to height,
    so a minimum height is also a minimum width (`160 × 21/9 ≈ 373px`), and that floor lands on
    every sibling. Use the ratio alone below the breakpoint, and add `min-h-*` only where the
    column is wide enough to absorb it.
11. Prices and amounts never shrink and never wrap. `shrink-0 whitespace-nowrap` on the number,
    and let the row around it wrap instead.
12. An emoji in a fixed badge uses `.emoji-badge`, not `place-items-center` alone. Emoji ink is
    taller than its line box (a 20px hand paints 25px in a 24px line), so centring the line box
    leaves the glyph high and touching the top arc. `.emoji-badge` sets `line-height: normal`,
    which centres the ink within 0.7px at every size — measured across 32/48/56px discs and
    font sizes 16–32px. A numeric line height is off by 2–10px. Any rule that overrides
    `display` on the same element (`.sc-wave { display: inline-block }`) must be beaten by a
    two-class selector, or centring never engages.
13. Never combine `vector-effect="non-scaling-stroke"` with `pathLength`-normalised stroke
    drawing. `pathLength={1}` + `stroke-dasharray: 1` + `--to: 0` is how every `.fx-draw` line
    animates at any size — but under `non-scaling-stroke` Chromium reads `stroke-dasharray` in
    **screen pixels**, so a 1-unit dash paints one pixel and the line stops ~20% short while its
    area fill runs on to the corner. Each of the three is fine alone; together they truncate.
    Pick one: keep `non-scaling-stroke` and drop `pathLength` (draw at a real length), or keep
    `pathLength` and drop `non-scaling-stroke` (the stroke then scales, ~7% across 320–1440px —
    invisible). Progress rings encode their value in `stroke-dashoffset` and are *meant* to stop
    short; they are the one legitimate exception, and `scripts/audit-charts.mjs` excludes any
    path with an arc command for exactly that reason. The same interaction has a second symptom
    that a rightmost-pixel check misses: the path can paint its start, gap, and paint its end, so
    the line *reaches* its geometry while being broken in the middle (measured on the sprint
    burndown: a solid 197px hole at x=205). The auditor therefore also measures the longest
    interior gap per column and fails any solid stroke with a hole over 6px; a two-token
    `stroke-dasharray` is a real dash pattern and is exempt.
14. A media well must clip the photo it holds, because the photo is the thing that grows.
    `.fx-card:hover .fx-photo { transform: scale(1.04) }` enlarges the bitmap on all four sides —
    4.8px past the bottom of a 3:2 well at 1440, 7.2px past each side. A scrim is `inset-0` at the
    well's unzoomed size, so an unclipped well shows a strip of *unscrimmed* photo between the
    scrim's boundline and the card body: a bright notch at the media/body seam (the location post),
    and the same notch under every scrimmed hero. The card's own `overflow: hidden` cannot save it,
    because the spill lands inside the card, just outside the well. One rule in `styles/fx.css`
    covers all of them — `.fx-card *:has(> .fx-photo):not([class*="overflow-"]) { overflow: clip }` —
    clipping only the wells that declared no overflow utility of their own, and adding no scroll
    container. `scripts/audit-seams.mjs` enforces it: 237 wells, every one clips.
15. A state that has to look filled must actually be filled. `.fx-check-mark` is hidden by
    `stroke-dashoffset: 16` and only drawn by `.fx-check[data-checked="true"] .fx-check-mark`,
    so a check box whose mark never receives `data-checked` renders as a solid black disc with
    an invisible tick — which reads as a decorative dot, not "done". The paper checklist shipped
    three of those. The wrapper belongs *inside* the `Tick` component, so `on` alone is enough to
    produce a visible mark and no caller can forget it. `scripts/audit-ticks.mjs` enforces the
    invariant across 18 routes: every filled box draws its tick, every empty box keeps it hidden.
16. A decorative line paints under what it points at, and says so. The reply elbow in the Comments
    card is a later sibling of the parent avatar and carries no `z-index`, so it drew on top of the
    portrait — 16px into a 32px face at every width, and up to 22px when the parent comment wrapped
    to a single line. Do not chase the overlap with a smaller `-top-*`: the needed offset changes
    with the parent's line count, so any fixed value either detaches the elbow or crosses the face
    again. Give the line `-z-10` (the card is `isolation: isolate`, so it lands behind content and
    above the card background) and use the logical corner, `rounded-es-xl`, so the curve stays on
    the start edge in RTL. `scripts/audit-lines.mjs` enforces it across all 18 routes: no
    decorative line may paint above a small round avatar or a real control.
17. A box may fix its proportion, never its content. `aspect-*` is a preferred shape; when the
    content is taller than the shape allows, `.fx-card { overflow: hidden }` cuts it off silently —
    the Open-an-account CTA and FDIC line, a byline, an FAQ answer, the QR result sheet, the
    `09:00 Standup` label sliced through its glyphs. Pair every `aspect-*` on a content card with a
    `min-h-*` equal to the content's measured floor (min-height beats aspect-ratio, so the shape
    holds wherever the content fits and yields only where it does not), or drop the ratio when it
    was only a preference. A box whose height comes from data — an agenda event sized by its
    duration — needs a floor too (`min-h-6` for one line of `py-1` type). `scripts/audit-clipping.mjs`
    now checks both axes at 320 / 390 / 768 / 1440: it flattens transforms before measuring (a
    staged sheet is not an overflow), decides from in-flow boxes rather than `scrollHeight` (scaling
    decor inflates it), and skips content held by its own disclosure (`.edu-acc`). It was blind to
    the vertical axis for the gallery's whole life; on first run it found 22 cards.
18. A selector that switches a control off must match a class name, not a word. Six decorative
    families are switched off with `pointer-events: none` so paint never takes a press — but they
    were written as `[class*="fx-scrim"]`, an attribute substring match. Tailwind puts token
    references into the class attribute verbatim, so
    `bg-[linear-gradient(to_top,var(--fx-scrim),transparent)]` contains the text `fx-scrim`. The
    trailer's control bar carries exactly that utility, so the bar and every control inside it — the
    play/pause button, the elapsed time, the scrubber — were switched off from the first frame while
    still painting normally. Nothing threw; the card simply never responded. All four families end
    in a segment (`-b`, `-s`, `-t`, `-call`), so the trailing hyphen in `[class*="fx-scrim-"]` is
    what separates a layer from a utility that merely names its token. `scripts/audit-trailer.mjs`
    states the invariant: while the film plays there must be a reachable pause control on both a
    mouse and a touch profile, and a control that has faded out must leave the pointer path.
19. Hiding a control is two acts, not one. The staging fades the big centre button and the title
    bar out; `opacity: 0` alone leaves an invisible 80×80 target sitting in the middle of the film
    that eats the tap meant for the video, and `visibility` must therefore switch too — delayed by
    the fade duration so the transition is still seen. Symmetrically, the row that stays must not
    be part of the fade: at 1440 the trailer's chrome was 82px of title bar plus 76px of controls
    inside a 312px card, so fading the controls left a touch user with no way to stop playback and
    no hover to bring them back. Reveal on `:hover` is a desktop courtesy, never the only path.
20. A card's own width decides whether its chrome fits. The trailer is `aspect-video`, which at
    320 makes it 288×162 with 158px of chrome in it: the title ran under the play circle and the
    photograph was a 4px sliver. `min-h-[13.5rem]` (measured, not guessed) is the floor at which the
    button's top edge clears the baseline of the film title on every width. Measure overlap against
    the painted text and the circle, not against the full-width bar that contains them — the bar
    overlaps the button by design and a bounding-box test calls that a defect.
21. Centre with `translate`, scale with `transform`, never both in one property. Tailwind v4 writes
    `-translate-x-1/2 -translate-y-1/2` into the `translate` property, while `transform` stays
    `none`. A press rule that repeated `translate(-50%, -50%)` inside `transform` therefore applied
    the offset twice: the trailer's centre disc shrank to 90% *and* jumped 40px left and 40px up
    under the pointer, on every press. Nothing overflowed and nothing threw, so no layout audit
    could see it — the box stayed inside the card. The working shape is `.ent-bigplay:active {
    transform: scale(0.9) }`. `scripts/audit-trailer.mjs` presses the button for real (mouse down,
    hold, measure against the card centre, release) and asserts the centre does not move while the
    size does.
22. On a surface that is dark in both themes, an accent is a solid fill with fixed ink — never a
    translucent wash with theme-following text. The achievement toast sits on `ent-ink`
    (`neutral-950` + `white`, the "physical object" class), and `--color-chart-8` is yellow-400 in
    both themes. Its gold was `color-mix(in srgb, var(--color-chart-8) 24%, transparent)` under
    `text-text-primary`, and both halves were wrong at once: 24% of yellow over black composites to
    `rgb(69 56 8)` — still hue 47°, but at 15% lightness, so the tile and the `+50G` badge read as
    mud rather than gold; and `text-text-primary` flips with the theme, so in light mode it painted
    `rgb(10 10 10)` onto that olive at **1.71:1**. Not muddy — invisible. The rule is a pair:
    `bg-chart-8` (opaque) with `text-accent-950`, the same pair `edu-levelup`, `edu-stub` and the
    `Spring '27` badge already use, which measures **9.31:1** and keeps the yellow yellow in both
    themes. A `color-mix` wash over a theme-aware surface (`bg-background-*`) is still the right tool
    for a subtle tint; it is the permanently dark surface that forbids it, because there is nothing
    for the wash to lighten. The same construction on the cassette label
    (`ent-sound.tsx`, 28% over `ent-ink`, 1.93:1) was found by the same sweep.
    `scripts/audit-contrast-wash.mjs` composites every translucent token wash through its real
    ancestors and its real ink on all 18 routes in both themes (≥ 4.5:1), asserts a gold accent is
    solid, hue 35–65° with saturation above 55% — a contrast check alone would have accepted
    `rgb(69 56 8)` with white ink — and checks that the "dark" pass really rendered dark (this
    project themes via `.dark` on `<html>` from `localStorage`, not `prefers-color-scheme`, so an
    unasserted dark pass is a second light pass that passes while proving nothing).
23. A step rail and its labels must share one coordinate system, and a step marker lands on
    a word — not near it. The transfer tracker had three separate reasons to be off, and
    each looked fine alone: the rail was inset by `mx-2` (a fixed 8px) while the label row
    was not inset at all; the knob walked 0 / 33.3 / 66.7 / 100% of the rail while four
    equal columns put their centres at 12.5 / 37.5 / 62.5 / 87.5%; and the first and last
    labels were `text-start` / `text-end`, so their glyphs hugged the edge rather than the
    centre they were meant to mark. Measured on the old markup, «In transit» was 14.3px off
    its knob at 1440 and 7.6px at 320, and the drift changed with every step, which is why
    it read as "something is wrong" but never as a specific fault. The working geometry is
    to inset the rail by half a column on each side (`mx-[12.5%]`), which puts the rail's
    ends exactly under the outer labels' centres and every step exactly on its word; then
    centre *all* labels, including the outer ones, or the rail and the words disagree again.
    Two further details: use `insetInlineStart` and the RTL-mirrored `translate-x-1/2`
    (not `left` + `-translate-x-1/2`) so the walk follows reading direction, and step the
    label size down to `caption-2` when four cells cannot hold the words — at 320 the cells
    are 61px and «Converted» sets 61.4px in caption-1, leaving 5px between neighbouring
    words. `scripts/audit-track-labels.mjs` walks the card through every step at
    320 / 390 / 768 / 1440, finds the rail and the knob from geometry rather than class
    names, and asserts knob centre = painted glyph centre within 1.5px, plus that the rail
    spans the outer label centres.
24. A card stacked on another must leave the chip of the card beneath it uncovered. The wallet
    pocket spaced cards 38px apart, but the chip ends 43px down (16px padding + 27px chip), so
    each card covered the chip of the one above by 5.2px at rest. Hover lifts a card 22px
    (`.fin-pocket > *:hover`), which pushes it 17.2px further into the chip above. The first
    fix (48px) cleared the rest state and failed on hover, which I had not measured. The step
    is now 72px (`top: 30 + i * 72`) with the pocket at `h-96`: 43px chip bottom + 22px lift +
    7px clearance, and the first card starts at 30px so its lift stays inside the pocket's
    `overflow-hidden`. Card-internal text (`z-10` layers) also bled over the next card until
    `Plastic` became `isolate`, a stacking context of its own. `scripts/audit-wallet-chips.mjs`
    checks the rest state and the hover state
    of every card, finds chips by geometry (`.fin-chip` in `.fin-plastic` in `.fin-pocket`),
    and asserts no card painted over a chip, at 320 / 390 / 768 / 1440 in both themes (32/32).
    Revert proof: 38px gives the rest-state overlap of 5.2px; 48px passes rest but gives
    16/32 with a 17.2px hover overlap. Rule for stacks: audit every state that moves an
    element (rest, hover, focus), not only the one on screen when the bug was seen.
25. A fixed-size element in a flex row must not be allowed to shrink. The mortgage ring is a
    96px square, but its row (`flex items-center gap-4`) gave it `flex-shrink: 1`, so the box
    came out 89px wide at 320, 96px at 390 and 768, and 67px at 1440. The SVG is absolutely
    positioned to fill that box, so the arc was stretched into an oval and read as off-centre
    next to the "38%" label. The fix sits in `Ring` (`shrink-0` on its root), so every caller is
    covered. `scripts/audit-ring.mjs` asserts the ring box is 96×96 and the label centre equals
    the ring centre at 320 / 390 / 768 / 1440 in both themes (32/32). Revert proof: without
    `shrink-0` the audit gives 28/32.
26. A token that carries an animation's final value must release it. `fx-rise` ran with
    `animation-fill-mode: both`, so after the reveal finished it kept asserting
    `transform: none` — and animated values outrank normal declarations, so every `:hover`
    transform and its transition on `.fx-card` was dead for the life of the card. Measured with
    `getAnimations()`: the finished animation was still attached with `fill: both` while the
    computed transform never reached `-3px`. The fix is one keyword in [`fx.css`](styles/fx.css:52),
    `both` → `backwards`. Rule: an entrance animation owns its property only while it runs;
    `forward`/`both` on a property that later reacts to interaction is a silent bug.
27. A progress fill is judged against the surface it is painted on, not against the palette.
    The Greenest bar used `bg-background-tertiary-default` as its track, which is correct on a
    default card and invisible on `bg-status-lime-background`. The first mode now pairs
    `bg-background-primary-default` (track) with `bg-status-lime-text` (fill). Rule: when a
    component has alternate surfaces, the track token is part of that mode, not a constant.
28. One vertical axis per row, and one writer per property. The agenda's now-line had a label,
    a dot and a rule each carrying their own offset, and the dot had both `-translate-y-1/2`
    and a `transform: scale()` keyframe — two owners of one property, so the nudge was
    overwritten every frame. The container now owns the offset
    (`h-4 -translate-y-1/2 items-center`); the dot only breathes. Verified: label, dot and rule
    centres equal at 450.27px at 390.
29. A skeleton is only a skeleton where something says so. Three grey bars in "New posts" were
    read as a chart or as dividers, because the card held nothing else and each bar was `w-4/5`,
    leaving a 20% gap on the end side that looked like broken spacing. The placeholder is now
    `h-1.5 w-full` with `aria-hidden`, in a card with `p-3` / `p-2.5` rows / `size-8` avatars and
    no `min-h-72`. Rule: a placeholder needs context — a label, a shimmer, or the company of real
    content. Calm grey is not self-explanatory.
30. Percentages inside a fan belong to the card, not to the fan's own box. In the duplicate-photo
    card the wrapper was `w-[46%]` and each frame `58%` of that wrapper, so the frames came out
    near-square and the group's optical centre sat off the card's axis. The wrapper is now
    `w-full` and each frame `40%` at `calc(30% + (i − 1.5) × 12%)`. Measured: group centre equals
    card centre (195.0/195.0 at 390, 850.0/850.0 at 1440), side insets symmetric to 0.1px, frames
    portrait at roughly 1.5:1. Rule: when a group overflows its box, size it against the box
    that is actually visible.

## Deviations from the article, and why

- **Shadow tokens.** The article hard-codes two shadows. I map them to `shadow-card` and
  `shadow-lg` so dark mode gets free values, since BoardUI ships separate dark shadows.
- **Violet border `#e4dcff`** is replaced by `border-border-button-default`. The article itself
  notes that border has 1.3:1 on white and therefore cannot be the only cue; the title link and
  focus ring carry affordance instead. Keeping the token preserves dark mode.
- **Number colour for KPI** uses `text-text-primary` plus a Chip for direction, not coloured
  text, because the article requires the sign and arrow to carry direction independently.
- **AI-generated illustrations.** The landing and the demo cards get hand-written SVG scenes in
  the article's line-art style instead of copied webp assets, which keeps the repo licence-clean.

---

# Shopping families — BoardUI shopping layer

The 32 cards added in the second run follow the same eight-zone anatomy, but they are
organised by *argument* rather than by preset. Each family is a claim about what makes
someone decide, and the four cards inside it are four strategies for that claim. The layer
is `styles/shopping.css` (prefix `shopx-`) so it cannot collide with the first series
(`shop-`) even though both are on the same route.

## The families

| Family | Argument | The four strategies |
| --- | --- | --- |
| Poster | the photograph carries it | studio tile, tinted caption band, tall split, framed plate with a catalogue number |
| Spec | the numbers carry it | ledger, scorecard bars, badge row, on-demand disclosure |
| Editorial | the sentence carries it | cover story, two columns, pull quote, index line |
| Price | the figure carries it | strike-through, volume ladder, savings ring, price timeline |
| Shelf | the density carries it | 150px rail tile, pager above a wide card, stack of recently viewed, one-line strip |
| Proof | other people carry it | buyer-photo wall, rating histogram, named verified review, live signals |
| Action | the control carries it | in-card stepper, variant picker, subscription cadence, bundle with combined price |
| Edge | the absence carries it | skeleton, empty filter, sold-out that still sells, draft with no photo |

Every family answers the same interview question differently, which is why they sit together:
*what does this card's layout assume about how the shopper decides?* Two cards in one family
that needed the same layout were treated as a duplicate and replaced.

## The media-well contract

This is the rule that makes dark mode work, and it is a rule about **assets**, not classes:

> A media well paints `background: var(--color-background-secondary-default)`. The product
> image is an alpha cut-out. Nothing opaque is placed between the token and the viewport, so
> the well follows the theme without a single `dark:` rule.

The first series already held to this. The second run broke it by shipping opaque renders on
a white field and forcing the well white as a special case — which is why 32 cards glared in
dark mode. The `[data-art="generated"]` exception that sanctioned the white well has been
removed from the new layer; the CSS no longer has a white well to fall back to.

## Art generation

- Model: `seedream-v5-5` through Venice. `transparent_background: true` is the only accepted
  spelling for transparency; `background` and `transparent` both return `400`.
- Output is WebP with alpha, converted to PNG via `sharp` for the trim step.
- Trim: `sharp().trim({ threshold: 1 })` to the alpha bounding box, then fit into 1024² with a
  uniform 24px margin. The trim is what gives 32 independently generated objects one optical
  size — without it each generation centres itself differently.
- The file's own margin is 2.3% of the frame. A full-size tile pads it to 8% (`--shopx-art-pad`);
  a 40–56px thumbnail pads it to zero (`--shopx-art--thumb`), because 8% of 56px is most of the
  thumbnail and the baked-in 2.3% already frames it.

## Deviations, and why

- **Accent as a wash, not a fill.** Selected rows and radio options use
  `color-mix(in srgb, var(--color-accent-500) 9%, transparent)` rather than
  `background: var(--color-accent-50)`. `accent-50` is a static step that does not respond to
  `.dark`, so a selected row stayed near-white with near-white text on it. A `color-mix` over
  the surface underneath inherits whatever theme is active.
- **`--shopx-accent-ink` for accent text.** `accent-600` reads on a light card and disappears on
  a dark one, so the layer keeps a local pair: `600` in light, `400` in dark, used by pressed
  icon buttons and pressed size chips.
- **No fabricated swatches.** A card renders the colour row only when the product actually has
  colours. An earlier version drew a single "Standard" dot from `--color-chart-1` for products
  with one finish, which read as a colour the shopper could not change — an affordance that
  lies is worse than a missing one.
- **Hover elevation copied, not retuned.** `.shopx` uses the first series' exact pair —
  `--shadow-card` at rest, `--shadow-lg` with `translateY(-3px)` on hover, 280ms — and is gated
  on `[data-interactive="true"]` so the two inert Edge panels stay still. Two elevations on one
  page is a craft failure no single rule reveals.
- **`shopx-above` goes on the hit target, not the control.** A row that opts out of the stretched
  link carries the class itself; putting it on a `pointer-events: none` input raises an element
  that cannot receive a press, and the overlay keeps swallowing the click. Verified by
  `elementFromPoint`, not by reading the CSS.
- **Chart tokens for product swatches, kept.** Colour options use `--color-chart-1…5`, which is
  what the first series does. It is not truthful to the product ("Cream" reads as sand), but it
  is on-token and theme-aware, and changing it in one series and not the other would make the
  two halves disagree. Logged as an open debt rather than silently half-fixed.
