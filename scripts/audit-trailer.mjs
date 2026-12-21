// Does the trailer card keep working once it starts playing?
//
// A still screenshot cannot answer that. The card stages itself: on play the title
// bar and the big centre button fade out, the letterbox bars slide in, and the photo
// pushes to 1.06. Three separate defects lived in that transition, and all three were
// invisible in a screenshot of the idle card:
//
//   1. The bottom control row carried
//      `bg-[linear-gradient(to_top,var(--fx-scrim),transparent)]`. A stylesheet rule
//      meant for decorative layers matched `class*="fx-scrim"`, which that utility
//      contains, so the whole row was `pointer-events: none` — play/pause, time and
//      scrubber were dead from the first frame while still looking alive.
//   2. The faded centre button kept `pointer-events: auto` at `opacity: 0`: an
//      invisible 80×80 target in the middle of the film, eating the tap.
//   3. On a touch profile the chrome was hidden by a reveal that only `@media
//      (hover: hover)` can undo, so playback could not be stopped at all.
//
// So this asserts the invariant rather than the appearance:
//   A. while playing, a pause control is visible AND receives its own press;
//   B. a control that has faded out is not in the pointer path;
//   C. the elapsed time stays readable;
//   D. the painted title, eyebrow and badge clear the centre circle at every width;
//   E. no in-card control anywhere is switched off by a scrim substring match.
//
// A is checked on a mouse profile and on a touch profile, because the third defect
// only exists on one of them.
import { chromium } from "playwright";

const base = process.argv?.[2] ?? "http://localhost:3000";
const CARD = "article[aria-label='Trailer: Neon Rain']";
const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const browser = await chromium.launch();

const hitTest = (locator) =>
  locator.evaluate((node) => {
    const r = node.getBoundingClientRect();
    const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const cs = getComputedStyle(node);
    return {
      opacity: Number(cs.opacity).toFixed(2),
      visibility: cs.visibility,
      pointerEvents: cs.pointerEvents,
      visible: cs.visibility !== "hidden" && Number(cs.opacity) > 0.05,
      received: !!at && (at === node || node.contains(at)),
    };
  });

// ---------------------------------------------------------------- A, B, C
for (const profile of [
  { name: "mouse", viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false },
  { name: "touch", viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
]) {
  const ctx = await browser.newContext(profile);
  const page = await ctx.newPage();
  await page.goto(`${base}/entertainment`, { waitUntil: "networkidle" });
  const card = page.locator(CARD);
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);

  await card.locator(".ent-bigplay").click();
  await page.waitForTimeout(1500);
  if (!profile.hasTouch) {
    await page.mouse.move(4, 4); // let any hover reveal lapse, as a real reader's would
    await page.waitForTimeout(700);
  }

  const pause = await hitTest(card.locator("button[aria-label='Pause']"));
  ok(`${profile.name}: pause is visible and takes its own press`, pause.visible && pause.received, JSON.stringify(pause));

  const big = await hitTest(card.locator(".ent-bigplay"));
  ok(`${profile.name}: the faded centre button is out of the pointer path`, !big.visible && !big.received, JSON.stringify(big));

  const top = await hitTest(card.locator(".ent-chrome:not(.ent-chrome-bottom)"));
  ok(`${profile.name}: the faded title bar is out of the pointer path`, !top.visible && !top.received, JSON.stringify(top));

  const time = await card.evaluate((el) => {
    const span = el.querySelector(".ent-chrome-bottom span");
    const cs = getComputedStyle(span);
    return { opacity: Number(cs.opacity).toFixed(2), visibility: cs.visibility, w: Math.round(span.getBoundingClientRect().width) };
  });
  ok(`${profile.name}: elapsed time stays readable`, time.visibility !== "hidden" && Number(time.opacity) > 0.05 && time.w > 20, JSON.stringify(time));

  // and the press it advertises must actually stop the film
  await card.locator("button[aria-label='Pause']").click();
  await page.waitForTimeout(500);
  const stopped = await card.evaluate((el) => el.querySelector("[data-playing]")?.getAttribute("data-playing"));
  ok(`${profile.name}: pressing pause stops playback`, stopped === "false", `data-playing=${stopped}`);

  await ctx.close();
}

