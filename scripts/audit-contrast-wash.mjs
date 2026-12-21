// Does an accent wash actually read as its accent, and does the ink on it read at all?
//
// The achievement toast described its gold as "a wash over the local surface keeps the
// accent hue and lets the ink follow the theme". Both halves of that were wrong at once,
// because it sat on `ent-ink`, which is neutral-950 in both themes:
//
//   24% of yellow-400 over neutral-950 composites to rgb(69 56 8) — hue 47°, but at 15%
//   lightness. That is olive, not gold; the trophy looked like mud on the screenshot.
//   And the ink was `text-text-primary`, which flips with the theme, so in light mode it
//   painted rgb(10 10 10) onto that olive: 1.71:1. Not muddy — invisible.
//
// A stylesheet can't catch this, because both halves are legal: a translucent token is a
// legal background, a semantic ink is a legal colour. Only the composite is wrong. So this
// measures the composite:
//
//   A. every element whose background is a translucent token wash and which contains text
//      is composited through its real ancestors and its real ink, and must clear 4.5:1
//      on every route in both themes;
//   B. a gold accent must read as gold — solid, visually yellow (hue 35–65°, saturation
//      above 55%), not a darkened wash;
//   C. the two cards that had the bug keep their measured ratios.
//
// B is the part a contrast check alone would miss: rgb(69 56 8) could have been paired
// with white ink and passed 8:1 while still looking like dirt.
import { chromium } from "playwright";

const base = process.argv?.[2] ?? "http://localhost:3000";
const ROUTES = [
  "finance", "shopping", "travel", "photo", "productivity", "education",
  "health", "food", "news", "music", "entertainment", "social", "crm",
  "utilities", "maps", "lifestyle", "fitness", "weather",
];

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const lum = ([r, g, b]) => {
  const f = (c) => {
    const v = Math.min(255, Math.max(0, c)) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const hsl = ([r, g, b]) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: s * 100, l: l * 100 };
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });

/* Painted colour helpers, injected once per page. They live in the page because only the
   browser can resolve lab()/color(srgb …) back to numbers. */
const HELPERS = () => {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 1;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  const read = (css) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };
  const over = (fg, bg) => [
    fg[0] * fg[3] + bg[0] * (1 - fg[3]),
    fg[1] * fg[3] + bg[1] * (1 - fg[3]),
    fg[2] * fg[3] + bg[2] * (1 - fg[3]),
    1,
  ];
  /* The colour actually on screen behind `el`: stack every background up to the first
     opaque one, then composite downwards. Painters are skipped — this audit is about
     fills, and a gradient's pixels are not knowable from computed style. */
  const painted = (el) => {
    const stack = [];
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== "none") return null;
      const c = read(cs.backgroundColor);
      if (!c || c[3] === 0) continue;
      stack.push(c);
      if (c[3] === 1) break;
    }
    let out = [255, 255, 255, 1];
    for (let i = stack.length - 1; i >= 0; i--) out = over(stack[i], out);
    const top = stack[stack.length - 1];
    if (!top || top[3] < 1) out = over(out, [255, 255, 255, 1]);
    return out;
  };
  window.__paint = { read, over, painted };
};

const WASH = /color-mix\(in_srgb,var\(--color-(?:chart|accent|status)-[\w-]+\)_\d+%,transparent\)/;

/* Theme is a class on <html>, restored from localStorage by an inline script in the
   layout — `prefers-color-scheme` does nothing here. Setting the key through an init
   script is what lets the page's own boot code apply it; faking the class would race
   with that script and could be clobbered on hydration. */
const useTheme = async (scheme) => {
  await page.addInitScript((s) => {
    try {
      localStorage.setItem("boardui:theme", s);
    } catch {}
  }, scheme);
  await page.emulateMedia({ colorScheme: scheme });
};

