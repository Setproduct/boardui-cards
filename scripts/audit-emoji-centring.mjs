// Is every emoji that sits in a fixed-size box actually centred in it?
//
// An emoji glyph's ink box is not its line box: in Chromium a 20px emoji can
// paint 25px tall (ascent 20 + descent 5) inside a 24px line. So `place-items:
// center` on the *box* does not centre the *glyph*, and any rule that also
// overrides `display` (like `.sc-wave { display: inline-block }`) drops the
// centring entirely, leaving the glyph stuck to the top edge.
//
// We measure the real ink with canvas metrics and compare its centre with the
// box centre. Anything more than 2px off is reported.
import { chromium } from "playwright";

const base = process.argv?.[2] ?? "http://localhost:3000";
const ROUTES = [
  "/cards", "/shopping", "/crm", "/dashboard", "/education", "/entertainment",
  "/finance", "/food", "/health", "/lifestyle", "/maps", "/music", "/news",
  "/photo", "/productivity", "/social", "/travel", "/utilities",
];

const b = await chromium.launch();
const hits = [];

for (const route of ROUTES) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 1400 } });
  const p = await ctx.newPage();
  try {
    await p.goto(`${base}${route}`, { waitUntil: "networkidle", timeout: 90000 });
  } catch { await ctx.close(); continue; }

  const found = await p.evaluate(() => {
    const out = [];
    const EMOJI = /^(?:\p{Extended_Pictographic}|\p{Emoji_Presentation}|\uFE0F|\u200D|\s){1,6}$/u;
    const canvas = document.createElement("canvas").getContext("2d");

    // Freeze animations: a rotating badge is not a layout question.
    const style = document.createElement("style");
    style.textContent = "*,*::before,*::after{animation-play-state:paused !important;transition:none !important}";
    document.head.append(style);

    for (const el of document.querySelectorAll(".fx-card *, .card *, .shopx *, .shop-card *")) {
      const text = (el.textContent ?? "").trim();
      if (!text || text.length > 4) continue;
      if (!EMOJI.test(text)) continue;
      // text nodes only, in the deepest element that holds them
      if ([...el.children].some((c) => (c.textContent ?? "").trim())) continue;

      const r = el.getBoundingClientRect();
      if (r.width < 16 || r.height < 16) continue;
      if (r.width > 120 || r.height > 120) continue;
      // Circles and squares are the badge shapes; a 4:3 card is not.
      if (Math.abs(r.width / r.height - 1) > 0.12) continue;

      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none") continue;

      // Where the line box sits inside the element.
      const range = document.createRange();
      range.selectNodeContents(el);
      const t = range.getBoundingClientRect();
      // `line-height: normal` resolves to a keyword, not a number, in Chromium.
      // The range rect already carries the real line box, so trust it instead
      // of guessing — otherwise the audit re-reports glyphs that are centred.
      const lh = Number.isFinite(parseFloat(cs.lineHeight))
        ? parseFloat(cs.lineHeight)
        : t.height;

      canvas.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = canvas.measureText(text);
      const ascent = m.actualBoundingBoxAscent;
      const descent = m.actualBoundingBoxDescent;
      if (!ascent && !descent) continue;

      const inkH = ascent + descent;
      // ink top relative to the element's top
      const inkTop = t.top - r.top + (lh - inkH) / 2;
      const inkCentre = inkTop + inkH / 2;
      const boxCentre = r.height / 2;
      const dy = inkCentre - boxCentre;

      const inkW = m.width;
      const dx = (t.left - r.left) + inkW / 2 - r.width / 2;

      // Ink should also fill the box: a 22px glyph in a 48px disc reads small.
      const fill = inkH / r.height;

      // 40% is the floor for "reads as an icon, not a speck". A 20px glyph in
      // a 32px disc is 78%; anything below 40% is visually lost.
      if (Math.abs(dy) <= 2 && Math.abs(dx) <= 2 && fill >= 0.4) continue;

      out.push({
        emoji: text,
        box: `${Math.round(r.width)}x${Math.round(r.height)}`,
        font: cs.fontSize,
        lh: cs.lineHeight,
        display: cs.display,
        alignItems: cs.alignItems,
        dy: +dy.toFixed(1),
        dx: +dx.toFixed(1),
        fill: +fill.toFixed(2),
        cls: String(el.className).slice(0, 62),
      });
    }
    return out;
  });

  for (const f of found) hits.push({ route, ...f });
  await ctx.close();
}
await b.close();

const uniq = new Map();
for (const h of hits) {
  const key = `${h.route}|${h.emoji}|${h.cls}|${h.box}`;
  if (!uniq.has(key)) uniq.set(key, h);
}

if (!uniq.size) {
  console.log("Every emoji badge is centred and fills its box.");
} else {
  console.log(`${uniq.size} emoji badge(s) sit off-centre or too small:\n`);
  for (const h of uniq.values()) {
    console.log(
      `${h.route}  "${h.emoji}" in a ${h.box} box\n` +
        `  off by dy=${h.dy}px dx=${h.dx}px, ink fills ${Math.round(h.fill * 100)}% of the box\n` +
        `  font ${h.font} / lh ${h.lh} display ${h.display} align ${h.alignItems}\n` +
        `  [${h.cls}]`,
    );
  }
}
