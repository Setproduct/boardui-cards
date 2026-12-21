"use client";

import { useEffect, useState } from "react";
import { RiArrowGoBackLine } from "@/components/foundations/icons/remix/RiArrowGoBackLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiFlaskLine } from "@/components/foundations/icons/remix/RiFlaskLine";
import { RiLightbulbFlashLine } from "@/components/foundations/icons/remix/RiLightbulbFlashLine";
import { RiMicFill } from "@/components/foundations/icons/remix/RiMicFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRepeatLine } from "@/components/foundations/icons/remix/RiRepeatLine";
import { RiVolumeUpLine } from "@/components/foundations/icons/remix/RiVolumeUpLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import { FxCard, Photo, usePrefersReducedMotion, vars } from "@/components/application/gallery/fx-kit";
import { EDU } from "./edu-art";

/* 09 — Flashcard, 3:2. Nods once to invite a flip, then turns in 3D. */
export function Flashcard() {
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(12);
  return (
    <FxCard label="Flashcard: Spanish vocabulary" lift={false} className="!overflow-visible !border-0 !bg-transparent">
      <div className="flex items-center justify-between px-1 pb-3 text-caption-1-semibold text-text-tertiary">
        <span>Spanish · Kitchen</span>
        <span className="tabular-nums">{known} / 30 known</span>
      </div>
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? "Show the word" : "Show the translation"}
        className="fx-flip edu-nod block aspect-[3/2] w-full rounded-3xl text-start outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
        data-flipped={flipped}
      >
        <span className="fx-flip-inner block">
          <span className="fx-flip-face flex flex-col items-center justify-center rounded-3xl border border-border-button-default bg-background-primary-default p-6 text-center">
            <span className="text-caption-1-semibold uppercase tracking-wider text-accent-600">noun · feminine</span>
            <span className="mt-2 text-display-3-semibold text-text-primary">la cuchara</span>
            <span className="mt-2 inline-flex items-center gap-1 text-body-2-regular text-text-tertiary">
              <RiVolumeUpLine className="size-4" aria-hidden /> /ku·ˈtʃa·ɾa/
            </span>
            <span className="absolute bottom-4 inline-flex items-center gap-1 text-caption-1-medium text-text-tertiary">
              <RiRepeatLine className="size-3.5" aria-hidden /> Tap to flip
            </span>
          </span>
          <span className="fx-flip-face fx-flip-back flex flex-col items-center justify-center rounded-3xl bg-accent-600 p-6 text-center text-text-white">
            <span className="text-display-3-semibold">the spoon</span>
            <span className="mt-3 max-w-xs text-body-regular opacity-85">“Pásame la cuchara, por favor.” — Pass me the spoon, please.</span>
          </span>
        </span>
      </button>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button variant="secondary" leadingIcon={RiArrowGoBackLine} onClick={() => setFlipped(false)}>Again</Button>
        <Button leadingIcon={RiCheckLine} onClick={() => { setKnown((k) => Math.min(30, k + 1)); setFlipped(false); }}>Got it</Button>
      </div>
    </FxCard>
  );
}

/* 10 — Quiz. Right answer squashes with joy; wrong one shakes its head. */
const OPTIONS = ["Mitochondria", "Ribosome", "Golgi apparatus", "Nucleus"];
const RIGHT = 0;

