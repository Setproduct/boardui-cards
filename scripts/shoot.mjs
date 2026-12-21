// Screenshot pass for the card lab.
// Writes two sets:
//   verification/cards-<w>-<theme>.png       full page, evidence of the whole lab
//   case-study-landing/assets/*.png          cropped to one section, for the post
// Usage: node scripts/shoot.mjs [baseUrl]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3000";
const outDir = "verification";
const assetDir = "case-study-landing/assets";
mkdirSync(outDir, { recursive: true });
mkdirSync(assetDir, { recursive: true });

const widths = [
  { name: "390", width: 390, height: 1400 },
  { name: "768", width: 768, height: 1400 },
  { name: "1024", width: 1024, height: 1400 },
  { name: "1440", width: 1440, height: 1400 },
];

// The frame that shows the column arithmetic: eight zones, then the grid.
const FRAME = 'section[aria-labelledby="s-grid"]';

const browser = await chromium.launch();

for (const theme of ["light", "dark"]) {
  for (const { name, width, height } of widths) {
    // The landing only needs light at every width, plus dark at two.
    const neededForPost =
      theme === "light" || name === "390" || name === "1440";

    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
      colorScheme: theme,
    });
    await page.addInitScript((t) => {
      try {
        localStorage.setItem("boardui:theme", t);
        document.documentElement.classList.toggle("dark", t === "dark");
      } catch {}
    }, theme);

    await page.goto(`${base}/cards`, { waitUntil: "networkidle", timeout: 120000 });
    await page.addStyleTag({
      content: `
        .lab-header { position: static !important; }
        .lab-skip { display: none !important; }
      `,
    });
    // Reveal the loaded state of the skeleton section so both halves get captured.
    await page.getByRole("button", { name: /load data/i }).click().catch(() => {});
    await page.waitForTimeout(700);

    if (neededForPost) {
      const grid = page.locator('[data-measure="grid"]');
      await grid.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      // boundingBox() is viewport-relative but a screenshot clip is
      // document-relative, so the scroll offset has to be added back or the
      // crop starts partway down the grid.
      const box = await grid.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const top = r.top + window.scrollY;
        const CAP = 1040; // a taller crop is unreadable when scaled into the post

        // End the crop on a row boundary. A hard cut through the middle of a
        // card reads as a broken image; ending just after a complete row reads
        // as a deliberate crop.
        let bottom = top + Math.min(r.height, CAP);
        if (r.height > CAP) {
          const edges = [...el.querySelectorAll("li")].map(
            (li) => li.getBoundingClientRect().bottom + window.scrollY,
          );
          const fits = edges.filter((b) => b <= top + CAP);
          if (fits.length) bottom = Math.max(...fits) + 8;
        }

        return {
          x: r.left + window.scrollX,
          y: top,
          width: r.width,
          height: bottom - top,
        };
      });
      await page.screenshot({
        path: `${assetDir}/cards-${name}-${theme}.png`,
        // fullPage is required: the clip is in document coordinates, and a
        // viewport shot would reject any y past the first screen.
        fullPage: true,
        clip: {
          x: box.x,
          y: box.y,
          width: Math.ceil(box.width),
          height: Math.ceil(box.height),
        },
      });
    }

    await page.screenshot({
      path: `${outDir}/cards-${name}-${theme}.png`,
      fullPage: true,
    });

    // Measure the actual column count and card width at this viewport.
    const metrics = await page.evaluate(() => {
      const grid = document.querySelector('[data-measure="grid"]');
      if (!grid) return null;
      const style = getComputedStyle(grid);
      const tracks = style.gridTemplateColumns.split(" ").filter(Boolean);
      const first = grid.querySelector("li");
      return {
        columns: tracks.length,
        trackWidth: tracks[0],
        cardWidth: first ? Math.round(first.getBoundingClientRect().width) : null,
        gap: style.gap,
      };
    });

    const colours = await page.evaluate(() => {
      const card = document.querySelector(".card");
      if (!card) return null;
      const s = getComputedStyle(card);
      return {
        border: s.borderColor,
        background: s.backgroundColor,
        radius: s.borderRadius,
      };
    });

    console.log(JSON.stringify({ width: name, theme, metrics, colours }));
    await page.close();
  }
}

await browser.close();
console.log("done");
