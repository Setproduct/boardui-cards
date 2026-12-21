// Screenshot pass for /shopping. Writes verification/shop/<width>-<theme>.png
// plus one crop per card format at 1440, so each format can be reviewed alone.
// Usage: node scripts/shoot-shop.mjs [baseUrl]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3322";
const outDir = "verification/shop";
mkdirSync(outDir, { recursive: true });

const widths = [
  { name: "390", width: 390, height: 1600 },
  { name: "768", width: 768, height: 1600 },
  { name: "1440", width: 1440, height: 1600 },
];

const SECTIONS = [
  "Gallery tile",
  "Shelf tile",
  "Row card",
  "Feature card",
  "Bundle card",
  "Quick buy with variants",
  "Deal card",
  "Pre-order drop",
  "Compare row",
  "Review card",
  "Loading and empty",
];

const browser = await chromium.launch();
const problems = [];

for (const theme of ["light", "dark"]) {
  for (const { name, width, height } of widths) {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 2,
      colorScheme: theme,
    });

    await page.addInitScript((t) => {
      try {
        localStorage.setItem("boardui:theme", t);
        document.documentElement.classList.toggle("dark", t === "dark");
      } catch {}
    }, theme);

    page.on("pageerror", (error) => problems.push(`${theme} ${name}: ${error.message}`));
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(`${theme} ${name}: ${message.text()}`);
    });

    await page.goto(`${base}/shopping`, { waitUntil: "networkidle", timeout: 120000 });
    await page.addStyleTag({ content: ".shop-header{position:static!important}" });

    // Full-page capture does not reliably resolve `loading="lazy"` images far
    // below the fold, so a card could be shot with an empty media well and
    // read as a layout bug. Walk the page first, then wait for every image.
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.evaluate(() =>
      Promise.all(
        [...document.images]
          .filter((img) => !img.complete)
          .map((img) => new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          })),
      ),
    );
    await page.waitForTimeout(400);

    // A card that overflows its own tile is the failure this lab exists to catch.
    // Deliberate clipping is not: a media well that scales its cut-out up and
    // hides the excess is the intent, so an element inside a clipping ancestor
    // is skipped. What is left is real layout overflow.
    const overflow = await page.evaluate(() => {
      const clips = (el) => {
        for (let node = el.parentElement; node; node = node.parentElement) {
          const overflow = getComputedStyle(node).overflow;
          if (overflow === "hidden" || overflow === "clip") return true;
        }
        return false;
      };

      const bad = [];
      for (const card of document.querySelectorAll(".shop-card, .shop-drop")) {
        const box = card.getBoundingClientRect();
        for (const child of card.querySelectorAll("*")) {
          const childBox = child.getBoundingClientRect();
          if (childBox.width === 0) continue;
          if (childBox.right <= box.right + 1.5 && childBox.left >= box.left - 1.5) continue;
          if (clips(child)) continue;
          bad.push(`${card.className} → ${child.tagName}.${String(child.className).slice(0, 40)}`);
          break;
        }
      }
      return [...new Set(bad)].slice(0, 8);
    });
    if (overflow.length) problems.push(`${theme} ${name}: horizontal overflow — ${overflow.join(" | ")}`);

    await page.screenshot({
      path: `${outDir}/shop-${name}-${theme}.png`,
      fullPage: true,
    });

    if (name === "1440") {
      for (const [index, title] of SECTIONS.entries()) {
        const section = page
          .locator("section.shop-section")
          .filter({ has: page.getByRole("heading", { name: title, exact: true }) })
          .first();
        const visible = await section.isVisible().catch(() => false);
        if (!visible) {
          problems.push(`${theme}: section "${title}" not found`);
          continue;
        }
        await section.screenshot({
          path: `${outDir}/format-${String(index + 1).padStart(2, "0")}-${theme}.png`,
        });
      }
    }

    await page.close();
  }
}

await browser.close();

console.log(problems.length ? `\nProblems:\n- ${problems.join("\n- ")}` : "\nNo overflow, no console errors.");
