/**
 * The card guide, as data. Every chapter maps to one block of the source
 * article ("Card UI design with eight-zone anatomy and CSS grids that scale",
 * setproduct.com, 25 Nov 2026). Numbers stay exactly as in the article, so the
 * page can be checked against the source line by line.
 *
 * Inline markup in strings: `code` and **strong**. Nothing else is parsed.
 */

export type StageScene =
  | "intro"
  | "compare"
  | "anatomy"
  | "presets"
  | "soup"
  | "breakpoints"
  | "sizes"
  | "horizontal"
  | "shelf"
  | "types"
  | "examples"
  | "actions"
  | "link"
  | "states"
  | "loading"
  | "titles"
  | "media"
  | "a11y"
  | "mobile"
  | "density"
  | "tokens"
  | "figma"
  | "surfaces"
  | "snippet"
  | "anti"
  | "ship";

export type Callout = {
  kind: "rule" | "tip" | "deviation";
  /** For `deviation`: what the article says, what the lab does, and why. */
  text?: string;
  article?: string;
  lab?: string;
  because?: string;
};

export type RuleTable = { head: string[]; rows: string[][] };

export type Chapter = {
  id: string;
  part: string;
  /** Short label for the rail. */
  nav: string;
  title: string;
  /** One sentence the reader should leave with. Rendered large. */
  thesis: string;
  body: string[];
  bullets?: string[];
  table?: RuleTable;
  code?: { lang: "css" | "html"; source: string };
  callouts?: Callout[];
  scene: StageScene;
  /** Interactive block under the text, if the chapter has one. */
  tryIt?:
    | "soup"
    | "columns"
    | "horizontal"
    | "actions"
    | "link"
    | "states"
    | "loading"
    | "titles"
    | "media"
    | "density"
    | "tokens"
    | "surfaces";
};

export const PARTS = [
  { id: "foundations", label: "I. What a card is" },
  { id: "layout", label: "II. Layouts that scale" },
  { id: "types", label: "III. Card types" },
  { id: "behaviour", label: "IV. Behaviour" },
  { id: "content", label: "V. Content and access" },
  { id: "system", label: "VI. The system" },
  { id: "ship", label: "VII. Ship it" },
] as const;

export type PartId = (typeof PARTS)[number]["id"];

export const TWO_MINUTES = [
  { value: "280px", label: "minimum card width with media", target: "s-columns" },
  { value: "1 + 2", label: "one primary action, two secondary at most", target: "s-actions" },
  { value: "2 lines", label: "title limit in a grid, set with line-clamp", target: "s-titles" },
  { value: "24 / 44", label: "px touch target: WCAG minimum / phone", target: "s-a11y" },
  { value: "12+", label: "objects compared by one field: use a table", target: "s-soup" },
] as const;

