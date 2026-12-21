// Section crops of /dashboards at 1440 in both themes, plus a 390 phone pass.
//   node scripts/shoot-dashboards.mjs [base]
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3400";
const out = "verification/dashboards";
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const errors = [];

for (const [w, themes] of [[1440, ["light", "dark"]], [390, ["light"]]]) {
  for (const theme of themes) {
    const page = await browser.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1 });
    page.on("pageerror", (e) => errors.push(`${w}/${theme}: ${e.message}`));
    page.on("console", (m) => m.type() === "error" && errors.push(`${w}/${theme} console: ${m.text()}`));
    await page.goto(`${base}/dashboards`, { waitUntil: "networkidle", timeout: 180000 });
    if (theme === "dark") await page.evaluate(() => document.documentElement.classList.add("dark"));
    await page.addStyleTag({ content: ".gallery-topbar { position: static !important; }" });
    for (let y = 0; y < 80000; y += 600) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(2500);
    for (const id of ["db-kpi", "db-charts", "db-ops", "db-team", "db-growth", "db-edges"]) {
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
