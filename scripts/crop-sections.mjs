// Crops individual landing sections, for reviewing one block at a time.
// Usage: node scripts/crop-sections.mjs
import { chromium } from "playwright";
import { resolve } from "node:path";
import { mkdirSync } from "node:fs";

const out = "verification";
mkdirSync(out, { recursive: true });
const url = `file://${resolve("case-study-landing/index.html")}`;

const browser = await chromium.launch();

const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  colorScheme: "light",
});
await page.goto(url, { waitUntil: "load" });
for (const id of ["brief", "stack", "build", "defects", "verdict"]) {
  await page.locator(`#${id}`).screenshot({ path: `${out}/sec-${id}.png` });
}

await page.setViewportSize({ width: 390, height: 900 });
await page.reload({ waitUntil: "load" });
await page.waitForTimeout(400);
for (const id of ["stack", "numbers"]) {
  await page.locator(`#${id}`).screenshot({ path: `${out}/sec-${id}-390.png` });
}

await browser.close();
console.log("cropped");
