// Captures the Security radar card twice, 1.2s apart, to confirm the sweep pivots at the centre.
//   node scripts/shoot-radar.mjs [base]
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3400";
const out = "verification/dashboards";
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(`${base}/dashboards`, { waitUntil: "networkidle", timeout: 180000 });
await page.addStyleTag({ content: ".gallery-topbar { position: static !important; }" });
const card = page.locator('[aria-label="Security scan"]').first();
await card.scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
await card.screenshot({ path: `${out}/radar-a.png` });
await page.waitForTimeout(1200);
await card.screenshot({ path: `${out}/radar-b.png` });
await browser.close();
console.log(errors.length ? errors.join("\n") : "no runtime errors");
