"use client";

import { useEffect, useRef, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBoxingFill } from "@/components/foundations/icons/remix/RiBoxingFill";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiFlag2Fill } from "@/components/foundations/icons/remix/RiFlag2Fill";
import { RiHeartFill } from "@/components/foundations/icons/remix/RiHeartFill";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiSkipForwardFill } from "@/components/foundations/icons/remix/RiSkipForwardFill";
import { RiSubtractLine } from "@/components/foundations/icons/remix/RiSubtractLine";
import { RiTimerLine } from "@/components/foundations/icons/remix/RiTimerLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Eyebrow,
  Faces,
  FOCUS,
  FxCard,
  Media,
  Seg,
  Shot,
  Stat,
  clock,
  vars,
} from "@/components/application/health/hl-kit";

/* Workout hero · 21:9. Numbers roll up once the card is seen. */
export function WorkoutHero() {
  return (
    <FxCard label="Morning 10K" className="relative min-h-80 sm:aspect-[21/9]">
      {(play) => (
        <>
          <Shot slug="runner-coast" />
          <div className="hl-veil-s absolute inset-0" />
          <div className="relative flex h-full max-w-md flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <Chip color="lime" variant="caption">Today · Tempo run</Chip>
              <Chip color="soft" variant="caption">Week 6 of 10</Chip>
            </div>
            <div>
              <h3 className="text-display-4-semibold text-text-primary">Morning 10K by the sea</h3>
              <p className="mt-1 text-body-regular text-text-secondary">Two easy kilometres, six at threshold, two to come home.</p>
              <div className="mt-5 grid max-w-xs grid-cols-3 gap-4">
                <Stat label="Distance" value={<CountUp to={10} play={play} />} unit="km" />
                <Stat label="Target pace" value="5:10" unit="/km" />
                <Stat label="Burn" value={<CountUp to={640} play={play} />} unit="kcal" />
              </div>
              <div className="mt-6 flex gap-2">
                <Button variant="primary" leadingIcon={RiPlayFill} className="fx-cta">Start run</Button>
                <Button variant="secondary">Preview route</Button>
              </div>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* Rep counter. Each tap drops the number in and it squashes on landing. */
export function RepCounter() {
  const target = 12;
  const [reps, setReps] = useState(8);
  const [set, setSet] = useState(2);
  const done = reps >= target;
  return (
    <FxCard label="Rep counter" className="flex flex-col p-5">
      <div className="flex items-start justify-between">
        <div>
          <Eyebrow>Goblet squat</Eyebrow>
          <p className="mt-1 text-body-medium text-text-secondary">Set {set} of 4 · 16 kg</p>
        </div>
        <div className="flex gap-1" aria-label={`Set ${set} of 4`}>
          {[1, 2, 3, 4].map((s) => (
            <span key={s} className={cx("h-1.5 w-5 rounded-full transition-colors duration-300", s < set ? "bg-chart-2" : s === set ? "bg-chart-2-active" : "bg-chart-track")} />
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setReps((r) => Math.min(target, r + 1))}
        className={cx("my-4 grid aspect-[4/3] cursor-pointer place-items-center rounded-2xl bg-background-secondary-default transition-transform duration-150 active:scale-[0.98]", FOCUS)}
        aria-label={`Count a rep, ${reps} of ${target}`}
      >
        <span className="flex items-baseline gap-1">
          <span key={reps} className="hl-rep text-display-1-semibold text-text-primary tabular-nums">{reps}</span>
          <span className="text-title-2-medium text-text-tertiary">/ {target}</span>
        </span>
      </button>
      <div className="flex gap-2">
        <IconButton icon={RiSubtractLine} aria-label="Remove a rep" onClick={() => setReps((r) => Math.max(0, r - 1))} />
        <Button
          variant={done ? "primary" : "secondary"}
          className="flex-1"
          leadingIcon={done ? RiCheckLine : undefined}
          onClick={() => {
            if (!done) return setReps((r) => Math.min(target, r + 1));
            setSet((s) => (s >= 4 ? 1 : s + 1));
            setReps(0);
          }}
        >
          {done ? "Log set" : "Tap the tile, or here"}
        </Button>
      </div>
    </FxCard>
  );
}

/* Rest timer. The last three seconds tense up before "Go" (anticipation). */
export function RestTimer() {
  const total = 45;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => (s <= 1 ? (setRunning(false), 0) : s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);
  const r = 64;
  const c = 2 * Math.PI * r;
  const tense = running && left <= 3 && left > 0;
  return (
    <FxCard label="Rest timer" className="flex flex-col items-center p-5 text-center">
      <Eyebrow className="self-start">Rest between sets</Eyebrow>
      <div className={cx("relative my-4 grid size-40 place-items-center", tense && "hl-tense")}>
        <svg viewBox="0 0 150 150" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="75" cy="75" r={r} fill="none" strokeWidth="10" className="stroke-chart-track" />
          <circle
            cx="75" cy="75" r={r} fill="none" strokeWidth="10" strokeLinecap="round"
            className={cx(left <= 3 ? "stroke-chart-3" : "stroke-chart-1")}
            style={{ strokeDasharray: c, strokeDashoffset: c * (1 - left / total), transition: "stroke-dashoffset 1000ms linear, stroke 200ms ease" }}
          />
        </svg>
        <div role="timer" aria-live="off">
          <p className="text-display-3-semibold text-text-primary tabular-nums">{left === 0 ? "Go" : clock(left)}</p>
          <p className="text-caption-1-medium text-text-tertiary">{left === 0 ? "Next set" : "remaining"}</p>
        </div>
      </div>
      <div className="flex w-full gap-2">
        <Button variant="primary" className="flex-1" leadingIcon={running ? RiPauseFill : RiPlayFill} onClick={() => (left === 0 ? (setLeft(total), setRunning(true)) : setRunning((v) => !v))}>
          {running ? "Pause" : left === 0 ? "Restart" : "Start"}
        </Button>
        <IconButton icon={RiAddLine} aria-label="Add 15 seconds" onClick={() => setLeft((s) => Math.min(120, s + 15))} />
        <IconButton icon={RiSkipForwardFill} aria-label="Skip rest" onClick={() => { setRunning(false); setLeft(0); }} />
      </div>
    </FxCard>
  );
}

/* Live heart rate. The heart beats at the number shown: lub, dub, rest. */
const ZONES = [
  { name: "Z1", tone: "bg-chart-4" },
  { name: "Z2", tone: "bg-chart-1" },
  { name: "Z3", tone: "bg-chart-2" },
  { name: "Z4", tone: "bg-chart-8" },
  { name: "Z5", tone: "bg-chart-3" },
];
export function HeartRateLive() {
  const [bpm, setBpm] = useState(148);
  useEffect(() => {
    const id = setInterval(() => setBpm((b) => Math.max(132, Math.min(164, b + Math.round((Math.random() - 0.45) * 5)))), 1600);
    return () => clearInterval(id);
  }, []);
  const zone = bpm < 120 ? 1 : bpm < 140 ? 2 : bpm < 155 ? 3 : 4;
  const beat = Math.round(60000 / bpm);
  return (
    <FxCard label="Live heart rate" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Heart rate · live</Eyebrow>
        <span className="inline-flex items-center gap-1.5 text-caption-1-medium text-status-rose-text">
          <span className="hl-live size-2 rounded-full bg-current" /> Recording
        </span>
      </div>
      <div className="mt-3 flex items-center gap-4">
        <RiHeartFill className="hl-beat size-14 text-chart-3" style={vars({ "--beat": beat })} aria-hidden />
        <p className="text-display-2-semibold text-text-primary tabular-nums">
          {bpm}
          <span className="ms-1 text-body-medium text-text-tertiary">bpm</span>
        </p>
      </div>
      <div className="relative mt-4 h-14 overflow-hidden" aria-hidden>
        <svg viewBox="0 0 400 56" preserveAspectRatio="none" className="hl-ecg absolute inset-y-0 start-0 h-full w-[200%]" style={vars({ "--beat": beat })}>
          <path
            d={Array.from({ length: 8 }, (_, i) => { const x = i * 50; return `M${x},34 L${x + 14},34 L${x + 18},28 L${x + 22},34 L${x + 26},34 L${x + 29},8 L${x + 33},50 L${x + 36},34 L${x + 42},30 L${x + 48},34 L${x + 50},34`; }).join(" ")}
            fill="none" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-chart-3"
          />
        </svg>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-1">
        {ZONES.map((z, i) => (
          <div key={z.name} className="text-center">
            <div className={cx("h-2 rounded-full transition-opacity duration-300", z.tone, i === zone ? "opacity-100" : "opacity-30")} />
            <p className={cx("mt-1 text-caption-2-medium", i === zone ? "text-text-primary" : "text-text-tertiary")}>{z.name}</p>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* Kettlebell program · 1:1. A product-led programme ad; the photo leans in on hover. */
export function KettlebellProgram() {
  return (
    <FxCard label="21-day kettlebell programme" className="relative aspect-square">
      <Shot slug="kettlebell" />
      <div className="hl-veil-t absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div>
          <Eyebrow>New programme</Eyebrow>
          <p className="mt-1 max-w-[14ch] text-title-1-semibold text-text-primary">21 days, one kettlebell</p>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div className="fx-glass-solid rounded-2xl px-3 py-2">
            <p className="text-caption-1-medium text-text-tertiary">Per session</p>
            <p className="text-headline-semibold text-text-primary">18 min</p>
          </div>
          <Button variant="primary" size="small" trailingIcon={RiArrowRightLine} className="fx-cta">Join free</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* Interval timeline. Clock time moves linearly; everything else eases. */
const BLOCKS = [
  { label: "Warm", s: 120, tone: "bg-chart-4" },
  { label: "Work", s: 40, tone: "bg-chart-3" },
  { label: "Rest", s: 20, tone: "bg-chart-track" },
  { label: "Work", s: 40, tone: "bg-chart-3" },
  { label: "Rest", s: 20, tone: "bg-chart-track" },
  { label: "Work", s: 40, tone: "bg-chart-3" },
  { label: "Rest", s: 20, tone: "bg-chart-track" },
  { label: "Work", s: 40, tone: "bg-chart-3" },
  { label: "Cool", s: 90, tone: "bg-chart-1" },
];
export function IntervalTimeline() {
  const total = BLOCKS.reduce((s, b) => s + b.s, 0);
  return (
    <FxCard label="HIIT interval timeline" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>HIIT · 4 rounds</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-primary">Tabata ladder</p>
        </div>
        <Chip color="rose" variant="caption">{clock(total)} total</Chip>
      </div>
      <div className="relative mt-6">
        <div className="flex h-12 gap-0.5 overflow-hidden rounded-xl">
          {BLOCKS.map((b, i) => (
            <div key={i} className={cx("fx-bar-y h-full", b.tone)} style={{ flexGrow: b.s, ...vars({ "--i": i }) }} title={`${b.label} ${b.s}s`} />
          ))}
        </div>
        <span className="hl-playhead absolute -inset-y-1.5 w-0.5 rounded-full bg-text-primary" aria-hidden>
          <span className="absolute -top-1 -start-1 size-2.5 rounded-full bg-text-primary" />
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-caption-1-medium text-text-secondary">
        <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-chart-3" /> Work 40s</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-chart-track" /> Rest 20s</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-chart-4" /> Warm-up</span>
        <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-chart-1" /> Cool-down</span>
      </div>
    </FxCard>
  );
}

/* Yoga class · 16:9 media over a booking strip. Picking a time stages one change. */
const TIMES = ["07:00", "09:30", "12:15", "18:00"];
export function YogaClass() {
  const [time, setTime] = useState("09:30");
  const [booked, setBooked] = useState(false);
  return (
    <FxCard label="Vinyasa flow class" className="flex flex-col">
      <Media slug="yoga-studio" ratio="16/9">
        <div className="absolute start-4 top-4 flex gap-2">
          <Chip color="gray" variant="caption">Vinyasa · 60 min</Chip>
        </div>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-title-2-semibold text-text-primary">Slow morning flow</p>
            <p className="text-body-regular text-text-secondary">with Livia · Studio 2 · all levels</p>
          </div>
          <Faces people={[AVATARS.ann, AVATARS.kianna, AVATARS.maria]} size="size-7" />
        </div>
        <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="Class time">
          {TIMES.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={time === t}
              onClick={() => { setTime(t); setBooked(false); }}
              className={cx(
                "h-10 cursor-pointer rounded-xl border text-body-semibold tabular-nums transition-[background-color,border-color,transform] duration-200 active:scale-95",
                time === t ? "border-border-focus-ring bg-background-secondary-default text-text-primary" : "border-border-button-default text-text-primary hover:border-border-button-hover",
                FOCUS,
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <Button variant={booked ? "secondary" : "primary"} leadingIcon={booked ? RiCheckLine : undefined} onClick={() => setBooked((b) => !b)}>
          {booked ? `Booked for ${time}` : `Book ${time} · 4 spots left`}
        </Button>
      </div>
    </FxCard>
  );
}

/* Boxing combo. Tap a punch: the glove winds back, overshoots, the bag swings. */
const PUNCHES = ["Jab", "Cross", "Hook", "Upper"] as const;
export function BoxingCombo() {
  const [hits, setHits] = useState<string[]>([]);
  const [n, setN] = useState(0);
  return (
    <FxCard label="Boxing combo" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Combo builder</Eyebrow>
        <IconButton size="small" icon={RiRefreshLine} aria-label="Clear combo" onClick={() => setHits([])} />
      </div>
      <div className="relative my-4 flex h-36 items-center justify-between rounded-2xl bg-background-secondary-default px-6">
        <RiBoxingFill key={`g${n}`} className={cx("size-14 text-chart-3", n && "hl-punch")} aria-hidden />
        <div key={`b${n}`} className={cx("relative h-28 w-14", n && "hl-hit")} aria-hidden>
          <span className="absolute start-1/2 -top-4 h-4 w-0.5 -translate-x-1/2 bg-border-button-hover" />
          <span className="absolute inset-0 rounded-[1.25rem] bg-background-primary-default ring-1 ring-border-button-default" />
          <span className="absolute inset-x-0 top-1/3 h-1.5 bg-chart-3/40" />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {PUNCHES.map((p) => (
          <Button key={p} variant="secondary" size="small" onClick={() => { setHits((h) => [...h.slice(-5), p]); setN((v) => v + 1); }}>
            {p}
          </Button>
        ))}
      </div>
      <p className="mt-3 min-h-5 truncate text-body-2-medium text-text-secondary" aria-live="polite">
        {hits.length ? hits.map((h, i) => `${i + 1}·${h}`).join("  ") : "Throw a combo — 1, 2, 3"}
      </p>
    </FxCard>
  );
}

/* Swim lanes. Photo for the pool, CSS for the laps: swimmers arc and turn. */
export function SwimLanes() {
  return (
    <FxCard label="Pool session" className="flex flex-col">
      <Media slug="swimmer" ratio="16/7">
        <div className="hl-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3 flex items-end justify-between">
          <div>
            <Eyebrow>Pool · 25 m</Eyebrow>
            <p className="text-title-2-semibold text-text-primary">1,500 m · 60 laps</p>
          </div>
          <Chip color="cyan" variant="caption">Lane 3 free</Chip>
        </div>
      </Media>
      <div className="flex flex-col gap-1.5 p-5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative h-7 overflow-hidden rounded-lg bg-status-cyan-background">
            <span className="absolute inset-x-2 top-1/2 border-t border-dashed border-status-cyan-text/30" />
            <span className="hl-swim absolute top-1/2 -mt-2 inline-flex h-4 w-7 items-center rounded-full bg-status-cyan-text" style={vars({ "--i": i })}>
              <span className="ms-auto me-0.5 size-3 rounded-full bg-background-primary-default" />
            </span>
          </div>
        ))}
        <div className="mt-2 grid grid-cols-3 gap-3">
          <Stat label="Avg / 100 m" value="1:52" />
          <Stat label="SWOLF" value="38" />
          <Stat label="Strokes" value="14" unit="/len" />
        </div>
      </div>
    </FxCard>
  );
}

/* Plan for the week. Each day checks off with a squash. */
const WEEK = [
  { d: "Mon", w: "Strength · lower", done: true },
  { d: "Tue", w: "Easy run · 5 km", done: true },
  { d: "Wed", w: "Mobility · 20 min", done: false },
  { d: "Thu", w: "Strength · upper", done: false },
  { d: "Fri", w: "Rest", done: false },
  { d: "Sat", w: "Long run · 14 km", done: false },
];
export function PlanWeek() {
  const [days, setDays] = useState(WEEK);
  const count = days.filter((d) => d.done).length;
  return (
    <FxCard label="This week's plan" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-2-semibold text-text-primary">This week</p>
        <p className="text-body-medium text-text-tertiary tabular-nums">{count}/{days.length}</p>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-chart-track">
        <div className="h-full rounded-full bg-chart-2 transition-[width] duration-500 [transition-timing-function:var(--fx-spring)]" style={{ width: `${(count / days.length) * 100}%` }} />
      </div>
      <ul className="fx-stagger mt-3 flex flex-col" role="list">
        {days.map((day, i) => (
          <li key={day.d} style={vars({ "--i": i })}>
            <button
              type="button"
              role="checkbox"
              aria-checked={day.done}
              data-checked={day.done}
              onClick={() => setDays((all) => all.map((x, j) => (j === i ? { ...x, done: !x.done } : x)))}
              className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-2 text-start hover:bg-background-secondary-default", FOCUS)}
            >
              <span className={cx("fx-check-box grid size-5 shrink-0 place-items-center rounded-md border transition-colors duration-200", day.done ? "border-chart-2-active bg-chart-2" : "border-border-button-hover")}>
                <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark text-text-primary" /></svg>
              </span>
              <span className="w-9 text-caption-1-semibold text-text-tertiary">{day.d}</span>
              <span className={cx("fx-strike text-body-medium", day.done ? "text-text-tertiary" : "text-text-primary")}>{day.w}</span>
            </button>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* Personal record. The stamp lands at 2× and settles; confetti on arcs. */
const CONFETTI = Array.from({ length: 14 }, (_, i) => ({
  x: `${6 + ((i * 37) % 88)}%`,
  c: `var(--color-chart-${(i % 5) + 1})`,
  drift: `${((i * 23) % 60) - 30}px`,
  spin: `${360 + ((i * 97) % 360)}deg`,
  delay: `${600 + (i % 5) * 70}ms`,
}));
export function PersonalRecord() {
  const [replay, setReplay] = useState(0);
  return (
    <FxCard label="New personal record" className="relative flex flex-col items-center overflow-hidden p-6 text-center">
      <div key={replay} className="fx-confetti pointer-events-none absolute inset-0" data-replay={replay ? "" : undefined} aria-hidden>
        {CONFETTI.map((p, i) => (
          <i key={i} style={vars({ "--x": p.x, "--c": p.c, "--drift": p.drift, "--spin": p.spin, "--delay": p.delay })} />
        ))}
      </div>
      <Eyebrow>Deadlift</Eyebrow>
      <p className="mt-2 text-display-1-semibold text-text-primary tabular-nums">140<span className="text-title-2-medium text-text-tertiary"> kg</span></p>
      <span key={`s${replay}`} className="fx-stamp mt-2 inline-flex rounded-xl border-2 border-status-lime-text px-3 py-1 text-title-3-bold uppercase tracking-widest text-status-lime-text" data-replay={replay ? "" : undefined}>
        New PR
      </span>
      <p className="mt-4 text-body-regular text-text-secondary">+7.5 kg over your best from March.</p>
      <Button variant="secondary" size="small" className="mt-4" onClick={() => setReplay((r) => r + 1)}>Celebrate again</Button>
    </FxCard>
  );
}

/* Strength log. Volume per session as bars that overshoot and settle. */
const VOLUME = [3.2, 3.6, 3.4, 4.1, 3.9, 4.5, 4.4, 4.9, 5.2, 5.0, 5.6, 6.1];
export function StrengthLog() {
  const [lift, setLift] = useState<"squat" | "bench" | "dead">("squat");
  const scale = lift === "squat" ? 1 : lift === "bench" ? 0.62 : 1.24;
  const max = Math.max(...VOLUME) * 1.24;
  return (
    <FxCard label="Strength log" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Volume · 12 weeks</Eyebrow>
          <p className="mt-1 text-title-1-semibold text-text-primary tabular-nums">{(VOLUME[VOLUME.length - 1] * scale).toFixed(1)} t</p>
        </div>
        <Seg label="Lift" value={lift} onChange={setLift} options={[["squat", "Squat"], ["bench", "Bench"], ["dead", "Dead"]]} />
      </div>
      <div key={lift} data-play="" className="mt-5 flex h-32 items-end gap-1.5">
        {VOLUME.map((v, i) => (
          <div key={i} className={cx("fx-bar-y flex-1 rounded-t-md", i === VOLUME.length - 1 ? "bg-chart-6" : "bg-chart-6/35")} style={{ height: `${((v * scale) / max) * 100}%`, ...vars({ "--i": i }) }} />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-caption-2-medium text-text-tertiary"><span>Sep</span><span>Oct</span><span>Nov</span></div>
    </FxCard>
  );
}

/* Boxing class poster · 3:4. Anticipation lives in the CTA arrow. */
export function BoxingPoster() {
  return (
    <FxCard label="Boxing class" className="relative aspect-[3/4]">
      <Shot slug="boxing" />
      <div className="hl-veil-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <Chip color="rose" variant="caption">Thursday · 19:00</Chip>
        <p className="mt-2 text-title-1-bold text-text-primary">Hit hard.<br />Breathe harder.</p>
        <p className="mt-1 text-body-regular text-text-secondary">Pads, bags and a lot of shouting. Gloves provided.</p>
        <Button variant="primary" size="small" className="fx-cta mt-4" trailingIcon={RiArrowRightLine}>Reserve a bag</Button>
      </div>
    </FxCard>
  );
}

/* Dumbbell product · 4:5. Pick a weight; the price re-rolls. Appeal: a slow idle bob. */
const WEIGHTS = { "4": 39, "6": 52, "8": 64, "10": 78 } as const;
export function DumbbellProduct() {
  const [w, setW] = useState<keyof typeof WEIGHTS>("6");
  return (
    <FxCard label="Hex dumbbells" className="flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Shot slug="dumbbells" className="hl-bob" />
        <span className="absolute end-4 top-4"><Chip color="orange" variant="caption">Pair</Chip></span>
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between">
          <p className="text-headline-semibold text-text-primary">Soft-touch hex dumbbells</p>
          <p key={w} className="hl-rep text-title-2-semibold text-text-primary tabular-nums">${WEIGHTS[w]}</p>
        </div>
        <Seg label="Weight in kilograms" value={w} onChange={setW} options={[["4", "4 kg"], ["6", "6 kg"], ["8", "8 kg"], ["10", "10 kg"]]} className="w-full" />
        <Button variant="primary" leadingIcon={RiAddLine}>Add to cart</Button>
      </div>
    </FxCard>
  );
}

/* Live HIIT class · 16:9. Countdown ticks; the avatar fan opens on hover (arcs). */
export function LiveClass() {
  const [left, setLeft] = useState(252);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s <= 0 ? 252 : s - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <FxCard label="Live HIIT class" className="fx-fan-host relative min-h-72 sm:aspect-[16/9]">
      <Shot slug="hiit-class" />
      <div className="hl-veil-b absolute inset-0" />
      <div className="absolute start-5 top-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-status-rose-background px-2.5 py-1 text-caption-1-semibold text-status-rose-text">
          <span className="hl-live size-2 rounded-full bg-current" /> Live soon
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5">
        <div>
          <p className="text-title-1-semibold text-text-primary">Full-body burn · 30 min</p>
          <div className="mt-2 flex items-center gap-2">
            <Faces people={[AVATARS.john, AVATARS.aspen, AVATARS.livia, AVATARS.jaydon, AVATARS.michael]} size="size-7" />
            <span className="text-body-2-medium text-text-secondary">+212 joining</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="fx-glass-solid rounded-xl px-3 py-1.5 text-center">
            <p className="text-caption-2-medium text-text-tertiary">Starts in</p>
            <p className="text-headline-semibold text-text-primary tabular-nums" role="timer">{clock(left)}</p>
          </div>
          <Button variant="primary" leadingIcon={RiTimerLine}>Remind me</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* Warm-up sequence · 3:4. Pose to pose: each move holds, then cuts to the next. */
const MOVES = [
  { name: "Neck rolls", s: 20 },
  { name: "Arm circles", s: 30 },
  { name: "Hip openers", s: 30 },
  { name: "Hamstring sweep", s: 40 },
  { name: "Ankle bounces", s: 20 },
];
export function WarmupSequence() {
  const [step, setStep] = useState(0);
  const [on, setOn] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (!on) return;
    timer.current = setInterval(() => setStep((s) => (s + 1) % MOVES.length), 2600);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [on]);
  return (
    <FxCard label="Warm-up sequence" className="relative aspect-[3/4]">
      <Shot slug="stretching" />
      <div className="hl-veil-b absolute inset-0" />
      <div className="absolute inset-x-0 top-0 flex gap-1 p-4" aria-hidden>
        {MOVES.map((m, i) => (
          <span key={m.name} className="h-1 flex-1 overflow-hidden rounded-full bg-background-primary-default/60">
            <span className={cx("block h-full origin-left bg-text-primary transition-transform", i < step ? "scale-x-100 duration-0" : i === step && on ? "scale-x-100 duration-[2600ms] ease-linear" : "scale-x-0 duration-0")} />
          </span>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <Eyebrow>Warm-up · {step + 1} of {MOVES.length}</Eyebrow>
        <p key={step} className="hl-bubble mt-1 text-title-1-semibold text-text-primary" aria-live="polite">{MOVES[step].name}</p>
        <p className="text-body-regular text-text-secondary">{MOVES[step].s} seconds, easy breath.</p>
        <div className="mt-3 flex gap-2">
          <Button variant="primary" size="small" leadingIcon={on ? RiPauseFill : RiPlayFill} onClick={() => setOn((v) => !v)}>{on ? "Pause" : "Resume"}</Button>
          <Button variant="secondary" size="small" leadingIcon={RiFlag2Fill} onClick={() => { setOn(false); setStep(MOVES.length - 1); }}>Skip to last</Button>
        </div>
      </div>
    </FxCard>
  );
}