export function QuizCard() {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  return (
    <FxCard label="Quiz question" className="p-5">
      <div className="flex items-center gap-2">
        <Chip color="cyan" variant="caption">Biology</Chip>
        <span className="text-caption-1-medium text-text-tertiary tabular-nums">Question 3 of 10</span>
      </div>
      <div className="mt-3 flex gap-1" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className={cx("h-1 flex-1 rounded-full", i < 2 ? "bg-status-lime-text" : i === 2 ? "bg-accent-500" : "bg-chart-track")} />
        ))}
      </div>
      <p className="mt-4 text-title-3-semibold text-text-primary">Which organelle is called the powerhouse of the cell?</p>
      <div className="mt-4 flex flex-col gap-2" role="radiogroup" aria-label="Answers">
        {OPTIONS.map((option, i) => {
          const isPicked = picked === i;
          const isRight = i === RIGHT;
          const state = !answered ? "idle" : isRight ? "right" : isPicked ? "wrong" : "muted";
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isPicked}
              disabled={answered}
              onClick={() => setPicked(i)}
              className={cx(
                "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-start text-body-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-border-focus-ring",
                state === "idle" && "border-border-button-default text-text-primary hover:border-border-button-hover hover:bg-background-secondary-default",
                state === "right" && "edu-right border-status-lime-text bg-status-lime-background text-status-lime-text",
                state === "wrong" && "edu-wrong border-border-error-default bg-background-tertiary-error text-text-error-primary",
                state === "muted" && "border-border-button-default text-text-tertiary",
              )}
            >
              <span className={cx("grid size-6 shrink-0 place-items-center rounded-md text-caption-1-bold", state === "idle" || state === "muted" ? "bg-background-secondary-default text-text-secondary" : "bg-background-primary-default")}>
                {state === "right" ? <RiCheckLine className="size-4" aria-hidden /> : state === "wrong" ? <RiCloseLine className="size-4" aria-hidden /> : "ABCD"[i]}
              </span>
              {option}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex min-h-8 items-center justify-between gap-2" aria-live="polite">
        <p className="text-body-2-medium text-text-secondary">
          {!answered ? "Pick one — no penalty for guessing." : picked === RIGHT ? "+10 XP · Nailed it." : "It makes ATP — the cell's fuel."}
        </p>
        {answered ? <Button size="small" variant="secondary" onClick={() => setPicked(null)}>Retry</Button> : null}
      </div>
    </FxCard>
  );
}

/* 11 — Step solver. Pose to pose: each key frame of the algebra appears in turn. */
const STEPS = [
  { eq: "3x + 7 = 22", note: "Start" },
  { eq: "3x = 22 − 7", note: "Move 7 across" },
  { eq: "3x = 15", note: "Simplify" },
  { eq: "x = 5", note: "Divide by 3" },
];

export function StepSolver() {
  const [shown, setShown] = useState(2);
  return (
    <FxCard label="Step-by-step solution" className="flex flex-col !bg-accent-950 p-5 text-text-white">
      <p className="inline-flex items-center gap-1.5 text-caption-1-semibold uppercase tracking-wider opacity-70">
        <RiLightbulbFlashLine className="size-4 text-chart-8" aria-hidden /> Show your work
      </p>
      <ol className="mt-4 flex flex-1 flex-col gap-3 font-mono">
        {STEPS.map((step, i) => (
          <li key={step.eq} className="edu-step flex items-baseline justify-between gap-3" data-on={i < shown}>
            <span className={cx("whitespace-nowrap text-title-3-medium tabular-nums", i === STEPS.length - 1 && "text-chart-2")}>{step.eq}</span>
            <span className="font-sans text-caption-1-medium opacity-60">{step.note}</span>
          </li>
        ))}
      </ol>
      <div className="mt-5 flex items-center gap-2">
        <Button
          size="small"
          onClick={() => setShown((s) => (s >= STEPS.length ? 1 : s + 1))}
        >
          {shown >= STEPS.length ? "Start over" : "Next step"}
        </Button>
        <span className="text-caption-1-medium opacity-60 tabular-nums">{shown} / {STEPS.length}</span>
      </div>
    </FxCard>
  );
}

