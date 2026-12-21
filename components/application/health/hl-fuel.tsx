"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiAlarmLine } from "@/components/foundations/icons/remix/RiAlarmLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCapsuleFill } from "@/components/foundations/icons/remix/RiCapsuleFill";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiDropFill } from "@/components/foundations/icons/remix/RiDropFill";
import { RiMoonClearLine } from "@/components/foundations/icons/remix/RiMoonClearLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiSubtractLine } from "@/components/foundations/icons/remix/RiSubtractLine";
import { RiTempColdLine } from "@/components/foundations/icons/remix/RiTempColdLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { Switch } from "@/components/base/switch/switch";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  Media,
  Shot,
  Stat,
  clock,
  hm,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/health/hl-kit";

/* Hydration. A glass that fills on a spring; the surface keeps waving. */
export function Hydration() {
  const goal = 2500;
  const [ml, setMl] = useState(1500);
  const [bump, setBump] = useState(0);
  const pct = Math.min(1, ml / goal);
  return (
    <FxCard label="Hydration" className="flex flex-col p-5">
      <div className="flex items-start justify-between">
        <div>
          <Eyebrow>Water</Eyebrow>
          <p className="mt-1 text-title-1-semibold text-text-primary tabular-nums">{(ml / 1000).toFixed(2)} L</p>
          <p className="text-body-2-medium text-text-tertiary">of {goal / 1000} L goal</p>
        </div>
        <RiDropFill className="size-6 text-chart-4" aria-hidden />
      </div>
      <div className="my-4 flex justify-center">
        <div key={bump} className={cx("relative h-40 w-28 overflow-hidden rounded-b-[2rem] rounded-t-md border-2 border-border-button-default bg-background-secondary-default [clip-path:polygon(0_0,100%_0,90%_100%,10%_100%)]", bump && "fin-jiggle")}>
          <div className="fin-liquid absolute inset-x-0 bottom-0 text-chart-4" style={{ height: `${pct * 100}%`, background: "currentColor" }}>
            <span className="fin-wave" aria-hidden />
          </div>
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-title-3-semibold text-text-primary tabular-nums">{Math.round(pct * 100)}%</span>
        </div>
      </div>
      <div className="flex gap-2">
        <IconButton icon={RiSubtractLine} aria-label="Remove a glass" onClick={() => setMl((v) => Math.max(0, v - 250))} />
        <Button variant="primary" className="flex-1" leadingIcon={RiAddLine} onClick={() => { setMl((v) => Math.min(goal + 1000, v + 250)); setBump((b) => b + 1); }}>
          Glass · 250 ml
        </Button>
      </div>
    </FxCard>
  );
}

