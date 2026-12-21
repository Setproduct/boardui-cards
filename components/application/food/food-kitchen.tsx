"use client";

import { useEffect, useState } from "react";
import { RiArrowLeftLine } from "@/components/foundations/icons/remix/RiArrowLeftLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBookmarkFill } from "@/components/foundations/icons/remix/RiBookmarkFill";
import { RiBookmarkLine } from "@/components/foundations/icons/remix/RiBookmarkLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiFireLine } from "@/components/foundations/icons/remix/RiFireLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRestartLine } from "@/components/foundations/icons/remix/RiRestartLine";
import { RiTimerLine } from "@/components/foundations/icons/remix/RiTimerLine";
import { RiUserLine } from "@/components/foundations/icons/remix/RiUserLine";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Photo, vars } from "@/components/application/gallery/fx-kit";
import { FOCUS, FOOD, Steam, Stepper, at, mmss, money, useCount } from "./food-kit";
import { Img } from "@/components/foundations/image/img";

/* 42 — Recipe hero, 16:9. Staging: the ingredient flat-lay is the stage, and the copy
   sits in the calm half; "Save" bookmarks with a squash and a ribbon drop. */
export function RecipeHero() {
  const [saved, setSaved] = useState(false);
  return (
    <FxCard label="Recipe: weeknight pomodoro" className="relative flex aspect-auto min-h-[24rem] w-full items-center sm:aspect-video">
      <Photo src={FOOD.ingredients} alt="Tomatoes, garlic, basil, olive oil and pasta on white marble" />
      <div className="fx-glass-solid relative m-4 max-w-sm rounded-3xl p-5 sm:m-8">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Weeknight · vegetarian</p>
        <h3 className="mt-1 text-title-1-bold text-balance text-text-primary">20-minute pomodoro</h3>
        <dl className="mt-3 flex gap-4 text-text-primary">
          {[{ k: "Time", v: "20 min", i: RiTimerLine }, { k: "Serves", v: "4", i: RiUserLine }, { k: "Level", v: "Easy", i: RiFireLine }].map((x) => (
            <div key={x.k} className="flex items-center gap-1.5">
              <x.i className="size-4 text-foreground-icon-tertiary" aria-hidden />
              <dt className="sr-only">{x.k}</dt><dd className="text-body-2-semibold">{x.v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex gap-2">
          <Button className="fx-cta flex-1" trailingIcon={RiArrowRightLine}>Start cooking</Button>
          <Button variant="secondary" iconOnly aria-pressed={saved} aria-label={saved ? "Saved" : "Save recipe"} leadingIcon={saved ? RiBookmarkFill : RiBookmarkLine} className={cx(saved && "fd-boing")} key={String(saved)} onClick={() => setSaved((v) => !v)} />
        </div>
      </div>
    </FxCard>
  );
}

/* 43 — Serving scaler. Follow-through: quantities don't jump — every line re-drops
   on its own beat so the eye can follow which ones changed. */
const BASE = [
  { k: "Spaghetti", q: 400, u: "g" },
  { k: "San Marzano tomatoes", q: 800, u: "g" },
  { k: "Garlic cloves", q: 4, u: "" },
  { k: "Olive oil", q: 60, u: "ml" },
  { k: "Basil leaves", q: 12, u: "" },
];

export function ServingScaler() {
  const [serves, setServes] = useState(4);
  const f = serves / 4;
  return (
    <FxCard label="Ingredients, scaled by servings" className="flex flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-title-3-semibold text-text-primary">Ingredients</h3>
        <Stepper label="Servings" value={serves} onChange={setServes} min={1} max={12} format={(v) => `${v} srv`} />
      </div>
      <ul className="mt-3 divide-y divide-separator-border">
        {BASE.map((b, i) => {
          const q = b.u ? Math.round(b.q * f) : Math.max(1, Math.round(b.q * f));
          return (
            <li key={b.k} className="flex items-baseline justify-between py-2 text-body-2-medium">
              <span className="text-text-secondary">{b.k}</span>
              <span key={q} className="fd-drop text-text-primary tabular-nums" style={{ animationDelay: `${i * 40}ms` }}>{q}{b.u ? ` ${b.u}` : ""}</span>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 44 — Cook mode, step-by-step 4:5. Pose to pose: steps slide horizontally between
   poses; progress dots stretch into a pill for the current step. */
const STEPS = [
  { t: "Boil", d: "Bring a big pot of well-salted water to a rolling boil.", min: 0 },
  { t: "Sizzle", d: "Warm the oil and gently fry sliced garlic until just golden.", min: 2 },
  { t: "Simmer", d: "Crush in the tomatoes and simmer while the pasta cooks.", min: 10 },
  { t: "Toss", d: "Toss pasta in the sauce with a splash of starchy water and basil.", min: 1 },
];

export function CookMode() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const go = (d: number) => { setDir(d > 0 ? "next" : "prev"); setI((v) => v + d); };
  const s = STEPS[i];
  return (
    <FxCard label="Cook mode" className="flex aspect-[4/5] w-full flex-col p-3">
      <div className="relative aspect-[4/3] shrink-0 overflow-hidden rounded-2xl">
        <Photo src={FOOD.pasta} alt="Tagliatelle in tomato sauce" />
        {i === 2 ? <Steam className="start-[35%] top-[10%] h-[50%] w-[30%]" /> : null}
        <span className="fx-glass-solid absolute start-3 top-3 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary tabular-nums">Step {i + 1} of {STEPS.length}</span>
      </div>
      <div className="flex flex-1 flex-col p-2 pt-4">
        <div key={i} className="fd-step" data-dir={dir} aria-live="polite">
          <h3 className="text-title-2-bold text-text-primary">{s.t}</h3>
          <p className="mt-1 text-body-regular text-text-secondary">{s.d}</p>
          {s.min ? <p className="mt-2 flex items-center gap-1 text-caption-1-semibold text-text-tertiary"><RiTimerLine className="size-4" aria-hidden />{s.min} min</p> : null}
        </div>
        <div className="mt-auto flex items-center justify-between">
          <div className="flex gap-1" aria-hidden>
            {STEPS.map((_, k) => <span key={k} className={cx("fd-dot h-1.5 rounded-full", k === i ? "w-6 bg-text-primary" : "w-1.5 bg-separator-border")} />)}
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" iconOnly leadingIcon={RiArrowLeftLine} aria-label="Previous step" disabled={i === 0} onClick={() => go(-1)} />
            <Button iconOnly leadingIcon={i === STEPS.length - 1 ? RiCheckLine : RiArrowRightLine} aria-label={i === STEPS.length - 1 ? "Done" : "Next step"} onClick={() => (i === STEPS.length - 1 ? (setDir("prev"), setI(0)) : go(1))} />
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 45 — Kitchen timers. Timing + exaggeration: three timers run in parallel; when one
   finishes it rings — a hard wobble — until you tap it. */
type T = { k: string; total: number; left: number; run: boolean };

export function KitchenTimers() {
  const [timers, setTimers] = useState<T[]>([
    { k: "Pasta", total: 540, left: 412, run: false },
    { k: "Sauce", total: 600, left: 600, run: false },
    { k: "Garlic bread", total: 8, left: 8, run: false },
  ]);
  const anyRun = timers.some((t) => t.run);
  useEffect(() => {
    if (!anyRun) return;
    const id = setInterval(() => setTimers((v) => v.map((t) => (t.run ? { ...t, left: Math.max(0, t.left - 1), run: t.left > 1 } : t))), 1000);
    return () => clearInterval(id);
  }, [anyRun]);
  const toggle = (k: string) => setTimers((v) => v.map((t) => (t.k === k ? (t.left === 0 ? { ...t, left: t.total, run: false } : { ...t, run: !t.run }) : t)));
  return (
    <FxCard label="Kitchen timers" className="flex flex-col p-5">
      <h3 className="text-title-3-semibold text-text-primary">Timers</h3>
      <ul className="mt-3 grid gap-2">
        {timers.map((t) => {
          const done = t.left === 0;
          return (
            <li key={t.k} className={cx("relative flex items-center gap-3 overflow-hidden rounded-2xl border p-3", done ? "fd-ring border-border-error-default" : "border-border-button-default")}>
              <span className="fd-linear absolute inset-y-0 start-0 origin-left bg-background-secondary-default" style={{ width: "100%", transform: `scaleX(${1 - t.left / t.total})` }} aria-hidden />
              <span className="relative flex-1 text-body-2-semibold text-text-primary">{t.k}</span>
              <span className={cx("relative text-headline-bold tabular-nums", done ? "text-text-error-primary" : "text-text-primary")} role="timer">{done ? "Done!" : mmss(t.left)}</span>
              <Button size="small" variant={done ? "danger" : "secondary"} iconOnly leadingIcon={done ? RiRestartLine : t.run ? RiPauseFill : RiPlayFill} aria-label={done ? `Reset ${t.k}` : t.run ? `Pause ${t.k}` : `Start ${t.k}`} onClick={() => toggle(t.k)} className="relative" />
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 46 — Meal plan week. Arcs: dragging isn't needed — tap a day and the recipe card
   swings into it on an arc; the week strip keeps its rhythm. */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MEALS = [
  { k: "Poke bowl", img: FOOD.poke },
  { k: "Pomodoro", img: FOOD.pasta },
  { k: "Ramen", img: FOOD.ramen },
  { k: "Greek salad", img: FOOD.salad },
  { k: "Tacos", img: FOOD.tacos },
  { k: "Steak night", img: FOOD.steak },
  { k: "Pizza", img: FOOD.pizza },
];

export function MealPlan() {
  const [plan, setPlan] = useState<(number | null)[]>([0, 1, null, 3, null, 5, null]);
  const [pick, setPick] = useState(2);
  const set = (d: number) => setPlan((p) => p.map((v, k) => (k === d ? (v === pick ? null : pick) : v)));
  const filled = plan.filter((v) => v !== null).length;
  return (
    <FxCard label="This week’s meal plan" className="flex flex-col p-5" lift={false}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-title-3-semibold text-text-primary">Meal plan</h3>
        <p className="text-body-2-medium text-text-tertiary tabular-nums">{filled}/7 dinners</p>
      </div>
      <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1" role="radiogroup" aria-label="Recipe to place">
        {MEALS.map((m, k) => (
          <button key={m.k} type="button" role="radio" aria-checked={k === pick} onClick={() => setPick(k)} className={cx("fd-press flex shrink-0 items-center gap-1.5 rounded-full border py-1 pe-2.5 ps-1 text-caption-1-semibold", FOCUS, k === pick ? "border-text-primary text-text-primary" : "border-border-button-default text-text-secondary")}>
            <Img src={m.img} alt="" className="size-5 rounded-full object-cover" />{m.k}
          </button>
        ))}
      </div>
      <ol className="mt-3 grid grid-cols-7 gap-1.5">
        {DAYS.map((d, k) => {
          const m = plan[k] !== null ? MEALS[plan[k]!] : null;
          return (
            <li key={d}>
              <button type="button" onClick={() => set(k)} aria-label={`${d}: ${m ? m.k : "empty"}. Place ${MEALS[pick].k}`} className={cx("flex w-full flex-col items-center gap-1 rounded-xl p-1", FOCUS)}>
                <span className="text-caption-2-semibold text-text-tertiary">{d}</span>
                <span className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-dashed border-separator-border bg-background-secondary-default">
                  {m ? <Img key={`${k}${plan[k]}`} src={m.img} alt="" className="fd-arc absolute inset-0 size-full object-cover" /> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </FxCard>
  );
}

/* 47 — Grocery list. Squash & stretch: the check box squashes as it's ticked, the
   strike sweeps across, and done items sink to the bottom on a spring. */
const GROCERIES = ["Sourdough loaf", "Burrata", "Cherry tomatoes", "Basil", "Lemons", "Oat milk"];

export function GroceryList() {
  const [done, setDone] = useState<string[]>(["Basil"]);
  const ordered = [...GROCERIES].sort((a, b) => Number(done.includes(a)) - Number(done.includes(b)));
  return (
    <FxCard label="Grocery list" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <h3 className="text-title-3-semibold text-text-primary">Groceries</h3>
        <p className="text-body-2-medium text-text-tertiary tabular-nums">{done.length}/{GROCERIES.length}</p>
      </div>
      <ul className="relative mt-3" style={{ height: GROCERIES.length * 40 }}>
        {ordered.map((g) => {
          const on = done.includes(g);
          const row = ordered.indexOf(g);
          return (
            <li key={g} className="fd-sink absolute inset-x-0 h-10" style={{ transform: `translateY(${row * 40}px)` }}>
              <button type="button" role="checkbox" aria-checked={on} onClick={() => setDone((v) => (on ? v.filter((x) => x !== g) : [...v, g]))} data-checked={on} className={cx("fx-check flex h-full w-full items-center gap-3 rounded-lg px-1 text-start", FOCUS)}>
                <span className={cx("fx-check-box grid size-5 shrink-0 place-items-center rounded-md border-2", on ? "border-text-primary bg-text-primary" : "border-border-checkbox-default")}>
                  <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden><path d="M3 8.5l3 3 7-7" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark stroke-background-primary-default" /></svg>
                </span>
                <span className={cx("fx-strike text-body-2-medium", on ? "text-text-tertiary" : "text-text-primary")}>{g}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 48 — Bake countdown, 4:5. Timing (linear) + secondary action: the oven glow
   breathes as the loaf bakes; the crust colour deepens with progress. */
export function BakeTimer() {
  return (
    <FxCard label="Sourdough bake" className="flex aspect-[4/5] w-full flex-col p-3">
      {(play) => <BakeBody play={play} />}
    </FxCard>
  );
}

function BakeBody({ play }: { play: boolean }) {
  const TOTAL = 45 * 60;
  const [left, setLeft] = useState(TOTAL - 27 * 60);
  const [run, setRun] = useState(true);
  useEffect(() => {
    if (!play || !run) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [play, run]);
  const p = 1 - left / TOTAL;
  return (
    <>
      <Photo src={FOOD.sourdough} alt="A rustic sourdough loaf on linen" />
      <div className="fd-oven pointer-events-none absolute inset-0" style={vars({ "--p": p })} aria-hidden />
      <span className="fx-glass-solid relative w-fit rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Lid off · 230°C</span>
      <div className="fx-glass-solid relative mt-auto rounded-2xl p-4">
        <div className="flex items-baseline justify-between">
          <h3 className="text-headline-semibold text-text-primary">Country sourdough</h3>
          <p className="text-title-3-bold text-text-primary tabular-nums" role="timer">{mmss(left)}</p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-background-tertiary-default">
          <div className="fd-linear h-full origin-left rounded-full bg-chart-8" style={{ transform: `scaleX(${p})` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-caption-1-medium text-text-tertiary">
          <span>{p < 0.45 ? "Lid on · steam" : p < 0.9 ? "Lid off · browning" : "Almost there"}</span>
          <Button size="small" variant="secondary" leadingIcon={run ? RiPauseFill : RiPlayFill} onClick={() => setRun((v) => !v)}>{run ? "Pause" : "Resume"}</Button>
        </div>
      </div>
    </>
  );
}

/* 49 — Chef profile, 3:4. Overlapping action: the portrait settles, then name, then
   the signature-dish thumbnails fan in behind. */
export function ChefProfile() {
  const [follow, setFollow] = useState(false);
  const followers = useCount(48200 + (follow ? 1 : 0), true, 900);
  return (
    <FxCard label="Chef Amara Okafor" className="flex aspect-[3/4] w-full flex-col p-3">
      <Photo src={FOOD.chef} alt="A smiling chef holding a plated dish" />
      <div className="fx-glass-solid relative mt-auto rounded-2xl p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="ent-rise text-title-3-semibold text-text-primary" style={at(0)}>Amara Okafor</h3>
            <p className="ent-rise text-caption-1-medium text-text-tertiary" style={at(1)}>Head chef · Lume · 142 recipes</p>
          </div>
          <Button size="small" variant={follow ? "secondary" : "primary"} leadingIcon={follow ? RiCheckLine : undefined} onClick={() => setFollow((v) => !v)}>{follow ? "Following" : "Follow"}</Button>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="fx-fan-host flex">
            <span className="fx-fan flex">
              {[FOOD.steak, FOOD.salad, FOOD.cake, FOOD.toast].map((src, i) => (
                <Img key={src} src={src} alt="" className={cx("size-9 rounded-xl object-cover ring-2 ring-background-primary-default", i > 0 && "-ms-3")} style={vars({ "--i": i, "--arc": [0, 5, 5, 0][i], "--tilt": [-8, -3, 3, 8][i] })} />
              ))}
            </span>
          </div>
          <p className="text-body-2-semibold text-text-primary tabular-nums">{followers.toLocaleString("en-US")} <span className="text-caption-1-medium text-text-tertiary">followers</span></p>
        </div>
      </div>
    </FxCard>
  );
}

/* 50 — Cake order, 3:4. Solid drawing: tiers stack as real volumes; changing tiers
   rebuilds the cake top-down with a soft squash on each layer. */
const FLAVOURS = [
  { id: "Strawberry", c: "var(--color-pink-300)" },
  { id: "Pistachio", c: "var(--color-lime-300)" },
  { id: "Vanilla", c: "var(--color-yellow-200)" },
];

export function CakeOrder() {
  const [tiers, setTiers] = useState(2);
  const [fl, setFl] = useState(0);
  // `grid-cols-1` before the rows: without it the implicit column is `auto` and
  // grows to the headline's max-content width, past the card's rounded edge.
  return (
    <FxCard label="Custom cake order" className="grid w-full grid-cols-1 grid-rows-[auto_1fr]">
      <div className="relative aspect-[16/9]"><Photo src={FOOD.cake} alt="A strawberry cream layer cake on a stand" /></div>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-4 p-5">
        <div key={`${tiers}${fl}`} className="flex w-24 flex-col items-center" aria-hidden>
          {Array.from({ length: tiers }, (_, i) => (
            <i key={i} className="fd-tier fd-land block h-6 rounded-t-md" style={at(i, { width: `${50 + ((i + 1) / tiers) * 50}%`, background: FLAVOURS[fl].c })} />
          ))}
          <i className="block h-1.5 w-full rounded-full bg-text-primary" />
        </div>
        <div>
          <h3 className="text-headline-semibold text-text-primary">{tiers}-tier {FLAVOURS[fl].id.toLowerCase()} cake</h3>
          <p className="text-caption-1-medium text-text-tertiary">Serves {tiers * 12} · 3 days’ notice</p>
          <div role="radiogroup" aria-label="Flavour" className="mt-2 flex gap-1.5">
            {FLAVOURS.map((f, i) => (
              <button key={f.id} type="button" role="radio" aria-checked={i === fl} aria-label={f.id} onClick={() => setFl(i)} className={cx("fd-press grid size-8 place-items-center rounded-full border-2", FOCUS, i === fl ? "border-text-primary" : "border-transparent")}>
                <span className="size-6 rounded-full" style={{ background: f.c }} />
              </button>
            ))}
          </div>
          {/* The stepper and the price share one line and together are wider
              than the column at 320px, so the price was clipped to "$84.". The
              row wraps and the price gets `shrink-0` + `whitespace-nowrap`:
              a price is never the thing that should shrink. */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <Stepper label="Tiers" value={tiers} onChange={setTiers} min={1} max={4} format={(v) => `${v} tier${v > 1 ? "s" : ""}`} />
            <p key={tiers} className="fd-drop shrink-0 whitespace-nowrap text-headline-bold text-text-primary tabular-nums">{money(38 + (tiers - 1) * 46)}</p>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 51 — Gelato, 9:16. Squash & stretch + arcs: each scoop is thrown onto the cone on
   an arc and squashes as it lands; three max. */
const SCOOPS = [
  { id: "Pistachio", c: "var(--color-lime-200)" },
  { id: "Strawberry", c: "var(--color-pink-300)" },
  { id: "Fior di latte", c: "var(--color-neutral-100)" },
  { id: "Mango", c: "var(--color-yellow-300)" },
];

export function GelatoStack() {
  const [stack, setStack] = useState<number[]>([0]);
  return (
    <FxCard label="Build a gelato cone" className="flex aspect-[9/16] w-full flex-col p-3">
      <Photo src={FOOD.gelato} alt="Three pastel gelato cones against a blue sky" />
      <div className="relative mx-auto mt-auto flex w-20 flex-col-reverse items-center" aria-hidden>
        <i className="fd-cone" />
        {stack.map((s, i) => <i key={`${i}${s}`} className="fd-scoop" style={vars({ "--c": SCOOPS[s].c, "--i": i })} />)}
      </div>
      <div className="fx-glass-solid relative mt-3 rounded-2xl p-3">
        <div className="flex items-baseline justify-between">
          <h3 className="text-headline-semibold text-text-primary">Gelato · {stack.length} scoop{stack.length === 1 ? "" : "s"}</h3>
          <p key={stack.length} className="fd-drop text-body-2-bold text-text-primary tabular-nums">{money(3 + stack.length * 1.6)}</p>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {SCOOPS.map((s, i) => (
            <button key={s.id} type="button" disabled={stack.length >= 3} onClick={() => setStack((v) => [...v, i])} className={cx("fd-press flex items-center gap-1.5 rounded-full border border-border-button-default bg-background-primary-default px-2 py-1 text-caption-1-semibold text-text-secondary disabled:opacity-40", FOCUS)}>
              <span className="size-3 rounded-full ring-1 ring-separator-border" style={{ background: s.c }} aria-hidden />{s.id}
            </button>
          ))}
        </div>
        <Button size="small" variant="ghost" className="mt-1.5" leadingIcon={RiRestartLine} onClick={() => setStack([])}>Start over</Button>
      </div>
    </FxCard>
  );
}

/* 52 — Doneness, 3:2. Slow in / out: the cross-section colour eases between key
   temperatures; the thermometer needle settles with a little lag. */
const DONENESS = [
  { k: "Rare", t: 52, c: "var(--color-red-400)" },
  { k: "Medium rare", t: 57, c: "var(--color-pink-400)" },
  { k: "Medium", t: 63, c: "var(--color-pink-300)" },
  { k: "Well done", t: 71, c: "var(--color-orange-300)" },
];

export function SteakDoneness() {
  const [i, setI] = useState(1);
  const d = DONENESS[i];
  return (
    <FxCard label="Steak doneness guide" className="grid w-full sm:grid-cols-2">
      <div className="relative aspect-[3/2] sm:aspect-auto"><Photo src={FOOD.steak} alt="Sliced medium-rare steak with vegetables" /></div>
      <div className="flex flex-col p-5">
        <h3 className="text-title-3-semibold text-text-primary">How do you like it?</h3>
        <div className="mt-4 flex items-center gap-4">
          <span className="relative h-12 w-24 overflow-hidden rounded-[45%] border-4 border-orange-800 transition-[background-color] duration-700" style={{ background: d.c, transitionTimingFunction: "var(--fx-in-out)" }} aria-hidden />
          <div>
            <p key={d.t} className="fd-drop text-title-1-bold text-text-primary tabular-nums">{d.t}°C</p>
            <p className="text-caption-1-medium text-text-tertiary">Pull at {d.t - 3}°C, rest 5 min</p>
          </div>
        </div>
        <div role="radiogroup" aria-label="Doneness" className="mt-4 grid grid-cols-2 gap-1.5">
          {DONENESS.map((x, k) => (
            <button key={x.k} type="button" role="radio" aria-checked={k === i} onClick={() => setI(k)} className={cx("fd-press rounded-xl py-2 text-caption-1-semibold", FOCUS, k === i ? "bg-text-primary text-background-primary-default" : "bg-background-secondary-default text-text-secondary")}>{x.k}</button>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 53 — Bake sale stats, wide. Exaggeration: the headline number counts up and
   punches past its size; the weekly bars overshoot then settle. */
const WEEK = [42, 58, 51, 77, 96, 128, 110];

export function BakeryStats() {
  return (
    <FxCard label="Donut sales this week" className="grid w-full gap-5 p-5 md:grid-cols-[auto_1fr]" lift={false}>
      {(play) => <StatsBody play={play} />}
    </FxCard>
  );
}

function StatsBody({ play }: { play: boolean }) {
  const total = useCount(WEEK.reduce((a, b) => a + b, 0), play);
  const max = Math.max(...WEEK);
  return (
    <>
      <div className="flex items-center gap-4">
        <Img src={FOOD.donuts} alt="" className="size-20 rounded-2xl object-cover" />
        <div>
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Donuts sold · this week</p>
          <p className={cx("text-display-3-bold leading-none text-text-primary tabular-nums", play && "ent-pop")}>{total}</p>
          <p className="mt-1 text-body-2-semibold text-chart-7">+23% vs last week</p>
        </div>
      </div>
      <div className="flex h-32 items-end gap-2" role="img" aria-label={`Daily sales: ${WEEK.join(", ")}`}>
        {WEEK.map((v, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center gap-1">
            <div className="flex w-full flex-1 items-end">
              <div className={cx("fx-bar-y w-full rounded-t-lg", i === 5 ? "bg-chart-3" : "bg-background-tertiary-default")} style={at(i, { height: `${(v / max) * 100}%` })} />
            </div>
            <span className="text-caption-2-semibold text-text-tertiary">{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* 54 — Supper club, 21:9. Secondary action + timing: string lights twinkle out of
   phase over the hero; seats left ticks down as friends RSVP. */
export function SupperClub() {
  const [going, setGoing] = useState(false);
  const seats = 6 - (going ? 1 : 0);
  return (
    <FxCard label="Supper club: a long table in the vineyard" className="relative flex aspect-auto min-h-[24rem] w-full items-end sm:aspect-[21/9]">
      <Photo src={FOOD.wine} alt="Wine poured over vineyard hills" className="fd-drift" />
      <div className="fd-lights pointer-events-none absolute inset-x-0 top-0 h-16" aria-hidden>
        {Array.from({ length: 18 }, (_, i) => <i key={i} style={at(i, { "--x": `${(((i + 0.5) * 100) / 18).toFixed(2)}%`, "--y": `${(18 + Math.sin(i / 2.8) * 14).toFixed(1)}px` })} />)}
      </div>
      <div className="fx-glass-solid relative m-3 flex w-full flex-col gap-4 rounded-3xl p-5 sm:m-6 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Supper club · Sat, Jun 14 · 19:30</p>
          <h3 className="mt-1 text-title-1-bold text-text-primary">Seven courses in the vines</h3>
          <p className="mt-1 text-body-2-regular text-text-secondary">Chef Amara cooks over fire at Quinta Lume. Natural wines, one long table, 24 seats.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="fx-fan-host flex items-center gap-2">
            <span className="fx-fan flex">
              {[AVATARS.maria, AVATARS.michael, AVATARS.ann, AVATARS.kianna].map((src, i) => (
                <Img key={src} src={src} alt="" className={cx("size-8 rounded-full object-cover ring-2 ring-background-primary-default", i > 0 && "-ms-2.5")} style={vars({ "--i": i, "--arc": [0, 6, 6, 0][i], "--tilt": [-8, -3, 3, 8][i] })} />
              ))}
            </span>
            <p className="text-caption-1-medium text-text-secondary"><span key={seats} className="fd-drop font-semibold text-text-primary tabular-nums">{seats}</span> seats left</p>
          </div>
          <Button className={cx(going && "fd-boing")} key={String(going)} variant={going ? "secondary" : "primary"} leadingIcon={going ? RiCheckLine : undefined} onClick={() => setGoing((v) => !v)}>{going ? "You’re going" : `RSVP · ${money(120)}`}</Button>
        </div>
      </div>
    </FxCard>
  );
}
