// Section crops of /entertainment at 1440 in both themes, plus a 390 phone pass.
//   node scripts/shoot-entertainment.mjs [base]
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3400";
const out = "verification/finance";
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const errors = [];

for (const [w, themes] of [[1440, ["light", "dark"]], [390, ["light"]]]) {
  for (const theme of themes) {
    const page = await browser.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
    page.on("pageerror", (e) => errors.push(`${w}/${theme}: ${e.message}`));
    page.on("console", (m) => m.type() === "error" && errors.push(`${w}/${theme} console: ${m.text()}`));
    await page.goto(`${base}/finance`, { waitUntil: "networkidle", timeout: 180000 });
    if (theme === "dark") await page.evaluate(() => document.documentElement.classList.add("dark"));
    await page.addStyleTag({ content: ".gallery-topbar { position: static !important; }" });
    // Scroll through so every reveal fires, then let the entrances settle.
    for (let y = 0; y < 60000; y += 600) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(1800);
    for (const id of ["fin-accounts","fin-payments","fin-cards","fin-invest","fin-budget","fin-business"]) {
      const s = page.locator(`#${id}`);
      await s.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await s.screenshot({ path: `${out}/${id}-${w}-${theme}.png` });
    }
    await page.close();
  }
}
await browser.close();
console.log(errors.length ? errors.join("\n") : "no runtime errors");