for (const scheme of ["light", "dark"]) {
  await useTheme(scheme);
  const seen = new Set();
  const bad = [];

  for (const route of ROUTES) {
    await page.goto(`${base}/${route}`, { waitUntil: "networkidle" });
    await page.addScriptTag({ content: `(${HELPERS})()` });

    const rows = await page.evaluate((washSource) => {
      const re = new RegExp(washSource);
      const { read, over, painted } = window.__paint;
      const out = [];
      for (const el of document.querySelectorAll("body *")) {
        const cls = typeof el.className === "string" ? el.className : "";
        if (!re.test(cls)) continue;
        if (!el.textContent.trim()) continue;
        const self = painted(el);
        if (!self) continue;
        const textNode = [...el.querySelectorAll("*")].find(
          (n) => [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())
        ) || el;
        const cs = getComputedStyle(textNode);
        const ink = read(cs.color);
        const inkPainted = over([ink[0], ink[1], ink[2], ink[3] * Number(cs.opacity)], self);
        out.push({
          cls,
          bg: read(getComputedStyle(el).backgroundColor),
          self,
          inkPainted,
          inkToken: cs.color,
          text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 40),
        });
      }
      return out;
    }, WASH.source);

    for (const r of rows) {
      const key = `${r.cls}|${r.text}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const cr = contrast(r.self.slice(0, 3), r.inkPainted.slice(0, 3));
      if (cr < 4.5) bad.push({ route, ...r, cr });
    }
  }

  /* A "dark" pass that silently rendered light would pass while proving nothing — the
     one thing this bug exploited was exactly that divergence. Assert the theme landed. */
  const isDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
  ok(
    `0 · the ${scheme} pass really rendered ${scheme}`,
    isDark === (scheme === "dark"),
    `html.dark = ${isDark}`
  );

  ok(
    `A · every translucent token wash carries readable text (${scheme})`,
    bad.length === 0,
    bad.length
      ? bad.map((b) => `/${b.route} ${b.cr.toFixed(2)}:1 "${b.text}" ink ${b.inkToken}`).join("; ")
      : `${seen.size} washes checked on ${ROUTES.length} routes`
  );
}

/* B + C: the two cards. Idle the animation, then measure the trophy tile, the +50G badge
   and the cassette label on their real composite. */
await page.addInitScript(() => {
  // The toast and trophy animate on mount; measurements want the resting state.
  document.addEventListener("DOMContentLoaded", () => {
    const s = document.createElement("style");
    s.textContent = "*,*::before,*::after{animation:none!important;transition:none!important}";
    document.head.append(s);
  });
});

for (const [route, card, subject] of [
  ["entertainment", 'article[aria-label="Achievement unlocked"]', "achievement"],
  ["entertainment", 'article[aria-label="Mixtape: Summer \'09"]', "mixtape"],
]) {
  for (const scheme of ["light", "dark"]) {
    await useTheme(scheme);
    await page.goto(`${base}/${route}`, { waitUntil: "networkidle" });
    await page.addScriptTag({ content: `(${HELPERS})()` });

    const data = await page.evaluate(({ selector }) => {
      const root = document.querySelector(selector);
      if (!root) return null;
      const { read, over, painted } = window.__paint;
      const out = [];
      const measure = (el, name) => {
        const self = painted(el);
        if (!self) return;
        const cs = getComputedStyle(el);
        const ink = read(cs.color);
        const inkPainted = over([ink[0], ink[1], ink[2], ink[3] * Number(cs.opacity)], self);
        out.push({ name, self, inkPainted, inkToken: cs.color, alpha: read(cs.backgroundColor)[3] });
      };
      // Gold surfaces in these two cards: the trophy tile, the +50G badge, the label.
      const tile = root.querySelector(".ent-ink span.relative");
      if (tile) measure(tile, "trophy tile");
      const badge = [...root.querySelectorAll(".ent-ink span")].find((s) => /^\+50G$/.test(s.textContent.trim()));
      if (badge) measure(badge, "+50G badge");
      const label = root.querySelector(".ent-ink > div.rounded-lg");
      if (label) measure(label, "cassette label");
      return out;
    }, { selector: card });

    if (!data || !data.length) {
      ok(`B · ${subject} gold surfaces (${scheme})`, false, "no gold surface found");
      continue;
    }
    for (const d of data) {
      const { h, s, l } = hsl(d.self);
      const cr = contrast(d.self.slice(0, 3), d.inkPainted.slice(0, 3));
      const solid = d.alpha === 1;
      const yellow = h >= 35 && h <= 65 && s > 55;
      const pass = solid && yellow && cr >= 7;
      ok(
        `B · ${subject} · ${d.name} (${scheme})`,
        pass,
        `${Math.round(h)}° ${Math.round(s)}% ${Math.round(l)}% ` +
          `rgb(${d.self.slice(0, 3).map(Math.round).join(",")}) alpha ${d.alpha} ` +
          `ink ${d.inkToken} ${cr.toFixed(2)}:1`
      );
    }
  }
}

const pass = results.filter((r) => r.pass).length;
console.log(`\n${pass}/${results.length} passed\n`);
for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}\n      ${r.detail}`);

await browser.close();
process.exit(pass === results.length ? 0 : 1);
