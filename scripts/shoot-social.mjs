/**
 * Screenshots /social section by section for visual review.
 *   node scripts/shoot-news.mjs [width] [light|dark]
 */
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const width = Number(process.argv[2] ?? 1440);
const theme = process.argv[3] ?? "light";
const out = new URL("../verification/social/", import.meta.url).pathname;
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: "reduce" });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(`http://localhost:${process.env.PORT ?? 3400}/social`, { waitUntil: "networkidle" });
if (theme === "dark") await page.evaluate(() => document.documentElement.classList.add("dark"));
// Scroll through so every card reveals.
const h = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < h; y += 500) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(120);
}
await page.waitForTimeout(1200);
for (const id of ["sc-people", "sc-feed", "sc-chat", "sc-creators", "sc-community"]) {
  const el = page.locator(`#${id}`);
  await el.screenshot({ path: `${out}${id}-${width}-${theme}.png` });
}
console.log(errors.length ? errors.join("\n") : "no console errors");
await browser.close();
