// Screenshot pass for the static case-study landing.
// Usage: node scripts/shoot-landing.mjs
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const outDir = "verification";
mkdirSync(outDir, { recursive: true });

const url = `file://${resolve("case-study-landing/index.html")}`;

const runs = [
  { name: "landing-1440-light", width: 1440, height: 1000, scheme: "light" },
  { name: "landing-390-light", width: 390, height: 900, scheme: "light" },
  { name: "landing-1440-dark", width: 1440, height: 1000, scheme: "dark" },
];

const browser = await chromium.launch();

for (const run of runs) {
  const context = await browser.newContext({
    viewport: { width: run.width, height: run.height },
    colorScheme: run.scheme,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const problems = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") problems.push(`console: ${msg.text()}`);
  });
  page.on("requestfailed", (req) => {
    problems.push(`request failed: ${req.url()}`);
  });

  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  // Give the system font stack a tick to settle.
  await page.waitForTimeout(600);

  const report = await page.evaluate(() => {
    const images = [...document.images].map((img) => ({
      src: img.getAttribute("src"),
      ok: img.complete && img.naturalWidth > 0,
      w: img.naturalWidth,
      h: img.naturalHeight,
    }));

    const overflow = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width === 0) continue;
      if (r.right > document.documentElement.clientWidth + 1) {
        overflow.push({
          tag: el.tagName.toLowerCase(),
          cls: el.className?.toString().slice(0, 40),
          right: Math.round(r.right),
        });
      }
    }

    const cs = getComputedStyle(document.documentElement);
    return {
      title: document.title,
      docWidth: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
      height: document.documentElement.scrollHeight,
      images,
      // Duplicated by ancestor scroll containers, so de-dupe loosely.
      overflow: overflow.slice(0, 12),
      overflowCount: overflow.length,
      bg: cs.backgroundColor,
      ink: cs.color,
      sections: document.querySelectorAll("section").length,
      h2: [...document.querySelectorAll("h2")].map((el) => el.textContent.trim()),
      checklist: document.querySelectorAll(".checklist li").length,
      tableRows: document.querySelectorAll("table tbody tr").length,
      links: [...document.querySelectorAll("header nav a")].map((a) => a.getAttribute("href")),
    };
  });

  await page.screenshot({
    path: `${outDir}/${run.name}.png`,
    fullPage: true,
  });

  console.log(JSON.stringify({ run: run.name, problems, ...report }, null, 2));
  await context.close();
}

await browser.close();