export const CHAPTERS: (Chapter & { part: PartId })[] = [
  /* ---------------------------------------------------------------- I */
  {
    id: "s-what",
    part: "foundations",
    nav: "Card or table row",
    title: "A card or a table row: which one to use",
    thesis: "Use a card when people read each object on its own. Use a table when they compare objects.",
    body: [
      "A card groups everything about one object: an image, a title, a few facts and an action. People scan it and open it as one unit.",
      "The card gives the image room and makes the project feel like a single item. The table row drops the decoration and lines values up in columns, so the eye runs down the budget column and finds the largest number in a second. The list item sits in between. It is dense enough to fit 20 items on a laptop screen.",
      "A card has three things a row does not have: media at a real size (usually **160px** tall or more), a visible edge that makes it an object, and the ability to stand alone without a header row to explain it. Remove the edge and you get a list item with a big picture.",
    ],
    table: {
      head: ["Task", "Best container", "Why"],
      rows: [
        ["Browse and pick one", "Card", "The image and the title drive the choice"],
        ["Compare by values", "Table row", "Values line up in one column"],
        ["Scan and act fast", "List item", "Highest density, one line per object"],
        ["Watch one number", "Stat card", "One metric in large type"],
      ],
    },
    callouts: [{ kind: "rule", text: "The task picks the container. The content matters less than most teams expect." }],
    scene: "compare",
  },
  {
    id: "s-anatomy",
    part: "foundations",
    nav: "Eight zones",
    title: "Card anatomy in eight zones",
    thesis: "Eight zones are possible. Most cards use four or five, read from top to bottom.",
    body: [
      "Order matters more than count. People scan a card the way they scan a page: picture first, then the title, then the facts that confirm the choice.",
    ],
    bullets: [
      "**❶ Media.** Photo, illustration, chart or map. Top or left edge, never between lines of text. Set the height with an aspect ratio so the card does not jump on load.",
      "**❷ Meta.** Category, date, author or tags in small type, 12–14px.",
      "**❸ Title.** The only required text. 16–20px semibold, two lines at most in a grid. It is also the link target.",
      "**❹ Body.** One or two lines at 14–16px. Cut this zone first when space runs out.",
      "**❺ Status.** One badge per card, in the media corner or next to the title.",
      "**❻ Key value.** The number the card exists for: a price or a due date. Strongest weight after the title.",
      "**❼ Actions.** Buttons or icon buttons. One primary at most.",
      "**❽ Footer.** Pinned to the bottom edge. In a grid it keeps rows aligned, because it sits at the same height on every card.",
    ],
    scene: "anatomy",
  },
  {
    id: "s-zones",
    part: "foundations",
    nav: "Required zones",
    title: "Which zones every card needs",
    thesis: "A title and one action are enough. Every other zone has to earn its place.",
    body: [
      "A card with only a title and a link still works, as long as it has an edge. A card with all eight zones is a page in a box, and it usually means the detail view is missing.",
      "Start from the full eight-zone version and cut it into three presets. A **media card** keeps media, title and action. A **content card** keeps meta, title, body and footer. A **data card** keeps title, key value and status.",
    ],
    callouts: [
      { kind: "rule", text: "Put the title before the body. A description above the title makes people read text with no context yet." },
      { kind: "rule", text: "Place actions at the bottom or in the top-right corner, in the same spot on every card of a set. People learn the position once." },
    ],
    scene: "presets",
  },
  {
    id: "s-soup",
    part: "foundations",
    nav: "Card soup",
    title: "When cards hurt the interface",
    thesis: "Cards get in the way when people compare. If two of four signs apply, a table works better.",
    body: [
      "When a user looks for the cheapest item or the latest date across a set, every card sends the eye to a new spot. Design reviews call this **card soup**: identical boxes, an image that says nothing, and three numbers per card that the reader has to hold in memory.",
      "Keep cards for browsing, add a table view for comparing, and let people switch. Notion and GitHub Projects both ship this toggle. It costs one icon button in the toolbar.",
    ],
    scene: "soup",
    tryIt: "soup",
  },

  /* --------------------------------------------------------------- II */
  {
    id: "s-columns",
    part: "layout",
    nav: "Column math",
    title: "How the column count works in a card grid",
    thesis: "The card sets its own minimum width. The container decides how many columns fit.",
    body: [
      "For a card with an image, a two-line title, meta and a button, the limits are about **280px** and **400px**. The minimum comes from the title. At 18px semibold with 16px padding, 280px fits about 26 characters per line, so a 45-character name takes two lines. At 240px it takes three. The clamp cuts it, and the button label wraps.",
      "The maximum comes from the image. Past 400px, a full-width 4:3 image grows taller than 300px and the grid stops looking like a grid. Text-only cards have no image to protect, so their minimum drops to about **240px**.",
    ],
    code: {
      lang: "css",
      source: `.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  gap: var(--card-gap, 24px);
}
.card { display: flex; flex-direction: column; height: 100%; }
.card__footer { margin-top: auto; }`,
    },
    bullets: [
      "`min(280px, 100%)` prevents overflow in a container narrower than 280px.",
      "`auto-fill`, not `auto-fit`: with two cards in 1200px, auto-fit stretches each one to about 600px.",
      "A flex column with `margin-top: auto` on the footer lines the buttons up across the row.",
    ],
    table: {
      head: ["Viewport", "Container", "Columns", "Card width"],
      rows: [
        ["390px", "358px", "1", "358px"],
        ["768px", "704px", "2", "340px"],
        ["1024px", "960px", "3", "304px"],
        ["1440px", "1200px", "4", "282px"],
      ],
    },
    callouts: [
      { kind: "tip", text: "One weak spot: just under **584px** of container, a single card spans the full width, so a 580px column shows a **435px** tall image. Switch media to 16:9 below 600px, or use a list there." },
    ],
    scene: "breakpoints",
    tryIt: "columns",
  },
  {
    id: "s-sizes",
    part: "layout",
    nav: "Three sizes",
    title: "Three card sizes and when to use each",
    thesis: "Compact, standard and feature differ in padding and media. The content stays the same.",
    body: [
      "A feature card is a standard card that spans two columns. `grid-column: span 2` in a one-column grid creates an implicit column and pushes the page into horizontal scroll. Guard it with a **container query** at **584px**: two 280px columns plus a 24px gap. Put the class on the grid item, the `li`.",
    ],
    table: {
      head: ["Size", "Width", "Padding", "Media", "Use for"],
      rows: [
        ["Compact", "200–280px", "12px", "1:1 or none", "Dense catalogs, sidebars, search"],
        ["Standard", "280–400px", "16px", "4:3", "Default grids"],
        ["Feature", "2 columns", "24px", "16:9", "One highlighted item per row"],
      ],
    },
    code: {
      lang: "css",
      source: `.card-grid-wrap { container-type: inline-size; }

@container (min-width: 584px) {
  .card--feature { grid-column: span 2; --card-pad: 24px; }
}`,
    },
    callouts: [{ kind: "rule", text: "Keep at most one feature card per row. Two side by side form a plain two-column grid, and the emphasis disappears." }],
    scene: "sizes",
  },
  {
    id: "s-horizontal",
    part: "layout",
    nav: "Horizontal cards",
    title: "Horizontal cards with media",
    thesis: "This card breaks most often. It has to respond to its container, not to the screen.",
    body: [
      "A 200px image column and a text column share one card. At 760px the text gets about 510px and reads well. In a 320px sidebar it gets about **70px**, and the title wraps one word per line.",
      "A media query cannot fix this, because the viewport is the same in both places. The switch point is about **480px** of card width: 480 − 32 padding − 200 image − 16 gap = **232px** for text, close to the 248px text column of a 280px vertical card.",
    ],
    code: {
      lang: "css",
      source: `.card-slot { container-type: inline-size; }
.card--horizontal { display: grid; grid-template-columns: 1fr; gap: 16px; }

@container (min-width: 480px) {
  .card--horizontal { grid-template-columns: 200px 1fr; }
}`,
    },
    callouts: [{ kind: "tip", text: "Put `container-type` on a wrapper. An element cannot query its own size." }],
    scene: "horizontal",
    tryIt: "horizontal",
  },
  {
    id: "s-shelf",
    part: "layout",
    nav: "Shelf",
    title: "Cards in a horizontal scroller",
    thesis: "A shelf suits a secondary set of 4–12 cards. It must show that it scrolls.",
    body: [
      "The main catalog belongs in a grid. Cards past the first screen of a scroller stay hidden until someone scrolls sideways. Let the next card peek out by **15–20%** of its width, and snap each card to the edge so the motion ends cleanly.",
      "On a phone, `82%` leaves the next card visible. From 768px the cards switch to the grid's 280px, so both layouts share one component. Arrows, autoplay and dots turn a scroller into a carousel, which is a different pattern.",
    ],
    code: {
      lang: "css",
      source: `.card-scroller {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 82%;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 16px;
}
.card-scroller > * { scroll-snap-align: start; }
@media (min-width: 768px) {
  .card-scroller { grid-auto-columns: 280px; }
}`,
    },
    scene: "shelf",
  },

  /* -------------------------------------------------------------- III */
  {
    id: "s-types",
    part: "types",
    nav: "Stat, product, task",
    title: "Card types you will ship",
    thesis: "The type decides which zone gets the weight. The eight zones stay; what changes is where the eye lands first.",
    body: [
      "**Stat / KPI.** One card, one number. Every delta comes with its period: \"+12%\" over a day and \"+12%\" over a year tell different stories. Value 32–40px, label 14px, delta 14px semibold with a sign, because the ± sign shows direction for people who cannot tell red from green. `tabular-nums` stops a row from jittering on live updates. A 32–40px sparkline needs no axes.",
      "**Product.** Four required parts: image, name, price, one action. Show the new price first, with the old one struck through, smaller and gray. Variant pickers and size charts belong on the product page.",
      "**Task and event.** The weight sits in the metadata. A task needs a title, status, due date and assignee. The drag handle appears on hover or focus. Keep tasks 240–280px wide so a board fits four or five columns. An event swaps the avatar for a **48px** date block. A board with 30 tasks per column needs compact cards: 12px padding, no media.",
    ],
    callouts: [
      { kind: "rule", text: "Hover is a bonus. Price, stock and the action must show without it, because most catalog traffic comes from phones." },
      { kind: "rule", text: "Put wishlist and compare in a **40px** icon button in the image corner, with an `aria-label`." },
      { kind: "rule", text: "Keep out-of-stock items in the grid with a badge and a muted image. Removing them breaks the layout people remember." },
    ],
    scene: "types",
  },
  {
    id: "s-examples",
    part: "types",
    nav: "Real products",
    title: "Card UI examples from real products",
    thesis: "Across six products, one zone leads and the rest stay quiet.",
    body: [],
    bullets: [
      "**❶ Airbnb, photo.** When the image sells, let the whole card open the page and keep one icon button on top.",
      "**❷ Stripe KPI, number.** The chart supports the number and never replaces it.",
      "**❸ Linear, title.** Give each metadata item a fixed position, and people stop reading the labels.",
      "**❹ GitHub Projects, the view.** Cards move work between columns. The table view of the same data compares it.",
      "**❺ App Store Today, artwork.** A feature card can break the grid when it is the only one on screen and opens into more.",
      "**❻ Spotify shelf, cover.** One ratio and a fixed width keep the row calm. The cut-off card shows there is more.",
    ],
    callouts: [{ kind: "rule", text: "If you cannot name the leading zone of your card in one word, the card holds too much." }],
    scene: "examples",
  },

  /* --------------------------------------------------------------- IV */
  {
    id: "s-actions",
    part: "behaviour",
    nav: "How many actions",
    title: "How many actions a card can hold",
    thesis: "One primary, up to two secondary, the rest in a menu. Five buttons make a toolbar with a picture.",
    body: [
      "Width sets the limit. A 280px card with 16px padding has **248px** for buttons. A medium button with a two-word label takes about **110px**, so two fit and a third wraps. The card gets taller, and the row stops lining up.",
      "The primary action is filled. Secondary actions are outlined or text. The menu sits behind a 40px icon button with an `aria-label` such as \"More actions\". When the whole card is a link, the card itself is the primary action, and one or two visible buttons are enough.",
    ],
    table: {
      head: ["Actions", "Layout", "Example"],
      rows: [
        ["1", "Full-width button or whole-card link", "Product card, article card"],
        ["2–3", "Primary plus text or icon buttons", "File card with share and download"],
        ["4+", "One visible action, the rest in a menu", "Project: rename, move, archive, delete"],
      ],
    },
    callouts: [{ kind: "rule", text: "Keep destructive actions away from the primary button. Put them last, in the menu, behind a confirmation step." }],
    scene: "actions",
    tryIt: "actions",
  },
  {
    id: "s-link",
    part: "behaviour",
    nav: "Whole-card link",
    title: "Making the whole card clickable",
    thesis: "Make the title a real link, then stretch its click area over the card with a pseudo-element.",
    body: [
      "Wrapping the card in `<a>` causes three problems. A screen reader reads the whole card as one link name. Buttons inside a link are invalid HTML. People cannot select text to copy it.",
      "The stretched link fixes the first two. The trade-off is selection: raise the text people copy (a price, an address, an order code) above the layer with `position: relative; z-index: 1`.",
      "Focus order follows the DOM: title link, then the inner button. **Two tab stops per card is the limit.** In a grid of 24 cards with three stops each, a keyboard user presses Tab **72** times, so add a skip link above the grid.",
    ],
    code: {
      lang: "css",
      source: `.card { position: relative; }
.card__link::after { content: ""; position: absolute; inset: 0; border-radius: inherit; }
.card__action, .card__copyable { position: relative; z-index: 1; }

@supports selector(:has(*)) {
  .card:has(.card__link:focus-visible) { outline: 2px solid var(--card-accent); outline-offset: 2px; }
  .card__link:focus-visible { outline: none; }
}`,
    },
    callouts: [{ kind: "tip", text: "Both focus rules sit inside `@supports`. A browser without `:has()` skips the block and keeps the link's default ring, instead of losing the ring altogether." }],
    scene: "link",
    tryIt: "link",
  },
  {
    id: "s-states",
    part: "behaviour",
    nav: "Eight states",
    title: "Eight card states and the CSS behind them",
    thesis: "Each state gets its own signal, and none of them may move the cards around it.",
    body: [],
    bullets: [
      "**❶ Default.** Surface, 1px border, no shadow or a faint one.",
      "**❷ Hover.** Lift 2–4px with `transform`, and let the shadow grow. A margin would push the neighbours.",
      "**❸ Focus.** A 2px ring with offset, drawn with `outline`. Its contrast is stronger than hover.",
      "**❹ Selected.** Accent border plus a check icon. Color alone fails color-blind users. Read a real checkbox through `:has(:checked)`.",
      "**❺ Dragging.** Raised shadow, a slight tilt and an empty slot where the card returns.",
      "**❻ Loading.** A skeleton in the card's own shape.",
      "**❼ Error.** Red border and a message that names what failed: \"Price didn't load\", not \"Something went wrong\".",
      "**❽ Disabled.** `aria-disabled` on the link, no `href` (or `tabindex=\"-1\"`), and one line that says why.",
    ],
    callouts: [
      {
        kind: "deviation",
        article: "Disabled cards get opacity around 40%.",
        lab: "Only the media and the title fade. The reason line keeps full contrast.",
        because: "At 40% the one line that explains the state drops below 4.5:1, and the reader loses the why.",
      },
      { kind: "tip", text: "Under `prefers-reduced-motion`, keep the shadow and remove the movement." },
    ],
    scene: "states",
    tryIt: "states",
  },
  {
    id: "s-loading",
    part: "behaviour",
    nav: "Loading and empty",
    title: "Loading and empty cards",
    thesis: "A skeleton matches the loaded card zone for zone, so nothing jumps when the data arrives.",
    body: [
      "A spinner in an empty box gives no hint of the layout, and the content shifts on load. Google counts that shift as Cumulative Layout Shift. Render as many skeletons as fit the first screen. Keep the shimmer slow, about **1.5s** per pass, and turn it off under reduced motion. The title bar is `1lh` tall: one line of the current font, with no magic number.",
      "Give every skeleton `aria-hidden=\"true\"`, and put `aria-busy=\"true\"` on the list while it loads.",
      "An empty card gets a line icon, one sentence of up to **60 characters**, and one button that adds the content.",
    ],
    callouts: [{ kind: "rule", text: "A KPI card with zero results shows **0** and the period. Zero is a real value. An illustration would hide it." }],
    scene: "loading",
    tryIt: "loading",
  },

  /* ---------------------------------------------------------------- V */
  {
    id: "s-titles",
    part: "content",
    nav: "Titles and truncation",
    title: "Titles and truncation",
    thesis: "Two lines in a grid hold about 50 characters at 282px. Show the full text one step away.",
    body: [
      "Cut longer titles with an ellipsis through `line-clamp`. Put the full text on the detail page, and in the `title` attribute when the hidden part matters to mouse users. Screen readers still read the whole title: `line-clamp` changes only what is drawn.",
      "Reserve two lines even for short titles, so the body keeps the same baseline as its neighbours. Clamp body text at three lines.",
    ],
    code: {
      lang: "css",
      source: `.card__title {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
  min-height: 2lh;
}`,
    },
    scene: "titles",
    tryIt: "titles",
  },
  {
    id: "s-media",
    part: "content",
    nav: "Media ratios",
    title: "Media aspect ratios",
    thesis: "Use one aspect ratio per grid. Mixed ratios start titles at different heights.",
    body: [
      "`aspect-ratio` reserves the box before the image loads. `object-fit: cover` crops odd uploads instead of stretching them. Product shots on white use `contain` with a light fill, because cropping cuts off the edges of the product.",
    ],
    bullets: [
      "**1:1** for products and app icons. Center the object in the frame.",
      "**4:3** for places and people, close to a phone camera's native frame.",
      "**16:9** for video thumbnails and article covers.",
    ],
    scene: "media",
    tryIt: "media",
  },
  {
    id: "s-a11y",
    part: "content",
    nav: "Accessibility",
    title: "Card accessibility",
    thesis: "Use one heading per card, a real list around the set, and targets a thumb can hit.",
    body: [
      "A standalone card is an `<article>` with a heading, usually an h3 under the section's h2. A set is a `<ul role=\"list\">`. Safari drops list semantics from a `ul` with `list-style: none`, and VoiceOver then stops announcing \"list, 12 items\".",
      "WCAG 2.2 **2.5.8** sets **24×24** CSS px as the minimum. Icon buttons should reach **44×44** on touch. The icon can stay 20px while padding fills the rest. SC **1.4.11** asks for **3:1** border contrast only when the border is the only cue for where a clickable card ends.",
    ],
    callouts: [
      { kind: "tip", text: "Before release, Tab through one row and check every focus ring. Then listen to one card: VoiceOver should read the title, the price and each button once. If the alt text repeats the title, empty the alt." },
    ],
    scene: "a11y",
  },
  {
    id: "s-mobile",
    part: "content",
    nav: "On a phone",
    title: "Cards on mobile",
    thesis: "One column below 584px. Use a horizontal card for anything people scan.",
    body: [
      "On a 390px screen with 16px padding, the track is 358px. Ten tall cards at 360px each add up to **3,600px** of scrolling. For lists people scan (results, orders, messages), switch to the horizontal card with an **88px** thumbnail. Each item takes about **112px**, so five or six fit on screen instead of two.",
      "Move actions to where thumbs reach: 44×44 targets, 8px apart. Swipe actions also need a visible menu button, because a swipe gives no visible cue. Touch has no hover, so show by default anything that hover would reveal.",
    ],
    scene: "mobile",
  },

  /* --------------------------------------------------------------- VI */
  {
    id: "s-density",
    part: "system",
    nav: "Density",
    title: "Density and spacing",
    thesis: "The gap between cards must be larger than the largest space inside a card.",
    body: [
      "If the gap and the image-to-title space are both 16px, the eye pairs a title with the card next to it. Borderless cards need even more room. Take every value from one scale: **4, 8, 12, 16, 24**. Pick density once per screen. Put padding and gap in two variables on the grid, and switching costs nothing.",
    ],
    table: {
      head: ["Level", "Padding", "Gap", "Between groups", "Use for"],
      rows: [
        ["Comfortable", "16px", "24px", "12–16px", "Catalogs, galleries, marketing"],
        ["Compact", "12px", "16px", "8–12px", "Dashboards, admin, kanban"],
      ],
    },
    scene: "density",
    tryIt: "density",
  },
  {
    id: "s-tokens",
    part: "system",
    nav: "Design tokens",
    title: "Card design tokens",
    thesis: "Four groups (radius, padding, shadow, border) that every card reads, instead of hard-coded numbers.",
    body: [
      "The nested radius rule: when an inner element sits close to the edge, **outer radius = inner radius + the space between them**. With equal radii the gap thickens at the corner and looks pinched. When media runs flush to the edge, round the card, clip the image and give the image no radius of its own.",
      "Two shadow levels are enough: resting, and raised for hover, dragging and anything that floats. In dark mode only the border and shadow tokens change, because shadows barely show on a dark page.",
    ],
    code: {
      lang: "css",
      source: `.card-scope {
  --card-radius: 24px;
  --card-pad: 16px;
  --card-gap: 24px;
}
.card__media {
  border-radius: max(8px, calc(var(--card-radius) - var(--card-pad)));
}`,
    },
    scene: "tokens",
    tryIt: "tokens",
  },
  {
    id: "s-figma",
    part: "system",
    nav: "Figma component",
    title: "Building a card component in Figma",
    thesis: "Follow the same rules as the CSS, in the same order: layout, then properties, then variants.",
    body: [],
    bullets: [
      "**Layout.** Vertical auto layout, width fill, **min 280 / max 400**, so it behaves like the `minmax()` track. Bind padding, gap and radius to the variables.",
      "**Properties.** Make each optional zone a boolean: show media, show meta, show footer. Toggle the zone instead of detaching the instance. Detached cards stop receiving updates.",
      "**Media and text.** A fixed-ratio frame with the image as a crop fill. A title with a two-line limit and truncation. A fill spacer pins the footer.",
      "**Variants.** A State property with the same eight values as the CSS. `State=Selected` in Dev Mode is `selected` in code.",
    ],
    scene: "figma",
  },
  {
    id: "s-surfaces",
    part: "system",
    nav: "Surface styles",
    title: "Card surface styles beyond flat",
    thesis: "Each style changes only the surface. Each one has a contrast cost to pay back somewhere else.",
    body: [],
    bullets: [
      "**Flat.** A thin border on a solid fill. The default, because it survives any content.",
      "**Glass.** Contrast depends on what scrolls behind. Measure over the busiest part. Below 4.5:1, put a local backing under the text.",
      "**Neumorphic.** The edge reaches about 1.1:1. Use it for decorative tiles only, and add a visible border when the card is clickable.",
      "**Clay.** Use three or four cards on onboarding. Forty of them look like a pile of toys.",
    ],
    scene: "surfaces",
    tryIt: "surfaces",
  },
  {
    id: "s-snippet",
    part: "system",
    nav: "One snippet",
    title: "The complete card in one snippet",
    thesis: "The fragments above in one file: a responsive grid with a feature card, a selectable card and a disabled one.",
    body: [
      "Every value reads the same tokens, so a change at the root reaches every state. The feature class sits on the list item, because the grid places list items. The padding variable still reaches the card by inheritance.",
    ],
    code: {
      lang: "html",
      source: `<div class="card-grid-wrap">
  <ul class="card-grid" role="list">
    <li class="card--feature">
      <article class="card">
        <img class="card__media" src="/img/atlas.webp" alt="" />
        <h3 class="card__title"><a class="card__link" href="/projects/atlas">Atlas redesign</a></h3>
        <p class="card__meta card__copyable">Project code ATL-042</p>
        <div class="card__footer">
          <span class="card__meta">Updated 2 days ago</span>
          <button class="card__action" type="button" aria-label="Add Atlas redesign to favorites">♡</button>
        </div>
      </article>
    </li>
    <li>
      <article class="card">
        <img class="card__media" src="/img/orbit.webp" alt="" />
        <h3 class="card__title"><a class="card__link" href="/projects/orbit">Orbit onboarding flow</a></h3>
        <div class="card__footer">
          <input class="card__select" type="checkbox" aria-label="Select Orbit onboarding flow" />
        </div>
      </article>
    </li>
    <li>
      <article class="card is-disabled">
        <h3 class="card__title"><a class="card__link" role="link" aria-disabled="true">Nova archive</a></h3>
        <p class="card__meta">Archived by the owner. Restore it from settings.</p>
      </article>
    </li>
  </ul>
</div>`,
    },
    scene: "snippet",
  },

  /* -------------------------------------------------------------- VII */
  {
    id: "s-anti",
    part: "ship",
    nav: "Eight anti-patterns",
    title: "Eight card anti-patterns",
    thesis: "Each one passes a design review on a mockup and fails on real data. Watch the card get sick, then heal.",
    body: [],
    scene: "anti",
  },
  {
    id: "s-checklist",
    part: "ship",
    nav: "Ship checklist",
    title: "Ship checklist for cards",
    thesis: "Six checks on one real screen with real data. Plan about 15 minutes per card type.",
    body: [
      "Placeholder text hides most of the problems above. Write the results into the component docs as content limits: maximum title length, the fallback image, the minimum width. The next person who adds a field then knows where the card breaks.",
    ],
    scene: "ship",
  },
  {
    id: "s-faq",
    part: "ship",
    nav: "FAQ",
    title: "Frequently asked questions",
    thesis: "The seven questions every card review ends up asking.",
    body: [],
    scene: "intro",
  },
];