// -------------------------------------------------------------------- D
// Measure the text and the badge against the circle. The containing bar spans the
// whole card and overlaps the button by design; only glyphs under the disc count.
for (const width of [320, 390, 768, 1440]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/entertainment`, { waitUntil: "networkidle" });
  const card = page.locator(CARD);
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);

  const clash = await card.evaluate((el) => {
    const btn = el.querySelector(".ent-bigplay").getBoundingClientRect();
    const cx = btn.left + btn.width / 2;
    const cy = btn.top + btn.height / 2;
    const r = btn.width / 2;
    const into = (node) => {
      if (!node) return 0;
      const a = node.getBoundingClientRect();
      if (!a.width || !a.height) return 0;
      const px = Math.min(Math.max(cx, a.left), a.right);
      const py = Math.min(Math.max(cy, a.top), a.bottom);
      return Math.max(0, Math.round(r - Math.hypot(cx - px, cy - py)));
    };
    const top = el.querySelector(".ent-chrome:not(.ent-chrome-bottom)");
    return {
      title: into(top.querySelector("p.text-title-3-semibold")),
      eyebrow: into(top.querySelector("p.text-caption-1-semibold")),
      badge: into(top.querySelector("span")),
      cardW: Math.round(el.getBoundingClientRect().width),
      cardH: Math.round(el.getBoundingClientRect().height),
    };
  });
  ok(
    `title clears the centre circle at ${width}`,
    clash.title === 0 && clash.eyebrow === 0 && clash.badge === 0,
    JSON.stringify(clash),
  );
  await ctx.close();
}

// ------------------------------------------------------------------- E
// A centred control must stay centred while it is pressed.
//
// The centre button is centred by `-translate-x-1/2 -translate-y-1/2`, which Tailwind v4
// writes into the `translate` property. Its press rule then set
// `transform: translate(-50%, -50%) scale(0.9)`, so the offset applied twice and the disc
// jumped 40px left and 40px up under the pointer. The box stayed inside the card, so
// nothing else caught it. Measured against the card centre, not against its own box.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/entertainment`, { waitUntil: "networkidle" });
  const card = page.locator(CARD);
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);

  const offset = () =>
    card.evaluate((el) => {
      const b = el.querySelector(".ent-bigplay");
      const c = el.getBoundingClientRect();
      const r = b.getBoundingClientRect();
      return {
        x: +(r.left + r.width / 2 - (c.left + c.width / 2)).toFixed(1),
        y: +(r.top + r.height / 2 - (c.top + c.height / 2)).toFixed(1),
        w: +r.width.toFixed(1),
      };
    });

  const rest = await offset();
  const box = await card.locator(".ent-bigplay").boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(260);
  const held = await offset();
  await page.mouse.up();
  await page.waitForTimeout(400);
  const released = await offset();

  ok(
    "centre button does not shift while pressed",
    Math.abs(held.x - rest.x) <= 1 && Math.abs(held.y - rest.y) <= 1,
    `rest ${rest.x}/${rest.y} → held ${held.x}/${held.y}`,
  );
  ok(
    "centre button still scales on press",
    held.w < rest.w - 2,
    `${rest.w}px → ${held.w}px`,
  );
  ok(
    "centre button returns to centre after release",
    Math.abs(released.x - rest.x) <= 1 && Math.abs(released.y - rest.y) <= 1,
    `${released.x}/${released.y}`,
  );
  await ctx.close();
}

// -------------------------------------------------------------------- F
// The class of bug, not the instance: a token reference inside a utility must never
// switch a real control off.
const ROUTES = ["/cards","/shopping","/crm","/education","/entertainment","/finance","/food","/health","/lifestyle","/maps","/music","/news","/photo","/productivity","/social","/travel","/utilities"];
const SEL = 'a[href], button, input, select, textarea, [role="button"], [role="radio"], [role="checkbox"], [tabindex]:not([tabindex="-1"])';
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const trapped = [];
  for (const route of ROUTES) {
    await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
    const found = await page.evaluate((sel) => {
      const out = [];
      for (const el of document.querySelectorAll("[class]")) {
        if (!/(fx-scrim|lf-veil|tr-scrim|ent-scrim)/.test(el.getAttribute("class") || "")) continue;
        if (getComputedStyle(el).pointerEvents !== "none") continue;
        const dead = [...el.querySelectorAll(sel)].filter((c) => {
          const cs = getComputedStyle(c);
          return cs.pointerEvents === "none" && cs.display !== "none" && cs.visibility !== "hidden";
        });
        if (dead.length) out.push({ cls: (el.getAttribute("class") || "").slice(0, 70), n: dead.length });
      }
      return out;
    }, SEL);
    for (const f of found) trapped.push(`${route} [${f.cls}] kills ${f.n}`);
  }
  await page.close();
  ok("no control is switched off by a scrim substring match", trapped.length === 0, trapped.join(" | ") || "none across 17 routes");
}

await browser.close();
for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.detail ? "  — " + r.detail : ""}`);
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exitCode = 1;
