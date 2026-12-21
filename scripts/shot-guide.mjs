// Card guide (/cards): viewport shots at several scroll points, desktop and
// phone, both themes, plus console errors and horizontal overflow.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3400";
const out = "verification/guide";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();

const targets = ["s-start", "s-anatomy", "s-columns", "s-states", "s-tokens", "s-anti", "s-motion"];

for (const [name, viewport] of [["desk", { width: 1440, height: 900 }], ["phone", { width: 390, height: 844 }]]) {
  for (const theme of ["light", "dark"]) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(`${base}/cards`, { waitUntil: "networkidle", timeout: 120000 });
    if (theme === "dark") await page.evaluate(() => document.documentElement.classList.add("dark"));
    for (const id of targets) {
      await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ block: "start" }), id);
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${out}/${name}-${theme}-${id}.png` });
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(name, theme, "overflow:", overflow, "errors:", errors.slice(0, 5));
    await page.close();
  }
}
await browser.close();