export const ANTI_PATTERNS = [
  { title: "Five buttons on one card", fix: "Keep one primary action. Move the rest into a more menu, and let the card link handle opening. Twelve cards × five buttons = 60 targets on one screen." },
  { title: "A clipped title with no way out", fix: "Clamp at two lines with an ellipsis, and keep the full title on the detail page." },
  { title: "Mixed image ratios", fix: "Set one aspect-ratio per grid and let object-fit crop the uploads." },
  { title: "A card inside a card", fix: "Group with spacing or a thin divider. Nest a surface only for inset media, using the radius rule." },
  { title: "Low-contrast text", fix: "#adadad on white is about 2.2:1. Darken it until it passes 4.5:1, and use size and weight for secondary text." },
  { title: "Tiny targets", fix: "A 16px heart gets missed, and the tap opens the card. Pad icon buttons to 44×44, 8px apart." },
  { title: "No visible focus", fix: "outline: none with nothing in its place. Move the ring to the card with :has(:focus-visible)." },
  { title: "Uneven heights", fix: "Use a flex column at full height, margin-top: auto on the footer, and two lines reserved for the title." },
] as const;

export const CHECKLIST = [
  { id: "longest", title: "Longest content", text: "Load the longest title and price. The title clamps at two lines, and the card keeps the row height." },
  { id: "missing", title: "Missing content", text: "Remove the image and the description. The card keeps its height, and a fallback fills the media slot." },
  { id: "narrow", title: "Narrowest width", text: "Shrink to 280px, then to a 358px phone column. Buttons stay on one line in both." },
  { id: "keyboard", title: "Keyboard", text: "Tab through one row. Every card shows a focus ring and takes two tab stops at most." },
  { id: "reader", title: "Screen reader", text: "VoiceOver reads the title, the key facts and each button label once." },
  { id: "states", title: "States", text: "Hover, selected, loading, error and disabled exist in Figma and code. None of them moves the neighbours." },
] as const;

