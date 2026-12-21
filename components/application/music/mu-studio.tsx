"use client";

import { useEffect, useRef, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiMicFill } from "@/components/foundations/icons/remix/RiMicFill";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiShoppingBag3Line } from "@/components/foundations/icons/remix/RiShoppingBag3Line";
import { RiStopFill } from "@/components/foundations/icons/remix/RiStopFill";
import { RiSubtractLine } from "@/components/foundations/icons/remix/RiSubtractLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  Bars,
  clock,
  Cover,
  Eyebrow,
  FOCUS,
  FxCard,
  Media,
  peaks,
  Ring,
  Seg,
  Shot,
  tint,
  usePrefersReducedMotion,
  useTicker,
  vars,
} from "@/components/application/music/mu-kit";

/* 13 · Vocal booth · 4:5. Anticipation: recording never starts cold — a
   3-2-1 count-in pops each number in big before the red light comes on. */
export function VocalBooth() {
  const [phase, setPhase] = useState<"idle" | "count" | "rec">("idle");
  const [count, setCount] = useState(3);
  const [takes, setTakes] = useState(4);
  const [t, setT] = useTicker(phase === "rec", 3600);
  useEffect(() => {
    if (phase !== "count") return;
    if (count === 0) {
      setPhase("rec");
      return;
    }
    const id = setTimeout(() => setCount((c) => c - 1), 650);
    return () => clearTimeout(id);
  }, [phase, count]);
  const start = () => {
    setT(0);
    setCount(3);
    setPhase("count");
  };
  const stop = () => {
    setPhase("idle");
    setTakes((n) => n + 1);
  };
  return (
    <FxCard label="Vocal booth recorder" className="relative aspect-[4/5] text-text-white">
      <Shot slug="studio-mic" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-4 top-4 flex items-center justify-between">
        <span className={cx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption-1-bold transition-colors duration-200", phase === "rec" ? "bg-button-danger" : "fx-glass")}>
          <span className={cx("size-1.5 rounded-full bg-text-white", phase === "rec" && "fx-pulse")} aria-hidden />
          {phase === "rec" ? "REC" : "Standby"}
        </span>
        <span className="fx-glass rounded-full px-2.5 py-1 text-caption-1-semibold tabular-nums">Take {takes + (phase === "idle" ? 0 : 1)}</span>
      </div>
      {phase === "count" ? (
        <span key={count} className="mu-count absolute inset-0 grid place-items-center text-large-title-bold" aria-live="assertive">
          {count || "Go"}
        </span>
      ) : null}
      <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3">
        <div>
          <Eyebrow className="text-text-white/70">Lead vocal · verse 2</Eyebrow>
          <p className="text-title-3-semibold">Paper Planes Home</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={phase === "idle" ? start : stop}
            aria-label={phase === "idle" ? "Start recording" : "Stop recording"}
            className={cx("grid size-14 shrink-0 cursor-pointer place-items-center rounded-full bg-text-white transition-transform duration-150 ease-out active:scale-90", FOCUS)}
          >
            <span className={cx("bg-button-danger transition-[border-radius,width,height] duration-200 ease-out", phase === "idle" ? "size-9 rounded-full" : "size-5 rounded-md")} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-headline-semibold tabular-nums">{clock(t)}</p>
            <div className="mt-1 flex h-3 gap-[3px]" aria-hidden>
              {Array.from({ length: 16 }, (_, i) => (
                <span key={i} className={cx("mu-vu flex-1 rounded-sm", i > 12 ? "bg-chart-3" : i > 9 ? "bg-chart-8" : "bg-chart-7")} data-on={phase === "rec"} style={vars({ "--i": i })} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 14 · Synth patch · 16:9. Slow in / out: drag the filter and the curve
   eases into its new shape; the oscillator scrolls at constant speed. */
const WAVES = {
  sine: "M0 20 Q 12.5 0 25 20 T 50 20 T 75 20 T 100 20 T 125 20 T 150 20 T 175 20 T 200 20",
  saw: "M0 34 L25 6 L25 34 L50 6 L50 34 L75 6 L75 34 L100 6 L100 34 L125 6 L125 34 L150 6 L150 34 L175 6 L175 34 L200 6",
  square: "M0 32 L0 8 L12.5 8 L12.5 32 L25 32 L25 8 L37.5 8 L37.5 32 L50 32 L50 8 L62.5 8 L62.5 32 L75 32 L75 8 L87.5 8 L87.5 32 L100 32 L100 8 L112.5 8 L112.5 32 L125 32 L125 8 L137.5 8 L137.5 32 L150 32 L150 8 L162.5 8 L162.5 32 L175 32 L175 8 L187.5 8 L187.5 32 L200 32",
} as const;
type Wave = keyof typeof WAVES;
export function SynthPatch() {
  const [wave, setWave] = useState<Wave>("saw");
  const [cutoff, setCutoff] = useState(62);
  const [res, setRes] = useState(40);
  const fx = 20 + cutoff * 1.6;
  const peak = 50 - res * 0.36;
  const curve = `M0 50 L0 50 C 0 30, ${fx - 30} 30, ${fx - 12} 30 S ${fx - 4} ${peak}, ${fx} ${peak} S ${fx + 14} 56, ${fx + 40} 80 L200 80 L0 80 Z`;
  return (
    <FxCard label="Synth patch editor" className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <Media slug="synth" className="aspect-[16/10] min-w-0 sm:aspect-auto sm:h-full">
        <Chip color="orange" variant="caption" className="absolute start-4 top-4">Patch 042 · Glass Lead</Chip>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Eyebrow>Oscillator</Eyebrow>
          <Seg label="Waveform" value={wave} onChange={setWave} options={[["sine", "Sine"], ["saw", "Saw"], ["square", "Square"]] as const} />
        </div>
        <div className="h-10 overflow-hidden rounded-lg bg-background-secondary-default" aria-hidden>
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-[200%]">
            <g className="mu-osc">
              <path d={WAVES[wave]} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" className="stroke-chart-1-active" />
            </g>
          </svg>
        </div>
        <div className="relative h-20 overflow-hidden rounded-lg bg-background-secondary-default" aria-hidden>
          <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="absolute inset-0 size-full">
            <path d={curve} className="mu-morph fill-chart-5/25 stroke-chart-5-active" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="absolute end-2 top-1.5 text-caption-2-semibold text-text-tertiary tabular-nums">{Math.round(200 + cutoff * 180)} Hz</span>
        </div>
        <Slider label="Cutoff" value={cutoff} onChange={(v) => setCutoff(v as number)} minValue={0} maxValue={100} showTooltip={false} />
        <Slider label="Resonance" value={res} onChange={(v) => setRes(v as number)} minValue={0} maxValue={100} showTooltip={false} />
      </div>
    </FxCard>
  );
}

/* 17 · Piano practice · 3:2. Squash & stretch: a key dips and squashes under
   the finger; the next note to play glows so the eye knows where to go. */
const WHITE = ["C", "D", "E", "F", "G", "A", "B", "C²", "D²", "E²"];
const BLACK = [0, 1, 3, 4, 5, 7, 8];
const SONG = [0, 0, 4, 4, 5, 5, 4];
export function PianoPractice() {
  const [step, setStep] = useState(0);
  const [miss, setMiss] = useState<number | null>(null);
  const [pressed, setPressed] = useState<{ k: number; n: number } | null>(null);
  const done = step >= SONG.length;
  const press = (k: number) => {
    setPressed((p) => ({ k, n: (p?.n ?? 0) + 1 }));
    if (done) return;
    if (k === SONG[step]) {
      setStep((s) => s + 1);
      setMiss(null);
    } else setMiss(k);
  };
  return (
    <FxCard label="Piano practice" className="flex flex-col">
      <Media slug="piano-hands" ratio="3/2">
        <div className="lf-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
          <div>
            <Eyebrow>Day 12 · warm-up</Eyebrow>
            <p className="text-title-3-semibold text-text-primary">Twinkle, Twinkle</p>
          </div>
          <span className="text-body-2-semibold text-text-secondary tabular-nums" aria-live="polite">
            {done ? "Nailed it" : `${step}/${SONG.length} notes`}
          </span>
        </div>
      </Media>
      <div className="p-4">
        <div className="relative flex h-28 gap-[3px]" role="group" aria-label="Keyboard">
          {WHITE.map((n, k) => (
            <button
              key={n}
              type="button"
              aria-label={n}
              onClick={() => press(k)}
              className={cx(
                "relative flex flex-1 cursor-pointer items-end justify-center rounded-b-lg border border-border-button-default bg-background-primary-default pb-1.5 text-caption-2-semibold text-text-tertiary transition-colors duration-150",
                !done && SONG[step] === k && "mu-next bg-accent-50 text-accent-600",
                miss === k && "bg-status-rose-background",
                FOCUS,
              )}
            >
              <span key={pressed?.k === k ? pressed.n : 0} className={cx("absolute inset-0 rounded-b-lg", pressed?.k === k && "mu-key")} aria-hidden />
              {n}
            </button>
          ))}
          {BLACK.map((k) => (
            <span key={k} className="pointer-events-none absolute top-0 h-[58%] w-[6%] -translate-x-1/2 rounded-b-md bg-text-primary" style={{ insetInlineStart: `${(k + 1) * 10}%` }} aria-hidden />
          ))}
        </div>
        {done ? (
          <Button variant="secondary" size="small" className="mt-3 w-full" onClick={() => setStep(0)}>Play again</Button>
        ) : null}
      </div>
    </FxCard>
  );
}

/* 15 · Beat maker · step sequencer. Timing: the playhead is clock time, so
   it moves on a hard step; only lit cells flash when it passes. */
const ROWS = ["Kick", "Snare", "Hat", "Clap"];
const START = [
  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
];
export function BeatMaker() {
  const [grid, setGrid] = useState(START);
  const [on, setOn] = useState(false);
  const [step] = useTicker(on, 16, 0, 125);
  return (
    <FxCard label="Beat maker" className="grid md:flex-1 md:grid-cols-[0.9fr_1.4fr]">
      <Media slug="producer" className="aspect-[16/10] min-w-0 md:aspect-auto md:h-full">
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-4 text-text-white">
          <p className="text-headline-semibold">Late-night loop</p>
          <p className="text-body-2-medium text-text-white/75">120 BPM · 4/4 · 1 bar</p>
        </div>
      </Media>
      <div className="flex flex-col justify-center gap-5 p-5">
        <div className="flex items-center justify-between gap-3">
          <Eyebrow>Step sequencer</Eyebrow>
          <div className="flex gap-2">
            <Button variant="ghost" size="small" onClick={() => setGrid(ROWS.map(() => Array(16).fill(0)))}>Clear</Button>
            <Button size="small" leadingIcon={on ? RiPauseFill : RiPlayFill} onClick={() => setOn((v) => !v)}>{on ? "Stop" : "Play"}</Button>
          </div>
        </div>
        <div className="grid gap-1.5">
          {ROWS.map((r, ri) => (
            <div key={r} className="flex items-center gap-2">
              <span className="w-10 shrink-0 text-caption-1-semibold text-text-tertiary">{r}</span>
              <div className="grid flex-1 grid-cols-16 gap-[3px]" role="group" aria-label={`${r} steps`}>
                {grid[ri]!.map((v, ci) => (
                  <button
                    key={ci}
                    type="button"
                    aria-pressed={!!v}
                    aria-label={`${r} step ${ci + 1}`}
                    onClick={() => setGrid((g) => g.map((row, a) => (a === ri ? row.map((x, b) => (b === ci ? 1 - x : x)) : row)))}
                    className={cx(
                      "aspect-square cursor-pointer rounded-[4px] transition-[background-color,transform] duration-100 active:scale-90",
                      v ? "" : ci % 4 === 0 ? "bg-background-tertiary-default" : "bg-background-secondary-default",
                      on && step === ci && (v ? "mu-flash" : "ring-1 ring-border-button-hover"),
                      FOCUS,
                    )}
                    style={v ? { background: `var(--color-chart-${[3, 8, 4, 5][ri]})` } : undefined}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 18 · Podcast episode · 3:2. Timing: playback speed changes how fast the
   played region sweeps across the waveform — the clip moves, not the bars. */
const CHAPTERS = [
  ["0:00", "Cold open"],
  ["6:40", "How the album started"],
  ["21:15", "Writing in a van"],
  ["38:02", "Listener questions"],
];
export function PodcastEpisode() {
  const [on, setOn] = useState(false);
  const [speed, setSpeed] = useState<"1" | "1.5" | "2">("1");
  const total = 2880;
  const [t, setT] = useState(940);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setT((v) => (v + Number(speed) * 6) % total), 200);
    return () => clearInterval(id);
  }, [on, speed]);
  const pct = (t / total) * 100;
  const wf = peaks(64, 5);
  return (
    <FxCard label="Podcast episode: Off the Record" className="flex flex-col">
      <Media slug="podcast-duo" ratio="3/2">
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-4 text-text-white">
          <Eyebrow className="text-text-white/70">Off the Record · Ep. 87</Eyebrow>
          <p className="text-title-3-semibold">Making a record in a van</p>
        </div>
      </Media>
      <div className="flex flex-col gap-3 p-5">
        <button
          type="button"
          aria-label="Seek"
          className={cx("relative h-10 cursor-pointer", FOCUS)}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setT(Math.round(((e.clientX - r.left) / r.width) * total));
          }}
        >
          {[false, true].map((played) => (
            <span
              key={String(played)}
              className={cx("absolute inset-0 flex items-center gap-[2px]", played ? "text-accent-500" : "text-chart-track")}
              style={played ? { clipPath: `inset(0 ${100 - pct}% 0 0)`, transition: "clip-path 200ms linear" } : undefined}
              aria-hidden
            >
              {wf.map((h, i) => <span key={i} className="flex-1 rounded-full bg-current" style={{ height: `${h * 100}%` }} />)}
            </span>
          ))}
        </button>
        <div className="flex items-center justify-between text-caption-1-medium text-text-tertiary tabular-nums">
          <span>{clock(t)}</span>
          <span>-{clock(total - t)}</span>
        </div>
        <div className="flex items-center gap-3">
          <IconButton icon={on ? RiPauseFill : RiPlayFill} aria-label={on ? "Pause" : "Play"} onClick={() => setOn((v) => !v)} />
          <Seg label="Playback speed" value={speed} onChange={setSpeed} options={[["1", "1×"], ["1.5", "1.5×"], ["2", "2×"]] as const} />
        </div>
        <ul className="flex flex-col">
          {CHAPTERS.map(([at, name], i) => {
            const [m, s] = at.split(":").map(Number);
            const sec = m! * 60 + s!;
            const next = CHAPTERS[i + 1] ? (() => { const [a, b] = CHAPTERS[i + 1]![0]!.split(":").map(Number); return a! * 60 + b!; })() : total;
            const current = t >= sec && t < next;
            return (
              <li key={at}>
                <button type="button" onClick={() => setT(sec)} className={cx("flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-start hover:bg-background-secondary-default", FOCUS)}>
                  <span className="w-10 text-caption-1-semibold text-text-tertiary tabular-nums">{at}</span>
                  <span className={cx("flex-1 truncate text-body-2-medium", current ? "text-text-primary" : "text-text-secondary")}>{name}</span>
                  {current ? <Bars n={3} playing={on} className="text-accent-500" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </FxCard>
  );
}

/* 19 · Ukulele course · 4:5. Appeal: a friendly, rounded course card where
   finishing the last lesson pops a badge with a boing. */
const LESSONS = ["Hold it right", "Four easy chords", "Your first strum"];
export function UkuleleCourse() {
  const [done, setDone] = useState([true, false, false]);
  const n = done.filter(Boolean).length;
  return (
    <FxCard label="Ukulele for beginners" className="relative aspect-[4/5]">
      <Shot slug="kid-ukulele" />
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid flex flex-col gap-3 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <Ring pct={n / 3} size={52} width={6} stroke="stroke-chart-8-active">
              <span className="text-caption-1-bold text-text-primary tabular-nums">{n}/3</span>
            </Ring>
            <div className="min-w-0 flex-1">
              <Eyebrow>Week 1 · 15 min a day</Eyebrow>
              <p className="text-headline-semibold text-text-primary">Ukulele in a week</p>
            </div>
            {n === 3 ? <span className="mu-badge grid size-10 place-items-center rounded-full text-title-3-bold" style={tint(8, 80)} aria-label="Week complete">★</span> : null}
          </div>
          <ul className="flex flex-col gap-1">
            {LESSONS.map((l, i) => (
              <li key={l}>
                <button
                  type="button"
                  aria-pressed={done[i]}
                  onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                  className={cx("flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-1.5 py-1 text-start transition-colors hover:bg-background-secondary-default", FOCUS)}
                >
                  <span className={cx("grid size-5 place-items-center rounded-full border-2 transition-[background-color,border-color] duration-200", done[i] ? "border-chart-8-active bg-chart-8-active" : "border-border-button-hover")}>
                    <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
                      <path d="M3.5 8.5 L6.5 11 L12.5 5" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mu-check stroke-text-primary" data-on={done[i]} />
                    </svg>
                  </span>
                  <span className={cx("text-body-2-semibold transition-colors", done[i] ? "text-text-tertiary line-through" : "text-text-primary")}>{l}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </FxCard>
  );
}

/* 16 · Metronome · square. Arcs + slow in / out: the pendulum swings on an
   arc and eases at both ends, exactly where a real one slows to turn. */
export function Metronome() {
  const [bpm, setBpm] = useState(96);
  const [on, setOn] = useState(true);
  const reduced = usePrefersReducedMotion();
  return (
    <FxCard label="Metronome" className="flex aspect-square flex-col items-center justify-between p-5" >
      <div className="flex w-full items-center justify-between">
        <Eyebrow>Metronome</Eyebrow>
        <Chip color="soft" variant="caption">4/4 · Andante</Chip>
      </div>
      <div className="relative h-[46%] w-full" style={vars({ "--beat": `${60 / bpm}s` })} aria-hidden>
        <svg viewBox="0 0 200 120" className="absolute inset-0 size-full">
          <path d="M60 116 L84 8 L116 8 L140 116 Z" className="fill-background-secondary-default stroke-border-button-default" strokeWidth="1.5" />
          {[-2, -1, 0, 1, 2].map((i) => <line key={i} x1={100 + i * 10} x2={100 + i * 10} y1="96" y2="104" strokeWidth="1.5" className="stroke-border-button-hover" />)}
        </svg>
        <span className="mu-pendulum absolute bottom-[12%] start-1/2 h-[84%] w-[3px] -translate-x-1/2 rounded-full bg-text-primary" data-on={on && !reduced}>
          <span className="absolute start-1/2 top-[22%] h-3 w-5 -translate-x-1/2 rounded-sm bg-accent-500" />
        </span>
      </div>
      <div className="flex w-full items-center justify-between gap-3">
        <IconButton icon={RiSubtractLine} aria-label="Slower" onClick={() => setBpm((b) => Math.max(40, b - 4))} />
        <button type="button" onClick={() => setOn((v) => !v)} aria-pressed={on} className={cx("cursor-pointer rounded-xl px-3 text-center", FOCUS)}>
          <span className="block text-display-4-bold text-text-primary tabular-nums">{bpm}</span>
          <span className="block text-caption-1-medium text-text-tertiary">{on ? "BPM · tap to stop" : "Paused · tap to start"}</span>
        </button>
        <IconButton icon={RiAddLine} aria-label="Faster" onClick={() => setBpm((b) => Math.min(208, b + 4))} />
      </div>
    </FxCard>
  );
}

/* 20 · Tuner. Follow-through: pick a string and the needle swings past
   centre, comes back, and settles — then the readout turns green. */
const STRINGS = [
  ["E", 82.41, -34],
  ["A", 110.0, 22],
  ["D", 146.83, -18],
  ["G", 196.0, 41],
  ["B", 246.94, -27],
  ["e", 329.63, 12],
] as const;
export function GuitarTuner() {
  const [s, setS] = useState(1);
  const [cents, setCents] = useState(0);
  useEffect(() => {
    setCents(STRINGS[s]![2]);
    const id = setTimeout(() => setCents(0), 700);
    return () => clearTimeout(id);
  }, [s]);
  const ok = cents === 0;
  return (
    <FxCard label="Guitar tuner" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <div>
          <Eyebrow>Tuner · standard</Eyebrow>
          <p className="text-headline-semibold text-text-primary">{STRINGS[s]![1]} Hz</p>
        </div>
        <span className={cx("rounded-full px-2.5 py-1 text-caption-1-semibold transition-colors duration-300", ok ? "bg-status-lime-background text-status-lime-text" : "bg-status-orange-background text-status-orange-text")} aria-live="polite">
          {ok ? "In tune" : `${cents > 0 ? "+" : ""}${cents} cents`}
        </span>
      </div>
      <div className="relative mx-auto aspect-[2/1] w-full max-w-64 overflow-hidden" aria-hidden>
        <svg viewBox="0 0 200 100" className="absolute inset-0 size-full">
          {Array.from({ length: 21 }, (_, i) => {
            const a = ((i - 10) * 6 * Math.PI) / 180;
            const long = i % 5 === 0;
            const r2 = (v: number) => Math.round(v * 100) / 100;
            return <line key={i} x1={r2(100 + Math.sin(a) * 88)} y1={r2(100 - Math.cos(a) * 88)} x2={r2(100 + Math.sin(a) * (long ? 74 : 80))} y2={r2(100 - Math.cos(a) * (long ? 74 : 80))} strokeWidth={long ? 2 : 1.2} className={i === 10 ? "stroke-chart-7" : "stroke-border-button-hover"} />;
          })}
        </svg>
        <span className="mu-needle absolute bottom-0 start-1/2 h-[86%] w-[3px] -translate-x-1/2 rounded-full" style={{ transform: `translateX(-50%) rotate(${cents * 1.6}deg)`, background: ok ? "var(--color-chart-7-active)" : "var(--color-chart-3-active)" }} />
        <span className="absolute -bottom-2 start-1/2 size-5 -translate-x-1/2 rounded-full bg-text-primary" />
      </div>
      <div className="grid grid-cols-6 gap-1.5" role="radiogroup" aria-label="String">
        {STRINGS.map(([n], i) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={i === s}
            onClick={() => setS(i)}
            className={cx(
              "h-10 cursor-pointer rounded-xl text-body-semibold transition-[transform,background-color,color] duration-150 ease-out active:scale-95",
              i === s ? "bg-button-primary text-text-white" : "bg-background-secondary-default text-text-primary hover:bg-background-secondary-hover",
              FOCUS,
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </FxCard>
  );
}

/* 21 · Mixer · 4 channels. Overlapping action: every meter keeps its own
   rhythm; mute one and it falls away while the rest keep going. */
const CHANNELS = [
  { k: "Vox", tone: 3, d: 620 },
  { k: "Gtr", tone: 8, d: 780 },
  { k: "Bass", tone: 5, d: 940 },
  { k: "Drums", tone: 1, d: 520 },
];
export function MixerChannels() {
  const [mute, setMute] = useState([false, false, true, false]);
  const [solo, setSolo] = useState<number | null>(null);
  return (
    <FxCard label="Mixer" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <div>
          <Eyebrow>Mix · Static Bloom</Eyebrow>
          <p className="text-headline-semibold text-text-primary">Channel strip</p>
        </div>
        <Chip color="soft" variant="caption">-6.2 dB master</Chip>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {CHANNELS.map((c, i) => {
          const live = solo === null ? !mute[i] : solo === i;
          return (
            <div key={c.k} className="flex flex-col items-center gap-2">
              <div className="relative flex h-28 w-full justify-center gap-1 rounded-xl bg-background-secondary-default p-2" aria-hidden>
                {[0, 1].map((side) => (
                  <span key={side} className="relative h-full w-2 overflow-hidden rounded-full bg-background-tertiary-default">
                    <span className="mu-meter absolute inset-0 rounded-full" data-live={live} style={{ background: `linear-gradient(to top, var(--color-chart-${c.tone}) 70%, var(--color-chart-3))`, ...vars({ "--d": `${c.d + side * 90}ms` }) }} />
                  </span>
                ))}
              </div>
              <span className="text-caption-1-semibold text-text-primary">{c.k}</span>
              <div className="flex gap-1">
                <button type="button" aria-pressed={mute[i]} aria-label={`Mute ${c.k}`} onClick={() => setMute((m) => m.map((v, j) => (j === i ? !v : v)))} className={cx("size-7 cursor-pointer rounded-md text-caption-2-bold transition-colors", mute[i] ? "bg-status-rose-background text-status-rose-text" : "bg-background-secondary-default text-text-tertiary", FOCUS)}>M</button>
                <button type="button" aria-pressed={solo === i} aria-label={`Solo ${c.k}`} onClick={() => setSolo((s) => (s === i ? null : i))} className={cx("size-7 cursor-pointer rounded-md text-caption-2-bold transition-colors", solo === i ? "bg-status-yellow-background text-status-yellow-text" : "bg-background-secondary-default text-text-tertiary", FOCUS)}>S</button>
              </div>
            </div>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 23 · Voice memo · hold. Straight-ahead action: the waveform is drawn bar
   by bar as you hold — nothing is pre-posed, it grows from what you do. */
export function VoiceMemo() {
  const [holding, setHolding] = useState(false);
  const [bars, setBars] = useState<number[]>([]);
  const [saved, setSaved] = useState<string[]>(["Hook idea · 0:12"]);
  const seq = useRef(0);
  useEffect(() => {
    if (!holding) return;
    const id = setInterval(() => {
      seq.current++;
      setBars((b) => [...b, 0.2 + (((seq.current * 53) % 89) / 89) * 0.8].slice(-48));
    }, 90);
    return () => clearInterval(id);
  }, [holding]);
  const finish = () => {
    if (!holding) return;
    setHolding(false);
    if (bars.length > 3) setSaved((s) => [`Voice memo ${s.length + 1} · 0:${String(Math.round(bars.length * 0.09)).padStart(2, "0")}`, ...s].slice(0, 3));
  };
  return (
    <FxCard label="Voice memo" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <div>
          <Eyebrow>Ideas</Eyebrow>
          <p className="text-headline-semibold text-text-primary">Hum it before you lose it</p>
        </div>
      </div>
      <div className="flex h-14 items-center justify-end gap-[3px] overflow-hidden rounded-xl bg-background-secondary-default px-3" aria-hidden>
        {bars.length === 0 ? <p className="w-full text-center text-body-2-medium text-text-tertiary">Hold the mic to record</p> : null}
        {bars.map((h, i) => <span key={i} className="mu-grow w-[3px] shrink-0 rounded-full bg-chart-3-active" style={{ height: `${h * 100}%` }} />)}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Hold to record a voice memo"
          aria-pressed={holding}
          onPointerDown={() => {
            setBars([]);
            setHolding(true);
          }}
          onPointerUp={finish}
          onPointerLeave={finish}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !holding) {
              e.preventDefault();
              setBars([]);
              setHolding(true);
            }
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") finish();
          }}
          className={cx("relative grid size-12 shrink-0 cursor-pointer touch-none select-none place-items-center rounded-full bg-button-danger text-text-white transition-transform duration-150 ease-out", holding ? "scale-110" : "active:scale-95", FOCUS)}
        >
          {holding ? <span className="fx-pulse absolute inset-0 rounded-full text-chart-3" aria-hidden /> : null}
          {holding ? <RiStopFill className="size-5" aria-hidden /> : <RiMicFill className="size-5" aria-hidden />}
        </button>
        <ul className="min-w-0 flex-1">
          {saved.map((s, i) => (
            <li key={s} className={cx("truncate text-body-2-medium", i === 0 ? "mu-in text-text-primary" : "text-text-tertiary")}>{s}</li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 24 · Rhyme finder. Overlapping action: tap a word in the line and its
   rhymes tumble in one after another, never as a block. */
const RHYMES: Record<string, string[]> = {
  night: ["light", "bright", "flight", "tonight", "alright", "ignite"],
  city: ["pretty", "pity", "witty", "gritty", "committee"],
  heart: ["start", "apart", "art", "chart", "depart"],
  home: ["roam", "foam", "chrome", "alone", "poem"],
};
export function RhymeFinder() {
  const [word, setWord] = useState("night");
  const line = ["Driving", "through the", "city", "at", "night,", "my", "heart", "still", "heading", "home"];
  return (
    <FxCard label="Rhyme finder" className="flex flex-col gap-4 p-5">
      <div>
        <Eyebrow>Lyric pad · verse 1</Eyebrow>
        <p className="mt-2 flex flex-wrap gap-x-1.5 gap-y-1 text-title-3-medium text-text-primary">
          {line.map((w, i) => {
            const key = w.replace(/[^a-z]/gi, "").toLowerCase();
            return RHYMES[key] ? (
              <button
                key={i}
                type="button"
                aria-pressed={key === word}
                onClick={() => setWord(key)}
                className={cx("cursor-pointer rounded-md px-1 underline decoration-dotted decoration-2 underline-offset-4 transition-colors duration-150", key === word ? "bg-accent-50 text-accent-700 decoration-accent-500" : "decoration-border-button-hover hover:bg-background-secondary-default", FOCUS)}
              >
                {w}
              </button>
            ) : (
              <span key={i} className="text-text-secondary">{w}</span>
            );
          })}
        </p>
      </div>
      <div>
        <p className="text-caption-1-semibold text-text-tertiary">Rhymes with “{word}”</p>
        <div key={word} className="mt-2 flex flex-wrap gap-1.5">
          {RHYMES[word]!.map((r, i) => (
            <span key={r} className="mu-in rounded-full px-2.5 py-1 text-body-2-semibold text-text-primary" style={{ ...tint([5, 4, 7, 8, 3, 1][i]!, 30), ...vars({ "--i": i }) }}>{r}</span>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 22 · Loop pack · preview. Follow-through: the bag icon bumps after you
   add a loop, and the count keeps rolling a moment after the click. */
const LOOPS = [
  { k: "Chrome Keys", bpm: 92, key: "Am", tone: 5 },
  { k: "Liquid Bass", bpm: 92, key: "Am", tone: 1 },
  { k: "Glass Pluck", bpm: 120, key: "F", tone: 4 },
  { k: "Dust Drums", bpm: 88, key: "—", tone: 8 },
];
export function LoopPack() {
  const [playing, setPlaying] = useState<number | null>(null);
  const [bag, setBag] = useState<number[]>([]);
  return (
    <FxCard label="Loop pack: Liquid Chrome" className="flex flex-col">
      <div className="flex items-center gap-4 p-5 pb-3">
        <Cover slug="album-a" className="size-20 rounded-2xl" />
        <div className="min-w-0 flex-1">
          <Eyebrow>Sample pack · 48 loops</Eyebrow>
          <p className="text-headline-semibold text-text-primary">Liquid Chrome</p>
          <p className="text-body-2-medium text-text-tertiary">Royalty-free · WAV · stems</p>
        </div>
        <span className="relative" aria-live="polite">
          <RiShoppingBag3Line key={bag.length} className={cx("size-6 text-foreground-icon-primary", bag.length && "fx-cart-bump")} aria-label={`${bag.length} in bag`} />
          {bag.length ? <span className="absolute -end-2 -top-2 grid size-5 place-items-center rounded-full bg-accent-500 text-caption-2-bold text-text-white">{bag.length}</span> : null}
        </span>
      </div>
      <ul className="flex flex-col px-3 pb-3">
        {LOOPS.map((l, i) => (
          <li key={l.k} className="relative flex items-center gap-3 overflow-hidden rounded-xl px-2 py-2 hover:bg-background-secondary-default">
            {playing === i ? <span className="mu-loop absolute inset-y-0 start-0 w-full origin-left" style={tint(l.tone, 22)} aria-hidden /> : null}
            <IconButton size="small" icon={playing === i ? RiPauseFill : RiPlayFill} aria-label={`${playing === i ? "Stop" : "Preview"} ${l.k}`} onClick={() => setPlaying((p) => (p === i ? null : i))} className="relative" />
            <span className="relative min-w-0 flex-1">
              <span className="block truncate text-body-2-semibold text-text-primary">{l.k}</span>
              <span className="block text-caption-1-medium text-text-tertiary tabular-nums">{l.bpm} BPM · {l.key}</span>
            </span>
            <button
              type="button"
              aria-pressed={bag.includes(i)}
              aria-label={bag.includes(i) ? `Remove ${l.k}` : `Add ${l.k} for $2`}
              onClick={() => setBag((b) => (b.includes(i) ? b.filter((x) => x !== i) : [...b, i]))}
              className={cx("relative inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg px-2.5 text-caption-1-semibold transition-[transform,background-color,color] duration-150 ease-out active:scale-95", bag.includes(i) ? "bg-accent-500 text-text-white" : "bg-background-secondary-default text-text-primary", FOCUS)}
            >
              {bag.includes(i) ? <RiCheckLine className="size-4" aria-hidden /> : null}
              {bag.includes(i) ? "Added" : "$2"}
            </button>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}
