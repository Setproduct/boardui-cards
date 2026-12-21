// Does a card overflow its own box?
//
// A card is `overflow: hidden` with a rounded edge. If a child cannot shrink,
// the card's content is wider (or taller) than the card and the last column,
// row or CTA is painted outside the rounded edge and cut. Nothing throws; the
// visible symptom is a caption flush against the corner, a button that is
// missing, or a line of type sliced horizontally through its glyphs.
//
// TWO AXES, TWO SIGNALS
//
// Horizontal: an `aspect-[…]` turns a `min-h-*` into a minimum *width*
// (`min-h × ratio`), and the floor lands on a narrower grid column. The signal
// is `scrollWidth - clientWidth`; the culprit is the widest child that still
// cannot shrink.
//
// Vertical: an `aspect-*`/`min-h-*`/`max-h-*` fixes the height while the
// intrinsic content needs more. The signal is `scrollHeight - clientHeight`;
// the culprit is the deepest in-flow child whose bottom crosses the card's
// inner bottom. This axis was unaudited for the whole life of the gallery —
// `aspect-[3/4]` on a finance card hid its CTA and its FDIC line, and nothing
// in the build noticed.
//
// `scrollHeight` alone is not enough to name the culprit, because absolutely
// positioned decor also extends the overflow area. So the culprit search walks
// only in-flow descendants, and three deliberate overflows are excluded:
// the odometer digit stacks (`.fin-odo*`), the staged photo caption that waits
// below the fold until hover (`.nw-caption`), and textless `aria-hidden` decor.
import { chromium } from "playwright";

const base = process.argv?.[2] ?? "http://localhost:3000";
const ROUTES = [
  "/cards", "/shopping", "/crm", "/dashboard", "/education", "/entertainment",
  "/finance", "/food", "/health", "/lifestyle", "/maps", "/music", "/news",
  "/photo", "/productivity", "/social", "/travel", "/utilities",
];

const b = await chromium.launch();
const hits = [];