export const FAQ = [
  { q: "What is a KPI card in a dashboard?", a: "One metric with enough context to judge it: the value, the change against an earlier period, and that period. The number is the largest text, 32–40px. The delta carries a plus or minus sign, so the direction stays clear without color." },
  { q: "What is the minimum width of a card in a grid?", a: "280px for a card with an image, a title and a short description. Below that, a two-line title wraps to three lines and the buttons stack. Text-only cards can go down to 240px. Set it once with repeat(auto-fill, minmax(min(280px, 100%), 1fr))." },
  { q: "Should the whole card be clickable?", a: "Yes, when the card leads to one destination. Use a real link on the title, stretch its hit area with a pseudo-element, and place secondary buttons above that layer. With two equal destinations, keep two separate links." },
  { q: "How many cards should fit in one row?", a: "The width decides. With a 280px minimum and 24px gaps, a 1200px container fits four, 900px fits three, and a phone fits one. Five or more turns browsing into scanning, where a table works better." },
  { q: "How do I make cards the same height in a row?", a: "Grid stretches items to the tallest by default. Make the card a flex column at height 100%, and push the footer down with margin-top: auto. Clamp titles to two lines." },
  { q: "What should a product card include?", a: "An image, the name, the price and one action. A rating and a short attribute line help when people compare. Put wishlist in an icon button with an aria-label. Variant pickers belong on the product page." },
  { q: "How do I build a responsive card in Figma?", a: "Use an auto layout frame set to fill, min width 280, max width 400. Add a fixed-ratio image, a title truncated after two lines, a fill spacer above the footer, and boolean properties for the optional zones." },
] as const;

