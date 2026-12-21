// Permanent audit: EMV chips in the wallet pocket must stay clear of the card painted over them,
// both at rest AND while any card is hovered (hover lifts a card 22px). Chips are found by geometry
// (.fin-chip in .fin-plastic in .fin-pocket). Also checks that a lifted card is not clipped by the pocket top.
// Text is NOT covered here: a card legitimately covers the lower text of the card above, so text
// needs a different criterion (see case-study/DESIGN.md rule 24).
import { chromium } from "playwright";

const BASE = "http://localhost:3000/finance";
const WIDTHS = [320, 390, 768, 1440];
const THEMES = ["light", "dark"];

const browser = await chromium.launch();
let pass = 0;
let total = 0;
const failures = [];

const measure = (page) =>
  page.evaluate(() => {
    const pocket = document.querySelector(".fin-pocket");
    if (!pocket) return { error: "no pocket" };
    const cards = [...pocket.children].filter((el) => el.classList.contains("fin-plastic"));
    const rects = cards.map((c) => c.getBoundingClientRect());
    const pocketTop = pocket.getBoundingClientRect().top;
    const hits = [];
    const chips = [];
    cards.forEach((card, i) => {
      const chip = card.querySelector(".fin-chip");
      if (!chip) return;
      chips.push(i);
      const cr = chip.getBoundingClientRect();
      for (let j = i + 1; j < cards.length; j++) {
        const r = rects[j];
        if (cr.left < r.right && cr.right > r.left && cr.top < r.bottom && cr.bottom > r.top) {
          const overlap = Math.min(cr.bottom, r.bottom) - Math.max(cr.top, r.top);
          hits.push({ chip: i, by: j, px: Math.round(overlap * 10) / 10 });
        }
      }
    });
    return { chips, hits, tops: rects.map((r) => r.top), pocketTop, cards: cards.length };
  });

for (const theme of THEMES) {
  for (const width of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    await ctx.addInitScript((t) => localStorage.setItem("boardui:theme", t), theme);
    const page = await ctx.newPage();
    await page.goto(BASE, { waitUntil: "networkidle" });
    await page.locator(".fin-pocket").first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const dark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    const cardCount = (await measure(page)).cards;

    const states = ["rest"];
    for (let k = 0; k < cardCount; k++) states.push(k);

    for (const state of states) {
      await page.mouse.move(0, 0);
      await page.waitForTimeout(420);
      let before = null;
      if (state !== "rest") {
        before = await measure(page);
        const box = await page.locator(".fin-pocket > .fin-plastic").nth(state).boundingBox();
        await page.mouse.move(box.x + box.width / 2, box.y + 20);
        await page.waitForTimeout(420);
      }
      const m = await measure(page);
      total += 1;
      const label = `${theme} ${width}px ${state === "rest" ? "rest" : `hover card ${state}`}`;
      if (dark !== (theme === "dark")) {
        failures.push(`${label}: theme not applied`);
        continue;
      }
      if (m.error) {
        failures.push(`${label}: ${m.error}`);
        continue;
      }
      if (state !== "rest") {
        const lifted = before.tops[state] - m.tops[state];
        if (lifted < 15) {
          failures.push(`${label}: hover did not lift the card (${lifted.toFixed(1)}px), audit would be blind`);
          continue;
        }
      }
      if (m.tops.some((t) => t < m.pocketTop - 0.5)) {
        failures.push(`${label}: a card is clipped by the pocket top`);
        continue;
      }
      if (m.chips.length === 0) {
        failures.push(`${label}: no chips found, audit is blind`);
        continue;
      }
      if (m.hits.length) {
        failures.push(`${label}: ${m.hits.map((h) => `chip of card ${h.chip} covered by card ${h.by} by ${h.px}px`).join("; ")}`);
        continue;
      }
      pass += 1;
    }
    console.log(`${theme.padEnd(5)} ${String(width).padStart(4)}px  states checked`);
    await ctx.close();
  }
}

await browser.close();
for (const f of failures) console.log(`FAIL ${f}`);
console.log(`\nwallet chips (rest + hover per card): ${pass}/${total} pass`);
process.exit(pass === total && total > 0 ? 0 : 1);
