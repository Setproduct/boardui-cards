// One-section crops at 1440 in both themes. A full-page /shopping shot is 6 MB
// and the screenshot reader refuses it, so the top of the page and a format
// section are captured separately.
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3400";
const browser = await chromium.launch();

for (const theme of ["light", "dark"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1.5 });
  await page.goto(`${base}/shopping`, { waitUntil: "networkidle", timeout: 120000 });
  if (theme === "dark") {
    await page.evaluate(() => document.documentElement.classList.add("dark"));
  }
  await page.addStyleTag({ content: ".gallery-topbar { position: static !important; }" });
  await page.waitForTimeout(400);

  await page.locator("main, body").first().screenshot({ path: `verification/families/page-top-${theme}.png`, clip: undefined }).catch(async () => {
    await page.screenshot({ path: `verification/families/page-top-${theme}.png` });
  }).then(()=>{});

  const first = page.locator("#format-01");
  if (await first.count()) {
    await first.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await first.screenshot({ path: `verification/families/format-01-${theme}.png` });
  }
  await page.close();
}

await browser.close();
console.log("Wrote page-top and format-01 crops for both themes.");