/* 12 — Speaking drill, 1:1 photo. Hold the mic; the waveform answers. */
export function SpeakingDrill() {
  const [recording, setRecording] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const toggle = () => {
    if (recording) setScore(92);
    else setScore(null);
    setRecording((r) => !r);
  };
  return (
    <FxCard label="Speaking practice" className="aspect-square text-text-white">
      <Photo src={EDU.language} alt="Woman practising a language with headphones" />
      <div className="fx-scrim-call absolute inset-0" />
      <div className="absolute inset-x-4 top-4 flex items-start justify-between">
        <span className="rounded-full fx-glass px-2.5 py-1 text-caption-1-semibold">🇫🇷 French · A2</span>
        <span className="rounded-full fx-glass px-2.5 py-1 text-caption-1-semibold tabular-nums">Day 41</span>
      </div>
      <div className="absolute inset-x-4 bottom-4 flex flex-col items-center gap-3 text-center">
        <p className="text-caption-1-semibold uppercase tracking-wider opacity-75">Say it out loud</p>
        <p className="text-title-2-semibold">« Je voudrais un café, s’il vous plaît. »</p>
        <div className="fx-wave flex h-8 items-center gap-1" data-paused={!recording} aria-hidden>
          {Array.from({ length: 22 }, (_, i) => (
            <span key={i} style={vars({ "--i": i, height: recording ? `${30 + ((i * 41) % 70)}%` : "18%" })} />
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-pressed={recording}
            aria-label={recording ? "Stop recording" : "Start recording"}
            onClick={toggle}
            className={cx(
              "grid size-14 place-items-center rounded-full outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-border-focus-ring",
              recording ? "fx-pulse bg-button-danger text-text-white" : "bg-background-primary-default text-text-primary",
            )}
          >
            <RiMicFill className="size-6" aria-hidden />
          </button>
          {score !== null ? (
            <span className="fx-pop rounded-full bg-status-lime-background px-3 py-1.5 text-caption-1-bold text-status-lime-text tabular-nums" aria-live="polite">
              {score}% native-like
            </span>
          ) : null}
        </div>
      </div>
    </FxCard>
  );
}

/* 13 — Reading notes, paper. A highlighter sweeps each key phrase, overlapping. */
export function ReadingNotes() {
  return (
    <FxCard label="Reading: The Origin of Species, notes" className="flex flex-col !bg-background-secondary-default p-6">
      <div className="flex items-center gap-3">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-xl">
          <Photo src={EDU.library} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-headline-semibold text-text-primary">On the Origin of Species</p>
          <p className="text-caption-1-regular text-text-tertiary">Chapter IV · 18 min read · 3 highlights</p>
        </div>
      </div>
      <p className="mt-5 font-serif text-title-3-regular leading-relaxed text-text-primary">
        It is not the strongest of the species that survives, nor the most intelligent; it is{" "}
        <span className="edu-mark" style={vars({ "--i": 0 })}>the one most adaptable to change</span>. Variation, however slight,{" "}
        <span className="edu-mark" style={vars({ "--i": 1, "--edu-mark": "var(--color-status-cyan-background)" })}>if useful, is preserved</span>{" "}
        — and over{" "}
        <span className="edu-mark" style={vars({ "--i": 2, "--edu-mark": "var(--color-status-rose-background)" })}>countless generations</span>, it compounds.
      </p>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-separator-border pt-4">
        <span className="text-caption-1-medium text-text-tertiary tabular-nums">Page 112 of 502</span>
        <Button size="small" variant="secondary">Turn into flashcards</Button>
      </div>
    </FxCard>
  );
}

/* 14 — Virtual lab. Add drops: each falls, splashes, the flask rises and bubbles. */
export function VirtualLab() {
  const reduced = usePrefersReducedMotion();
  const [drops, setDrops] = useState(3);
  const [falling, setFalling] = useState(0);
  const level = Math.min(85, 25 + drops * 6);
  const ph = Math.max(1, 13 - drops * 1.1).toFixed(1);
  const add = () => {
    setFalling((f) => f + 1);
    setTimeout(() => setDrops((d) => (d >= 10 ? 0 : d + 1)), reduced ? 0 : 480);
  };
  return (
    <FxCard label="Virtual lab: titration" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-caption-1-semibold uppercase tracking-wider text-text-tertiary">
            <RiFlaskLine className="size-4" aria-hidden /> Lab 6
          </p>
          <p className="mt-1 text-title-3-semibold text-text-primary">Acid–base titration</p>
        </div>
        <div className="text-end">
          <p className="text-caption-1-medium text-text-tertiary">pH</p>
          <p key={ph} className="edu-drop text-title-2-semibold text-text-primary tabular-nums">{ph}</p>
        </div>
      </div>
      <div className="relative mx-auto mt-2 h-52 w-40">
        {falling > 0 ? <span key={falling} className="edu-droplet absolute start-1/2 top-0 -ms-1.5 h-4 w-3 rounded-full bg-chart-4" style={vars({ "--fall": "74px" })} aria-hidden /> : null}
        <svg viewBox="0 0 160 208" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <clipPath id="edu-flask">
              <path d="M62 30 h36 v52 l46 96 a14 14 0 0 1 -13 20 h-102 a14 14 0 0 1 -13 -20 l46 -96 z" />
            </clipPath>
          </defs>
          <g clipPath="url(#edu-flask)">
            <rect x="0" y={208 - (level / 100) * 178} width="160" height="208" className="edu-liquid fill-chart-5 transition-[y] duration-700" style={{ fill: `color-mix(in oklab, var(--color-chart-4), var(--color-chart-3) ${drops * 10}%)` }} />
          </g>
          <path d="M62 30 h36 v52 l46 96 a14 14 0 0 1 -13 20 h-102 a14 14 0 0 1 -13 -20 l46 -96 z" fill="none" strokeWidth="3" className="stroke-border-button-hover" />
          <rect x="56" y="22" width="48" height="10" rx="4" className="fill-background-tertiary-default" />
        </svg>
        <div className="pointer-events-none absolute inset-x-6 bottom-2 top-24 overflow-hidden" aria-hidden>
          {[{ x: "30%", s: "7px", d: "2.4s", delay: "0s" }, { x: "55%", s: "10px", d: "3s", delay: ".8s" }, { x: "70%", s: "6px", d: "2.2s", delay: "1.4s" }, { x: "42%", s: "8px", d: "2.8s", delay: "2s" }].map((b) => (
            <span key={b.x} className="edu-bubble" style={vars({ "--x": b.x, "--s": b.s, "--d": b.d, "--delay": b.delay })} />
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-caption-1-medium text-text-secondary tabular-nums">{drops} ml HCl added</span>
        <Button size="small" onClick={add}>{drops >= 10 ? "Reset" : "Add 1 ml"}</Button>
      </div>
    </FxCard>
  );
}

/* 15 — Code challenge, dark editor. Run → tests tick green one by one. */
export function CodeChallenge() {
  const [run, setRun] = useState(0);
  const [passed, setPassed] = useState(0);
  useEffect(() => {
    if (!run) return;
    setPassed(0);
    const ids = [1, 2, 3].map((n) => setTimeout(() => setPassed(n), n * 380));
    return () => ids.forEach(clearTimeout);
  }, [run]);
  const tests = ["returns [] for empty input", "keeps the first duplicate", "handles 10⁵ items < 50ms"];
  return (
    <FxCard label="Code challenge: dedupe" className="flex flex-col !bg-accent-950 text-text-white">
      <div className="flex items-center gap-1.5 border-b border-text-white/10 px-4 py-3">
        {["bg-chart-3", "bg-chart-8", "bg-chart-2"].map((c) => <span key={c} className={cx("size-2.5 rounded-full", c)} aria-hidden />)}
        <span className="ms-2 font-mono text-caption-1-medium opacity-60">dedupe.ts</span>
        <Chip color="orange" variant="caption" className="ms-auto">Medium</Chip>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-body-2-regular leading-6">
        <code>
          <span className="text-chart-5">export function</span> <span className="text-chart-4">dedupe</span>(xs: <span className="text-chart-1">number</span>[]) {"{\n"}
          {"  "}<span className="text-chart-5">const</span> seen = <span className="text-chart-5">new</span> <span className="text-chart-4">Set</span>&lt;<span className="text-chart-1">number</span>&gt;();{"\n"}
          {"  "}<span className="text-chart-5">return</span> xs.<span className="text-chart-4">filter</span>((x) =&gt;{"\n"}
          {"    "}seen.<span className="text-chart-4">has</span>(x) ? <span className="text-chart-3">false</span> : (seen.<span className="text-chart-4">add</span>(x), <span className="text-chart-2">true</span>));{"\n"}
          {"}"}
        </code>
      </pre>
      <ul className="mx-4 flex flex-col gap-1.5 rounded-xl bg-text-white/5 p-3" role="list" aria-live="polite">
        {tests.map((test, i) => {
          const ok = run > 0 && passed > i;
          return (
            <li key={test} className="flex items-center gap-2 font-mono text-caption-1-medium">
              <span className={cx("grid size-4 place-items-center rounded-full transition-colors", ok ? "edu-right bg-chart-2 text-accent-950" : "bg-text-white/15")}>
                {ok ? <RiCheckLine className="size-3" aria-hidden /> : null}
              </span>
              <span className={ok ? "opacity-100" : "opacity-60"}>{test}</span>
            </li>
          );
        })}
      </ul>
      <div className="mt-auto flex items-center justify-between gap-2 p-4">
        <span className="text-caption-1-medium opacity-70 tabular-nums">{passed === 3 ? "All tests pass · +40 XP" : "3 tests"}</span>
        <Button size="small" leadingIcon={RiPlayFill} onClick={() => setRun((r) => r + 1)}>Run</Button>
      </div>
    </FxCard>
  );
}

/* 16 — Sentence builder. Tap words; each hops from the bank into the line. */
const WORDS = ["Ich", "lerne", "jeden", "Tag", "Deutsch"];
const BANK = ["Tag", "Deutsch", "Ich", "jeden", "lerne"];

export function SentenceBuilder() {
  const [line, setLine] = useState<string[]>([]);
  const done = line.length === WORDS.length;
  const correct = done && line.every((w, i) => w === WORDS[i]);
  return (
    <FxCard label="Sentence builder" className="p-5">
      <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Translate</p>
      <p className="mt-1 text-title-3-semibold text-text-primary">I learn German every day.</p>
      <div
        className={cx(
          "mt-4 flex min-h-14 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-2 transition-colors",
          !done ? "border-border-button-hover" : correct ? "edu-right border-status-lime-text bg-status-lime-background" : "edu-wrong border-border-error-default",
        )}
        aria-live="polite"
      >
        {line.map((word, i) => (
          <button
            key={word}
            type="button"
            onClick={() => setLine((l) => l.filter((_, j) => j !== i))}
            className="fx-pop rounded-xl border border-border-button-default bg-background-primary-default px-3 py-1.5 text-body-medium text-text-primary shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            {word}
          </button>
        ))}
        {!line.length ? <span className="px-2 text-body-2-regular text-text-placeholder">Tap words below</span> : null}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {BANK.map((word) => {
          const used = line.includes(word);
          return (
            <button
              key={word}
              type="button"
              disabled={used}
              onClick={() => setLine((l) => [...l, word])}
              className={cx(
                "rounded-xl border px-3 py-1.5 text-body-medium outline-none transition-[transform,opacity] duration-200 active:scale-90 focus-visible:ring-2 focus-visible:ring-border-focus-ring",
                used ? "border-transparent bg-background-secondary-default text-transparent" : "border-border-button-default bg-background-primary-default text-text-primary shadow-xs hover:-translate-y-0.5",
              )}
            >
              {word}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex min-h-8 items-center justify-between">
        <p className="text-body-2-medium text-text-secondary">
          {!done ? `${line.length} / ${WORDS.length} words` : correct ? "Perfekt! +15 XP" : "Verb goes second in German."}
        </p>
        {line.length ? <Button size="small" variant="ghost" onClick={() => setLine([])}>Clear</Button> : null}
      </div>
    </FxCard>
  );
}
