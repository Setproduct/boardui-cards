// Ring audit: the Mortgage equity ring must keep its declared 96x96 box at every
// width (a flex row must not squeeze it) and the "38%" label must sit at its centre.
import { chromium } from "playwright";

const WIDTHS = [320, 390, 768, 1440];
const browser = await chromium.launch();
let failures = 0;
let checks = 0;

for (const width of WIDTHS) {
  for (const theme of ["light", "dark"]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    await ctx.addInitScript((t) => localStorage.setItem("boardui:theme", t), theme);
    const page = await ctx.newPage();
    await page.goto("http://localhost:3000/finance", { waitUntil: "networkidle" });
    const card = page.locator('article[aria-label="Mortgage equity"]');
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);

    const m = await card.evaluate((article) => {
      const p = [...article.querySelectorAll("p")].find((el) => el.textContent.trim() === "38%");
      const ring = p.parentElement.parentElement;
      const box = ring.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(p);
      const t = range.getBoundingClientRect();
      return {
        w: box.width,
        h: box.height,
        dx: t.left + t.width / 2 - (box.left + box.width / 2),
        dy: t.top + t.height / 2 - (box.top + box.height / 2),
      };
    });

    const size = 96;
    const checksHere = [
      ["ring width = 96", Math.abs(m.w - size) <= 0.5],
      ["ring height = 96", Math.abs(m.h - size) <= 0.5],
      ["label centred horizontally", Math.abs(m.dx) <= 1],
      ["label centred vertically", Math.abs(m.dy) <= 1],
    ];
    for (const [name, ok] of checksHere) {
      checks++;
      if (!ok) failures++;
      console.log(`${ok ? "PASS" : "FAIL"} ${width}px ${theme} — ${name} (w=${m.w.toFixed(1)} h=${m.h.toFixed(1)} dx=${m.dx.toFixed(2)} dy=${m.dy.toFixed(2)})`);
    }
    await ctx.close();
  }
}

await browser.close();
console.log(`\n${checks - failures}/${checks} passed`);
process.exit(failures ? 1 : 0);
