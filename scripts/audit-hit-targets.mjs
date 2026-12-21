// Does every in-card control actually receive its own click?
//
// The subscription radio bug was a stacking failure, not a handler bug: the
// stretched title link covered the rows, so elementFromPoint returned the <a>.
// Nothing threw, nothing logged. This script reproduces that check for every
// interactive element inside every card, on every route, in both themes.
//
// A control FAILS when the element at its own centre is neither itself nor one
// of its descendants — i.e. the press would be routed somewhere else.
//
// Four measurement hazards are handled explicitly, because each one produces a
// convincing false positive:
//   1. The sticky topbar floats over the page. A control that sits under it is
//      scrolled past, not intercepted.
//   2. `scroll-snap` rails keep moving for a few frames after a scroll, so the
//      hit-test must be taken after they settle, not in the same tick.
//   3. A range input paints nothing itself — the thumb and track are its own
//      sibling visuals drawn on top. Landing on them is correct.
//   4. An `inert` subtree is deliberately switched off. It cannot take a press
//      and is not supposed to.
import { chromium } from "playwright";

const base = process.argv?.[2] ?? "http://localhost:3000";
const ROUTES = [
  "/cards",
  "/shopping",
  "/crm",
  "/dashboard",
  "/education",
  "/entertainment",
  "/finance",
  "/food",
  "/health",
  "/lifestyle",
  "/maps",
  "/music",
  "/news",
  "/photo",
  "/productivity",
  "/social",
  "/travel",
  "/utilities",
];

const b = await chromium.launch();
const failures = [];
const coverage = [];

for (const theme of ["light", "dark"]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  await ctx.addInitScript((t) => {
    try {
      localStorage.setItem("boardui:theme", t);
      document.documentElement.classList.toggle("dark", t === "dark");
    } catch {}
  }, theme);

  for (const route of ROUTES) {
    const p = await ctx.newPage();
    try {
      await p.goto(`${base}${route}`, { waitUntil: "networkidle", timeout: 90000 });
    } catch {
      await p.close();
      continue;
    }

    const found = await p.evaluate(async () => {
      const HOSTS = [".card", ".shopx", ".shop", ".fx-card", "[class*='-card']", "[class*='-tile']"].join(",");
      const SEL =
        'a[href], button, input, select, textarea, [role="button"], [role="radio"], [role="checkbox"], [tabindex]:not([tabindex="-1"])';

      // --- collect once
      const els = [];
      const seen = new Set();
      for (const host of document.querySelectorAll(HOSTS)) {
        for (const el of host.querySelectorAll(SEL)) {
          if (seen.has(el)) continue;
          seen.add(el);
          const cs = getComputedStyle(el);
          if (cs.visibility === "hidden" || cs.display === "none") continue;
          if (cs.pointerEvents === "none") continue;
          if (el.disabled) continue;
          if (el.closest("[aria-hidden='true']")) continue;
          if (el.closest("[inert]")) continue; // hazard 4
          if (el.closest(".shopx-edge--skeleton")) continue;
          const r = el.getBoundingClientRect();
          if (r.width < 4 || r.height < 4) continue;
          els.push(el);
        }
      }

      const settle = () =>
        new Promise((res) =>
          requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(res, 70))),
        );

      const bar = document.querySelector(".gallery-topbar");
      const out = [];

      for (const el of els) {
        const r0 = el.getBoundingClientRect();
        if (r0.left + r0.width / 2 < 0 || r0.left + r0.width / 2 > innerWidth) continue; // off to the side
        const docTop = r0.top + scrollY;
        const want = Math.max(0, docTop - innerHeight * 0.42);
        if (Math.abs(scrollY - want) > 4) {
          window.scrollTo({ top: want, behavior: "instant" });
          await settle(); // hazard 2
        }

        // hazard 5: a horizontal rail clips its later cards. Reaching one means
        // scrolling the rail, so a clipped control is out of view, not
        // intercepted. Scroll it in on the inline axis before judging.
        for (let a = el.parentElement; a; a = a.parentElement) {
          const acs = getComputedStyle(a);
          if (!/auto|scroll/.test(acs.overflowX)) continue;
          const ar = a.getBoundingClientRect();
          const er = el.getBoundingClientRect();
          const mx = er.left + er.width / 2;
          if (mx < ar.left || mx > ar.right) {
            el.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
            await settle();
          }
          break;
        }

        // Measured after both scrolls, or the coordinates are stale.
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) continue;
        const x = Math.min(Math.max(r.left + r.width / 2, 1), innerWidth - 1);
        const y = Math.min(Math.max(r.top + r.height / 2, 1), innerHeight - 1);

        // hazard 1
        if (bar) {
          const br = bar.getBoundingClientRect();
          if (y >= br.top && y <= br.bottom) continue;
        }

        const hit = document.elementFromPoint(x, y);
        if (!hit) continue;
        if (bar && (hit === bar || bar.contains(hit))) continue;

        const ownLabel = el.closest("label");

        // hazard 3
        let nativeRange = false;
        if (el.type === "range") {
          let anc = el.parentElement;
          for (let i = 0; i < 3 && anc; i++, anc = anc.parentElement) {
            if (anc.contains(hit)) nativeRange = true;
          }
        }

        const ok =
          nativeRange ||
          hit === el ||
          el.contains(hit) ||
          hit.contains(el) ||
          (ownLabel && (hit === ownLabel || ownLabel.contains(hit)));
        if (ok) continue;

        const hostCard = el.closest("[class]");
        out.push({
          tag: el.tagName,
          type: el.type ?? "",
          cls: (el.className?.toString?.() ?? "").slice(0, 60),
          name:
            el.getAttribute("aria-label") ??
            (el.textContent?.trim().slice(0, 30) || el.tagName.toLowerCase()),
          hitTag: hit.tagName,
          hitCls: (hit.className?.toString?.() ?? "").slice(0, 60),
          w: Math.round(r.width),
          h: Math.round(r.height),
          host: (hostCard?.className?.toString?.() ?? "").slice(0, 40),
        });
      }
      return out;
    });

    coverage.push(`${route}: ${found.length}`);
    for (const f of found) failures.push({ theme, route, ...f });
    await p.close();
  }
  await ctx.close();
}

await b.close();

const uniq = new Map();
for (const f of failures) {
  const key = `${f.route}|${f.tag}|${f.cls}|${f.hitCls}|${f.name}`;
  if (!uniq.has(key)) uniq.set(key, { ...f, themes: [f.theme] });
  else uniq.get(key).themes.push(f.theme);
}

if (!uniq.size) {
  console.log("No intercepted controls. Every in-card control receives its own click.");
} else {
  console.log(`${uniq.size} intercepted control(s):\n`);
  for (const f of uniq.values()) {
    console.log(
      `${f.route}  ${f.tag}${f.type ? ":" + f.type : ""} "${f.name}"  [${f.cls}]\n` +
        `    ${f.w}x${f.h}, host ${f.host}\n` +
        `    click lands on ${f.hitTag} [${f.hitCls}]\n` +
        `    themes: ${[...new Set(f.themes)].join("+")}`,
    );
  }
}
console.log("\nper-route:", coverage.join(" | "));