for (const width of [320, 390, 768, 1440]) {
  const ctx = await b.newContext({ viewport: { width, height: 1200 }, deviceScaleFactor: 1 });
  for (const route of ROUTES) {
    const p = await ctx.newPage();
    try {
      await p.goto(`${base}${route}`, { waitUntil: "networkidle", timeout: 90000 });
    } catch { await p.close(); continue; }

    // Reveal animations are IntersectionObserver-driven: a card that has never
    // been on screen is still translated, and its transform would look like an
    // overflow. Walk the page so every card settles before measuring, then wait
    // out the longest entrance: the passport-stamp keyframe is 560ms plus a
    // 180ms-per-item delay, so a 400ms pause reported a 4px "overflow" that was
    // really a stamp mid-flight.
    await p.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await p.waitForTimeout(2200);

    // Measure layout, not animation. Two classes of entry were lying:
    //
    //  · staged elements — the QR scanner's result sheet sits in flow but is
    //    pushed out of view with `transform: translateY(110%)`, and the photo
    //    caption does the same. Their layout box is inside the card; only the
    //    transform is outside. Flattening transforms puts them back where the
    //    layout intended and the "overflow" disappears.
    //  · `scrollHeight` counts absolutely positioned decor, and a decor layer
    //    that scales (`tr-stamp` at 2.2×, `pv-burns`) inflates it past the card
    //    even when nothing in flow crosses. So the decision is taken from the
    //    in-flow layout boxes, and `scrollHeight` is only reported alongside.
    await p.addStyleTag({
      content: ".fx-card, .fx-card * { transform: none !important; animation: none !important; transition: none !important; }",
    });
    await p.waitForTimeout(120);

    const found = await p.evaluate(() => {
      const out = [];
      const cards = document.querySelectorAll(".fx-card, .card, .shopx, .shop-card");

      // Only in-flow children count. A marquee, a decorative layer pushed past
      // the edge with `-inset-6`, or an oversized sweep is *meant* to be wider
      // than the card and is clipped on purpose. Those are not defects.
      const inFlow = (el, card) => {
        let n = el;
        while (n && n !== card) {
          const cs2 = getComputedStyle(n);
          if (cs2.position === "absolute" || cs2.position === "fixed") return false;
          if (/marquee/.test(String(n.className))) return false;
          n = n.parentElement;
        }
        return true;
      };

      // Three overflows are intentional and must never be reported.
      const intended = (el) => {
        if (el.closest(".fin-odo, .fin-odo-col")) return true;
        if (el.closest(".nw-caption")) return true;
        if (el.getAttribute("aria-hidden") === "true" && !el.textContent.trim()) return true;
        return false;
      };

      // A child whose own box already contains it is not the card's problem.
      // The closed syllabus accordion is the case that named this: its rows sit
      // in `grid-template-rows: 0fr` with `overflow: hidden`, so the lesson
      // paragraphs keep a layout box 63px below the fold while being correctly
      // hidden by the disclosure — not by the card, and one click from visible.
      // `.edu-acc` is that disclosure; content inside it is its own state.
      const heldByInnerClip = (el) => !!el.closest(".edu-acc, .ut-sheet");

      for (const card of cards) {
        const cs = getComputedStyle(card);
        const cr = card.getBoundingClientRect();

        // ── Horizontal ────────────────────────────────────────────────────
        if (/hidden|clip/.test(cs.overflowX)) {
          const excess = card.scrollWidth - card.clientWidth;
          if (excess > 2) {
            let culprit = null;
            for (const el of card.querySelectorAll("*")) {
              const r = el.getBoundingClientRect();
              if (r.width < cr.width) continue;
              if (!inFlow(el, card) || intended(el)) continue;
              const ecs = getComputedStyle(el);
              if (!culprit || r.width > culprit.w) {
                culprit = {
                  tag: el.tagName,
                  cls: String(el.className).slice(0, 60),
                  w: Math.round(r.width),
                  minH: ecs.minHeight,
                  aspect: ecs.aspectRatio,
                };
              }
            }
            if (culprit) {
              out.push({
                label: card.getAttribute("aria-label") ?? "",
                cls: String(card.className).slice(0, 40),
                axis: "x",
                cardSize: Math.round(cr.width),
                excess: Math.round(excess),
                culprit,
              });
            }
          }
        }

        // ── Vertical ──────────────────────────────────────────────────────
        // Decided from in-flow layout boxes, not from `scrollHeight`: an
        // absolutely positioned decor layer that scales inflates scrollHeight
        // without anything in flow crossing the card's edge.
        if (/hidden|clip/.test(cs.overflowY)) {
          const innerBottom = cr.bottom - parseFloat(cs.borderBottomWidth);
          let culprit = null;
          for (const el of card.querySelectorAll("*")) {
            if (!inFlow(el, card) || intended(el)) continue;
            const r = el.getBoundingClientRect();
            if (!r.height) continue;
            const over = r.bottom - innerBottom;
            if (over <= 2) continue;
            if (heldByInnerClip(el)) continue;
            if (!culprit || over > culprit.over) {
              const ecs = getComputedStyle(el);
              culprit = {
                tag: el.tagName,
                cls: String(el.className).slice(0, 60),
                over: +over.toFixed(1),
                text: el.textContent.trim().slice(0, 26),
                minH: ecs.minHeight,
                h: ecs.height,
                aspect: ecs.aspectRatio,
              };
            }
          }
          if (culprit) {
            out.push({
              label: card.getAttribute("aria-label") ?? "",
              cls: String(card.className).slice(0, 40),
              axis: "y",
              cardSize: Math.round(cr.height),
              excess: Math.round(culprit.over),
              scrollExcess: card.scrollHeight - card.clientHeight,
              culprit,
            });
          }
        }
      }
      return out;
    });

    for (const f of found) hits.push({ width, route, ...f });
    await p.close();
  }
  await ctx.close();
}
await b.close();

const uniq = new Map();
for (const h of hits) {
  const key = `${h.route}|${h.label}|${h.axis}`;
  if (!uniq.has(key)) uniq.set(key, { ...h, widths: [h.width] });
  else {
    const e = uniq.get(key);
    e.widths.push(h.width);
    e.cardSize = Math.min(e.cardSize, h.cardSize);
    if (h.excess > e.excess) { e.excess = h.excess; e.culprit = h.culprit; }
  }
}

if (!uniq.size) {
  console.log("No card overflows its own box at 320 / 390 / 768 / 1440, on either axis.");
} else {
  console.log(`${uniq.size} card(s) clip their own content:\n`);
  for (const h of uniq.values()) {
    const c = h.culprit;
    const widths = [...new Set(h.widths)].join(",");
    if (h.axis === "x") {
      console.log(
        `${h.route}  "${h.label}"  [${h.cls}]  sideways\n` +
          `  card ${h.cardSize}px, content ${h.excess}px wider — breaks at ${widths}px\n` +
          `  widest child: <${c?.tag}> ${c?.w}px [${c?.cls}] min-h ${c?.minH} aspect ${c?.aspect}`,
      );
    } else {
      console.log(
        `${h.route}  "${h.label}"  [${h.cls}]  downwards\n` +
          `  card ${h.cardSize}px, content ${h.excess}px taller — breaks at ${widths}px\n` +
          `  lowest child: <${c?.tag}> +${c?.over}px past the inner edge "${c?.text}" [${c?.cls}] h ${c?.h} min-h ${c?.minH} aspect ${c?.aspect}`,
      );
    }
  }
}
console.log(`\n${hits.length} raw overflows across 18 routes × 4 widths`);