/* Water bottle ad · 9:16. Tall, quiet, one line of copy. */
export function BottleAd() {
  return (
    <FxCard label="Insulated bottle" className="relative aspect-[9/16] max-h-[38rem]">
      <Shot slug="water-bottle" />
      <div className="hl-veil-t absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-6">
        <div>
          <Eyebrow>Glass · 750 ml</Eyebrow>
          <p className="mt-2 text-title-1-semibold text-text-primary">Cold for 24 hours.<br />Lemon not included.</p>
        </div>
        <div className="fx-glass-solid flex items-center justify-between gap-3 rounded-2xl p-3">
          <div>
            <p className="text-caption-1-medium text-text-tertiary">From</p>
            <p className="text-headline-semibold text-text-primary">$34</p>
          </div>
          <Button variant="primary" size="small" trailingIcon={RiArrowRightLine} className="fx-cta">Shop</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* Macros donut. Three arcs drawn in sequence; tap a macro to focus it. */
const MACROS = [
  { k: "Protein", g: 142, goal: 160, kcal: 4, stroke: "stroke-chart-6", bg: "bg-chart-6" },
  { k: "Carbs", g: 210, goal: 250, kcal: 4, stroke: "stroke-chart-8", bg: "bg-chart-8" },
  { k: "Fat", g: 58, goal: 70, kcal: 9, stroke: "stroke-chart-3", bg: "bg-chart-3" },
];
export function MacrosDonut() {
  const [focus, setFocus] = useState<string | null>(null);
  const total = MACROS.reduce((s, m) => s + m.g * m.kcal, 0);
  const r = 54;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <FxCard label="Macros" className="flex flex-col p-5">
      <Eyebrow>Macros · today</Eyebrow>
      <div className="mt-3 flex items-center gap-5">
        <div className="relative size-36 shrink-0">
          <svg viewBox="0 0 140 140" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="70" cy="70" r={r} fill="none" strokeWidth="16" className="stroke-chart-track" />
            {MACROS.map((m, i) => {
              const len = ((m.g * m.kcal) / total) * c;
              const el = (
                <circle
                  key={m.k} cx="70" cy="70" r={r} fill="none" strokeWidth={focus === m.k ? 20 : 16}
                  className={cx("fx-draw transition-[stroke-width,opacity] duration-300", m.stroke, focus && focus !== m.k && "opacity-30")}
                  style={{ ["--len" as string]: c, ["--to" as string]: c - len + 3, transform: `rotate(${(offset / c) * 360}deg)`, transformOrigin: "70px 70px", animationDelay: `${200 + i * 260}ms` }}
                />
              );
              offset += len;
              return el;
            })}
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <p className="text-title-2-semibold text-text-primary tabular-nums">{total.toLocaleString("en-US")}</p>
              <p className="text-caption-2-medium text-text-tertiary">kcal</p>
            </div>
          </div>
        </div>
        <ul className="flex flex-1 flex-col gap-1" role="list">
          {MACROS.map((m) => (
            <li key={m.k}>
              <button
                type="button"
                aria-pressed={focus === m.k}
                onClick={() => setFocus((f) => (f === m.k ? null : m.k))}
                className={cx("flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-start transition-colors duration-150 hover:bg-background-secondary-default", focus === m.k && "bg-background-secondary-default", FOCUS)}
              >
                <i className={cx("size-2.5 rounded-full", m.bg)} />
                <span className="flex-1 text-body-2-medium text-text-secondary">{m.k}</span>
                <span className="text-body-2-semibold text-text-primary tabular-nums">{m.g}<span className="text-text-tertiary">/{m.goal}g</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* Meal log · 1:1 photo with a glass nutrition panel. */
export function MealLog() {
  return (
    <FxCard label="Lunch: salmon grain bowl" className="relative aspect-square">
      <Shot slug="salad-bowl" />
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid rounded-2xl p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-caption-1-medium text-text-tertiary">Lunch · 13:10</p>
              <p className="truncate text-headline-semibold text-text-primary">Salmon grain bowl</p>
            </div>
            <Chip color="lime" variant="caption">A · balanced</Chip>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            <Stat label="kcal" value="612" />
            <Stat label="Protein" value="38" unit="g" />
            <Stat label="Carbs" value="54" unit="g" />
            <Stat label="Fat" value="24" unit="g" />
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* Meal prep week · split. Photo on one side, the week's boxes deal in. */
const PREP = [
  { d: "Mon", m: "Chicken, quinoa, greens" },
  { d: "Tue", m: "Tofu stir-fry, rice" },
  { d: "Wed", m: "Salmon, sweet potato" },
  { d: "Thu", m: "Turkey chilli" },
  { d: "Fri", m: "Lentil curry, naan" },
];
export function MealPrepWeek() {
  return (
    <FxCard label="Meal prep for the week" className="grid sm:grid-cols-2">
      <div className="relative min-h-56">
        <Shot slug="meal-prep" />
      </div>
      <div className="flex flex-col p-5">
        <Eyebrow>Sunday prep · 90 min</Eyebrow>
        <p className="mt-1 text-title-2-semibold text-text-primary">Five lunches, one shop</p>
        <ul className="fx-stagger mt-3 flex flex-col divide-y divide-separator-border" role="list">
          {PREP.map((p, i) => (
            <li key={p.d} className="flex items-center gap-3 py-2" style={vars({ "--i": i })}>
              <span className="grid size-9 place-items-center rounded-xl bg-background-secondary-default text-caption-1-semibold text-text-secondary">{p.d}</span>
              <span className="text-body-medium text-text-primary">{p.m}</span>
            </li>
          ))}
        </ul>
        <Button variant="secondary" size="small" className="mt-auto self-start" leadingIcon={RiAddLine}>Add shopping list</Button>
      </div>
    </FxCard>
  );
}

/* Recipe · 3:4. Ingredients you tick off as you pour them in. */
const SHAKE = ["250 ml oat milk", "1 scoop vanilla whey", "Handful of strawberries", "½ frozen banana", "1 tsp chia seeds"];
export function ShakeRecipe() {
  const [got, setGot] = useState<number[]>([0]);
  return (
    <FxCard label="Recovery shake recipe" className="flex flex-col">
      <Media slug="protein-shake" ratio="4/3">
        <div className="absolute end-4 top-4"><Chip color="rose" variant="caption">32 g protein</Chip></div>
      </Media>
      <div className="p-5">
        <p className="text-title-2-semibold text-text-primary">Strawberry recovery shake</p>
        <p className="text-body-2-medium text-text-tertiary">3 min · 320 kcal</p>
        <ul className="mt-3 flex flex-col" role="list">
          {SHAKE.map((s, i) => {
            const on = got.includes(i);
            return (
              <li key={s}>
                <button
                  type="button" role="checkbox" aria-checked={on} data-checked={on}
                  onClick={() => setGot((g) => (on ? g.filter((x) => x !== i) : [...g, i]))}
                  className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-lg px-1 py-1.5 text-start", FOCUS)}
                >
                  <span className={cx("fx-check-box grid size-5 place-items-center rounded-full border transition-colors duration-200", on ? "border-chart-3-active bg-chart-3" : "border-border-button-hover")}>
                    <svg viewBox="0 0 16 16" className="size-3" aria-hidden><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark text-text-white" /></svg>
                  </span>
                  <span className={cx("fx-strike text-body-medium", on ? "text-text-tertiary" : "text-text-primary")}>{s}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </FxCard>
  );
}

/* Calorie budget. Eaten + burned around a half-ring; what's left is the hero. */
export function CalorieBudget() {
  const goal = 2200;
  const eaten = 1480;
  const burned = 420;
  const left = goal - eaten + burned;
  const r = 80;
  const half = Math.PI * r;
  return (
    <FxCard label="Calorie budget" className="flex flex-col items-center p-5 text-center">
      {(play) => (
        <>
          <Eyebrow className="self-start">Calories</Eyebrow>
          <div className="relative mt-2 h-[100px] w-[190px]">
            <svg viewBox="0 0 190 100" className="absolute inset-0" aria-hidden>
              <path d="M15,95 A80,80 0 0 1 175,95" fill="none" strokeWidth="14" strokeLinecap="round" className="stroke-chart-track" />
              <path d="M15,95 A80,80 0 0 1 175,95" fill="none" strokeWidth="14" strokeLinecap="round" className="fx-draw stroke-chart-7" style={vars({ "--len": half, "--to": half * (1 - eaten / (goal + burned)) })} />
            </svg>
            <div className="absolute inset-x-0 bottom-0">
              <p className="text-display-4-semibold text-text-primary"><CountUp to={left} play={play} /></p>
              <p className="text-caption-1-medium text-text-tertiary">kcal left</p>
            </div>
          </div>
          <div className="mt-4 grid w-full grid-cols-3 divide-x divide-separator-border">
            <Stat label="Goal" value={goal.toLocaleString("en-US")} />
            <Stat label="Eaten" value={eaten.toLocaleString("en-US")} />
            <Stat label="Burned" value={`+${burned}`} />
          </div>
        </>
      )}
    </FxCard>
  );
}

/* Supplements. A pill organiser: tap a slot, the capsule pops in. */
const SUPPS = [
  { k: "Vitamin D3", t: "Morning", tone: "text-chart-8" },
  { k: "Omega-3", t: "Morning", tone: "text-chart-4" },
  { k: "Magnesium", t: "Evening", tone: "text-chart-5" },
  { k: "Creatine", t: "Post-workout", tone: "text-chart-3" },
];
export function Supplements() {
  const [taken, setTaken] = useState<number[]>([0]);
  return (
    <FxCard label="Supplements" className="flex flex-col">
      <Media slug="vitamins" ratio="16/7">
        <div className="hl-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3">
          <Eyebrow>Supplements</Eyebrow>
          <p className="text-title-2-semibold text-text-primary tabular-nums">{taken.length} of {SUPPS.length} taken</p>
        </div>
      </Media>
      <div className="grid grid-cols-2 gap-2 p-4">
        {SUPPS.map((s, i) => {
          const on = taken.includes(i);
          return (
            <button
              key={s.k} type="button" aria-pressed={on}
              onClick={() => setTaken((t) => (on ? t.filter((x) => x !== i) : [...t, i]))}
              className={cx("flex cursor-pointer items-center gap-2 rounded-xl border p-2.5 text-start transition-colors duration-200", on ? "border-transparent bg-background-secondary-default" : "border-border-button-default hover:border-border-button-hover", FOCUS)}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-background-primary-default ring-1 ring-border-button-default">
                {on ? <RiCapsuleFill key="on" className={cx("fin-pop size-4", s.tone)} aria-hidden /> : <span className="size-1.5 rounded-full bg-border-button-hover" />}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-body-2-semibold text-text-primary">{s.k}</span>
                <span className="block truncate text-caption-2-medium text-text-tertiary">{s.t}</span>
              </span>
            </button>
          );
        })}
      </div>
    </FxCard>
  );
}

/* Sleep stages. A hypnogram drawn as steps; stages sit on their own rows. */
const STAGES = ["Awake", "REM", "Light", "Deep"] as const;
const NIGHT: [number, number][] = [[0, 8], [2, 22], [3, 40], [2, 30], [1, 18], [2, 26], [3, 34], [2, 30], [1, 24], [2, 34], [3, 18], [2, 36], [1, 30], [0, 4], [2, 28], [1, 26], [0, 10]];
const STAGE_TONE = ["bg-chart-8", "bg-chart-5", "bg-chart-4", "bg-chart-9"];
export function SleepStages() {
  const total = NIGHT.reduce((s, [, m]) => s + m, 0);
  return (
    <FxCard label="Sleep stages" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Last night · 23:12 – 07:10</Eyebrow>
          <p className="mt-1 text-title-1-semibold text-text-primary">{hm(total)}</p>
        </div>
        <Chip color="purple" variant="caption">Score 88</Chip>
      </div>
      <div className="mt-4 grid grid-cols-[3.5rem_1fr] gap-x-2">
        <div className="flex flex-col justify-between py-0.5 text-caption-2-medium text-text-tertiary">
          {STAGES.map((s) => <span key={s} className="h-5 leading-5">{s}</span>)}
        </div>
        <div className="relative h-[6.5rem] overflow-hidden rounded-lg bg-background-secondary-default" aria-hidden>
          <div className="fx-stagger absolute inset-0 flex">
            {NIGHT.map(([stage, m], i) => (
              <div key={i} className="relative h-full" style={{ flexGrow: m, ...vars({ "--i": i * 0.4 }) }}>
                <span className={cx("absolute inset-x-0 h-5 rounded-[4px]", STAGE_TONE[stage])} style={{ top: `${stage * 28}px` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {STAGES.map((s, i) => {
          const m = NIGHT.filter(([st]) => st === i).reduce((a, [, x]) => a + x, 0);
          return (
            <div key={s}>
              <p className="flex items-center gap-1 text-caption-2-medium text-text-tertiary"><i className={cx("size-2 rounded-full", STAGE_TONE[i])} />{s}</p>
              <p className="text-body-semibold text-text-primary tabular-nums">{hm(m)}</p>
            </div>
          );
        })}
      </div>
    </FxCard>
  );
}

/* Sleep hero · 16:9. The calmest card on the page: big score, soft room. */
export function SleepHero() {
  return (
    <FxCard label="Sleep score" className="relative min-h-72 sm:aspect-[16/9]">
      {(play) => (
        <>
          <Shot slug="sleep-bedroom" />
          <div className="hl-veil-e absolute inset-0" />
          <div className="relative ms-auto flex h-full max-w-sm flex-col justify-center p-6 text-end">
            <Eyebrow className="inline-flex items-center justify-end gap-1"><RiMoonClearLine className="size-3.5" aria-hidden />Sleep score</Eyebrow>
            <p className="mt-1 text-display-1-semibold text-text-primary"><CountUp to={88} play={play} duration={1600} /></p>
            <p className="text-body-regular text-text-secondary">7h 58m in bed, 94% efficient. Your bedtime held steady all week.</p>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="secondary" size="small">Wind-down</Button>
              <Button variant="primary" size="small" trailingIcon={RiArrowRightLine} className="fx-cta">Full report</Button>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* Smart alarm. The sun rises slowly into the window (slow in). */
export function SmartAlarm() {
  const [on, setOn] = useState(true);
  return (
    <FxCard label="Smart alarm" className="flex flex-col">
      <div className="relative h-36 overflow-hidden bg-gradient-to-b from-status-yellow-background to-status-orange-background" aria-hidden>
        <span className="hl-sun absolute start-1/2 top-8 -ms-12 size-24 rounded-full bg-chart-8 shadow-[0_0_60px_20px] shadow-chart-8/40" />
        <span className="absolute inset-x-0 bottom-0 h-10 bg-background-primary-default/70" />
      </div>
      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="inline-flex items-center gap-1 text-caption-1-medium text-text-tertiary"><RiAlarmLine className="size-3.5" aria-hidden />Wake window</p>
          <p className={cx("text-display-4-semibold tabular-nums transition-colors duration-200", on ? "text-text-primary" : "text-text-tertiary")}>06:40–07:10</p>
          <p className="text-body-2-medium text-text-secondary">Light sleep, gentle light, then sound.</p>
        </div>
        <Switch isSelected={on} onChange={setOn} aria-label="Smart alarm" />
      </div>
    </FxCard>
  );
}

/* Box breathing. 4-4-4-4, eased in and out — a breath is never linear. */
const PHASES = [
  { id: "in", label: "Breathe in" },
  { id: "hold", label: "Hold" },
  { id: "out", label: "Breathe out" },
  { id: "rest", label: "Hold" },
] as const;
export function BoxBreathing() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(4);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setCount((c) => {
        if (c > 1) return c - 1;
        setPhase((p) => (p + 1) % 4);
        return 4;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);
  const current = PHASES[phase];
  return (
    <FxCard label="Box breathing" className="flex flex-col items-center p-5 text-center">
      <Eyebrow className="self-start">Box breathing · 4–4–4–4</Eyebrow>
      <div className="relative my-5 grid size-44 place-items-center">
        <span className="absolute inset-0 rounded-full bg-status-cyan-background" aria-hidden />
        <span className={cx("hl-breath absolute inset-3 rounded-full bg-chart-1/70", reduced && "!scale-100")} data-phase={running ? current.id : "rest"} aria-hidden />
        <span className="hl-breath-halo absolute inset-0 rounded-full ring-4 ring-chart-1/40 opacity-0" aria-hidden />
        <div className="relative" aria-live="polite">
          <p className="text-headline-semibold text-text-primary">{running ? current.label : "Ready"}</p>
          <p className="text-display-4-semibold text-text-primary tabular-nums">{running ? count : "4"}</p>
        </div>
      </div>
      <Button variant={running ? "secondary" : "primary"} className="w-full" leadingIcon={running ? RiPauseFill : RiPlayFill} onClick={() => { setRunning((v) => !v); setPhase(0); setCount(4); }}>
        {running ? "Stop" : "Begin 2 minutes"}
      </Button>
    </FxCard>
  );
}

/* Meditation · 4:5. A player over the photo; the progress ring runs while playing. */
export function MeditationPlayer() {
  const total = 600;
  const [t, setT] = useState(184);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((v) => (v >= total ? 0 : v + 1)), 1000);
    return () => clearInterval(id);
  }, [playing]);
  return (
    <FxCard label="Morning meditation" className="relative aspect-[4/5]">
      <Shot slug="meditation" />
      <div className="hl-veil-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <Eyebrow>Calm · Day 12</Eyebrow>
        <p className="text-title-1-semibold text-text-primary">Soft focus, open window</p>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Pause" : "Play"}
            className={cx("grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-button-primary text-text-white transition-transform duration-150 active:scale-90", FOCUS)}
          >
            {playing ? <RiPauseFill className="size-5" aria-hidden /> : <RiPlayFill className="size-5" aria-hidden />}
          </button>
          <div className="flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-chart-track">
              <div className="h-full rounded-full bg-chart-5 transition-[width] duration-1000 ease-linear" style={{ width: `${(t / total) * 100}%` }} />
            </div>
            <div className="mt-1 flex justify-between text-caption-2-medium text-text-tertiary tabular-nums"><span>{clock(t)}</span><span>{clock(total)}</span></div>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* Mood check-in. Faces lift on hover and boing when picked (squash & stretch). */
const MOODS = [
  { e: "😫", k: "Drained" },
  { e: "😕", k: "Low" },
  { e: "😐", k: "Okay" },
  { e: "🙂", k: "Good" },
  { e: "🤩", k: "Great" },
];
export function MoodCheckin() {
  const [mood, setMood] = useState<number | null>(null);
  return (
    <FxCard label="Mood check-in" className="flex flex-col p-5">
      <Eyebrow>Check-in · 21:30</Eyebrow>
      <p className="mt-1 text-title-2-semibold text-text-primary">How did your body feel today?</p>
      <div className="mt-4 flex justify-between gap-1" role="radiogroup" aria-label="Mood">
        {MOODS.map((m, i) => (
          <button
            key={m.k} type="button" role="radio" aria-checked={mood === i} aria-label={m.k} data-picked={mood === i}
            onClick={() => setMood(i)}
            className={cx("fx-face grid size-12 cursor-pointer place-items-center rounded-2xl text-[1.75rem] transition-[background-color,filter] duration-200", mood === i ? "bg-status-yellow-background" : "bg-background-secondary-default", mood !== null && mood !== i && "grayscale", FOCUS)}
          >
            {/* The emoji sits in its own span, so centring the button did nothing
                for it: a span is an inline box and its glyph rode high. */}
            <span className="emoji-badge" aria-hidden>{m.e}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 min-h-10 text-body-2-regular text-text-secondary" aria-live="polite">
        {mood === null ? "One tap. We'll compare it with your sleep and training load." : mood < 2 ? "Noted. Tomorrow's plan is now a recovery day." : "Logged. Three good days in a row — keep it gentle."}
      </p>
    </FxCard>
  );
}

/* Cold plunge · 4:3. Pick a temperature; the timer adapts. */
export function ColdPlunge() {
  const [temp, setTemp] = useState(8);
  const secs = Math.round(60 + (temp - 4) * 22);
  const [done, setDone] = useState(false);
  return (
    <FxCard label="Cold plunge" className="flex flex-col">
      <Media slug="spa-recovery" ratio="4/3">
        <div className="absolute start-4 top-4"><Chip color="cyan" variant="caption"><RiTempColdLine className="me-1 inline size-3.5" aria-hidden />Recovery</Chip></div>
      </Media>
      <div className="p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-title-2-semibold text-text-primary">Cold plunge</p>
            <p className="text-body-2-medium text-text-tertiary">Recommended at your level</p>
          </div>
          <p key={secs} className="hl-rep text-title-1-semibold text-text-primary tabular-nums">{clock(secs)}</p>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <IconButton size="small" icon={RiSubtractLine} aria-label="Colder" onClick={() => setTemp((t) => Math.max(4, t - 1))} />
          <div className="flex-1">
            <div className="h-2 overflow-hidden rounded-full bg-gradient-to-r from-chart-6 via-chart-4 to-chart-1" />
            <div className="relative -mt-2 h-2">
              <span className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background-primary-default ring-2 ring-text-primary transition-[inset-inline-start] duration-300 [transition-timing-function:var(--fx-spring)] rtl:translate-x-1/2" style={{ insetInlineStart: `${((temp - 4) / 10) * 100}%` }} aria-hidden />
            </div>
          </div>
          <IconButton size="small" icon={RiAddLine} aria-label="Warmer" onClick={() => setTemp((t) => Math.min(14, t + 1))} />
          <span className="w-10 text-end text-body-semibold text-text-primary tabular-nums">{temp}°C</span>
        </div>
        <Button variant={done ? "secondary" : "primary"} className="mt-3 w-full" leadingIcon={done ? RiCheckLine : undefined} onClick={() => setDone((d) => !d)}>
          {done ? "Logged · +12 recovery" : "Log plunge"}
        </Button>
      </div>
    </FxCard>
  );
}