/** Disney's twelve, each tied to the place in this guide where it works. */
export const DISNEY = [
  { id: "squash", name: "Squash and stretch", gist: "Mass that reacts to force.", where: "Card press at scale .97; the check mark settles from 1.15." },
  { id: "anticipation", name: "Anticipation", gist: "A small move against the main one.", where: "Hover dips 1px before the −3px lift." },
  { id: "staging", name: "Staging", gist: "One idea at a time. Everything else steps back.", where: "Anatomy: the active zone stays, the others drop to 25%." },
  { id: "pose", name: "Pose to pose", gist: "Key poses first, in-betweens follow.", where: "The stage card assembles zone by zone." },
  { id: "follow", name: "Follow-through", gist: "Parts arrive after the whole, not with it.", where: "Grid tiles stagger by 30–60ms, never uniformly." },
  { id: "slow", name: "Slow in, slow out", gist: "Nothing starts or stops at full speed.", where: "Every transition uses a custom ease-out, no ease-in." },
  { id: "arcs", name: "Arcs", gist: "Natural motion travels along curves.", where: "A dragged card falls back into its slot along a curve." },
  { id: "secondary", name: "Secondary action", gist: "A second move that supports the first.", where: "The shadow grows while the card lifts." },
  { id: "timing", name: "Timing", gist: "Duration carries meaning: 150ms is feedback, 600ms is a story.", where: "UI feedback under 250ms; teaching demos under 600ms." },
  { id: "exaggeration", name: "Exaggeration", gist: "Push it far enough to read.", where: "Only in Don't demos: a margin hover that shoves the neighbours." },
  { id: "solid", name: "Solid drawing", gist: "Objects have volume in 3D space.", where: "The stage card flips to show its tokens." },
  { id: "appeal", name: "Appeal", gist: "Something people want to look at.", where: "The skeleton shimmer and the ship certificate." },
] as const;

export const SOUP_SIGNS = [
  "12 or more cards on one screen, and people sort or filter them",
  "The images are generic, or identical for every object",
  "Each card shows three or more numeric fields",
  "Users ask for a spreadsheet export",
] as const;

/** Rail entries: the hero, the chapters, the bonus. */
export const GUIDE_NAV = [
  { id: "s-start", label: "Two minutes", group: "Start here" },
  ...CHAPTERS.map((chapter) => ({
    id: chapter.id,
    label: chapter.nav,
    group: PARTS.find((part) => part.id === chapter.part)?.label ?? "",
  })),
  { id: "s-motion", label: "12 principles of motion", group: "Bonus" },
];

export const GUIDE_IDS = GUIDE_NAV.map((item) => item.id);
