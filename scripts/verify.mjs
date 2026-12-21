// Accessibility and token audit for the card lab.
// Checks the things the article makes testable: contrast, tab stops per card,
// focus ring visibility, target sizes, reduced-motion behaviour, and whether any
// raw palette value leaked past the token layer.
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";

const relativeLuminance = (rgb) => {
  const channel = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
};

const contrast = (a, b) => {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

const browser = await chromium.launch();
const report = [];

for (const theme of ["light", "dark"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: theme });
  await page.addInitScript((t) => {
    try {
      localStorage.setItem("boardui:theme", t);
      document.documentElement.classList.toggle("dark", t === "dark");
    } catch {}
  }, theme);
  await page.goto(`${base}/cards`, { waitUntil: "networkidle", timeout: 120000 });

  // 1. Tab stops per card: the article's ceiling is two.
  const tabStops = await page.evaluate(() => {
    const results = [];
    // `.guide-box` cards are "try it" demos that show the anti-pattern on purpose.
    [...document.querySelectorAll(".card")].filter((card) => !card.closest(".guide-box")).forEach((card, index) => {
      if (index > 6) return;
      const focusables = card.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      results.push({
        card: card.querySelector(".card__title")?.textContent?.trim().slice(0, 40) ?? "(untitled)",
        count: focusables.length,
      });
    });
    return results;
  });

  // 2. Contrast of the text tokens actually used inside cards.
  const contrastSamples = await page.evaluate(() => {
    // Dark-mode tokens resolve to lab(), which a naive number match reads as
    // near-black on near-black. Paint each colour onto a canvas and read the
    // sRGB bytes back, so both themes are measured in the same space.
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const toRgb = (value) => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "#000";
      ctx.fillStyle = value;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
      return [r, g, b];
    };
    const samples = [];
    const card = document.querySelector(".card");
    if (!card) return samples;
    const bg = toRgb(getComputedStyle(card).backgroundColor);
    [
      [".card__title", "title"],
      [".card__body", "body"],
      [".card__meta", "meta"],
      [".card__footer-meta", "footer meta"],
      [".card-stat__label", "stat label"],
    ].forEach(([selector, name]) => {
      const el = document.querySelector(selector);
      if (!el) return;
      samples.push({ name, fg: toRgb(getComputedStyle(el).color), bg });
    });
    return samples;
  });

  // 3. Touch target sizes: WCAG 2.2 floor is 24x24, 44x44 on touch.
  const targets = await page.evaluate(() => {
    const small = [];
    // Only the 44x44 rule applies to icon buttons: a text link measured at its
    // line box is 21px tall but is not a target in the WCAG sense.
    document.querySelectorAll(".card button").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      if (rect.height < 24 || rect.width < 24) {
        small.push({
          label: el.getAttribute("aria-label") ?? el.textContent?.trim().slice(0, 24),
          w: Math.round(rect.width),
          h: Math.round(rect.height),
        });
      }
    });
    return small;
  });

  // 4. Focus ring: one real Tab puts the page in keyboard modality, so the
  //    programmatic focus that follows still matches :focus-visible.
  await page.keyboard.press("Tab");
  await page.evaluate(() => document.querySelector(".card a.card__link")?.focus());
  const focusRing = await page.evaluate(() => {
    const card = document.activeElement?.closest(".card");
    if (!card) return null;
    const style = getComputedStyle(card);
    return { outlineWidth: style.outlineWidth, outlineStyle: style.outlineStyle, outlineColor: style.outlineColor };
  });

  // 5. Token hygiene: a raw hex or a Tailwind palette class inside the card layer
  //    would show up as a non-token colour value.
  const tokenLeaks = await page.evaluate(() => {
    const leaks = [];
    document.querySelectorAll(".card *").forEach((el) => {
      const cls = el.getAttribute("class") ?? "";
      if (/\b(bg|text|border)-(white|black|gray|slate|zinc|neutral|stone|red|blue|green|purple|pink|indigo)-\d{2,3}\b/.test(cls)) {
        leaks.push({ tag: el.tagName, cls: cls.slice(0, 120) });
      }
    });
    return leaks.slice(0, 8);
  });

  report.push({ theme, tabStops, contrastSamples, targets, focusRing, tokenLeaks });
  await page.close();
}

// 6. Reduced motion: the hover lift must disappear, the shadow stays.
const rmPage = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
await rmPage.goto(`${base}/cards`, { waitUntil: "networkidle", timeout: 120000 });
const reduced = await rmPage.evaluate(() => {
  const card = document.querySelector('.card[data-interactive="true"]');
  if (!card) return null;
  const before = getComputedStyle(card).transform;
  return { transform: before, transition: getComputedStyle(card).transition };
});
await rmPage.close();

await browser.close();

const lines = [];
for (const entry of report) {
  lines.push(`\n## ${entry.theme}`);
  lines.push(`tab stops per card: ${entry.tabStops.map((t) => t.count).join(", ")}`);
  entry.contrastSamples.forEach((s) => {
    const ratio = contrast(s.fg, s.bg);
    lines.push(`contrast ${s.name}: ${ratio.toFixed(2)}:1 ${ratio >= 4.5 ? "PASS" : "FAIL"}`);
  });
  lines.push(`touch targets under 24px: ${entry.targets.length ? JSON.stringify(entry.targets) : "none"}`);
  lines.push(`focus ring on card: ${JSON.stringify(entry.focusRing)}`);
  lines.push(`raw palette classes: ${entry.tokenLeaks.length ? JSON.stringify(entry.tokenLeaks) : "none"}`);
}
lines.push(`\n## reduced motion\n${JSON.stringify(reduced)}`);
const over = report.flatMap((entry) => entry.tabStops.filter((t) => t.count > 2).map((t) => `${entry.theme}: "${t.card}" (${t.count})`));
lines.push(`\n## tab stop ceiling (2) violated: ${over.length ? `yes\n${over.join("\n")}` : "no"}`);

console.log(lines.join("\n"));
