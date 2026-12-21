"use client";

import { useEffect, useState } from "react";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiCalendarCheckLine } from "@/components/foundations/icons/remix/RiCalendarCheckLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiMapPin2Line } from "@/components/foundations/icons/remix/RiMapPin2Line";
import { RiSendPlane2Fill } from "@/components/foundations/icons/remix/RiSendPlane2Fill";
import { RiSparkling2Fill } from "@/components/foundations/icons/remix/RiSparkling2Fill";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiUserAddLine } from "@/components/foundations/icons/remix/RiUserAddLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Faces, Photo, usePrefersReducedMotion, vars } from "@/components/application/gallery/fx-kit";
import { EDU } from "./edu-art";
import { Img } from "@/components/foundations/image/img";

/* 25 — Live class, 9:16 vertical. Hearts float up on arcs — the secondary action. */
export function LiveClass() {
  const reduced = usePrefersReducedMotion();
  const [hearts, setHearts] = useState<{ id: number; dx: number }[]>([]);
  const [viewers, setViewers] = useState(1284);
  const send = () => {
    if (reduced) return;
    const id = Date.now() + Math.random();
    setHearts((h) => [...h.slice(-10), { id, dx: Math.round(Math.random() * 40 - 20) }]);
    setTimeout(() => setHearts((h) => h.filter((x) => x.id !== id)), 2400);
  };
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setViewers((v) => v + Math.round(Math.random() * 6 - 2));
      send();
    }, 1600);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
  return (
    <FxCard label="Live class: Watercolour basics" className="flex aspect-[9/16] max-h-[36rem] flex-col text-text-white">
      <Photo src={EDU.live} alt="Teacher streaming a live class" />
      <div className="fx-scrim-call absolute inset-0" />
      <div className="relative flex items-center gap-2 p-4">
        <span className="rounded-md bg-button-danger px-1.5 py-0.5 text-caption-1-bold uppercase">Live</span>
        <span className="rounded-md fx-glass px-1.5 py-0.5 text-caption-1-semibold tabular-nums">👁 {viewers.toLocaleString("en-US")}</span>
      </div>
      {hearts.map((h) => (
        <RiHeart3Fill key={h.id} className="edu-heart size-6 text-chart-3" style={vars({ "--dx": `${h.dx}px` })} aria-hidden />
      ))}
      <div className="relative mt-auto flex flex-col gap-2 p-4">
        <ul className="fx-stagger flex flex-col gap-1.5 text-body-2-regular" role="list" aria-label="Chat">
          {[
            { name: "aspen", text: "the wet-on-wet trick 🤯" },
            { name: "jaydon", text: "what brush size is that?" },
            { name: "livia", text: "#12 round I think!" },
          ].map((m, i) => (
            <li key={m.text} className="flex items-center gap-2" style={vars({ "--i": i + 2 })}>
              <Img src={AVATARS[m.name as keyof typeof AVATARS]} alt="" className="size-6 rounded-full object-cover" />
              <span><span className="text-body-2-semibold">{m.name}</span> <span className="opacity-90">{m.text}</span></span>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex items-center gap-2">
          <p className="flex-1 truncate rounded-full fx-glass px-3.5 py-2 text-body-2-regular opacity-80">Say something…</p>
          <button
            type="button"
            aria-label="Send a heart"
            onClick={send}
            className="grid size-10 place-items-center rounded-full fx-glass outline-none transition-transform active:scale-75 focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            <RiHeart3Fill className="size-5 text-chart-3" aria-hidden />
          </button>
        </div>
      </div>
    </FxCard>
  );
}

/* 26 — Tutor profile, split 3:4 photo + facts. Slot chips spring when picked. */
export function TutorProfile() {
  const slots = ["Mon 17:00", "Tue 09:30", "Wed 18:00", "Thu 12:00"];
  const [slot, setSlot] = useState<string | null>(null);
  return (
    <FxCard label="Tutor: Daniel Okafor" className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="relative aspect-[3/4] sm:aspect-auto">
        <Photo src={EDU.tutor} alt="Daniel Okafor" />
        <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full fx-glass px-2 py-1 text-caption-1-semibold text-text-white">
          <RiStarFill className="size-3.5 text-chart-8" aria-hidden /> 4.98
        </span>
      </div>
      <div className="flex flex-col p-5">
        <div className="flex items-center gap-1.5">
          <Chip color="blue" variant="caption">Math</Chip>
          <Chip color="soft" variant="caption">Physics</Chip>
        </div>
        <p className="mt-2 text-title-2-semibold text-text-primary">Daniel Okafor</p>
        <p className="text-body-2-regular text-text-secondary">Former Cambridge lecturer · 22 yrs teaching</p>
        <dl className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-background-secondary-default p-3 text-center">
          {[["1,840", "Lessons"], ["312", "Students"], ["<1h", "Replies"]].map(([v, l]) => (
            <div key={l}>
              <dd className="text-headline-semibold text-text-primary tabular-nums">{v}</dd>
              <dt className="text-caption-2-medium text-text-tertiary">{l}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-caption-1-semibold text-text-tertiary">Next free slots</p>
        <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Time slot">
          {slots.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={slot === s}
              onClick={() => setSlot(s)}
              className={cx(
                "rounded-xl border px-2.5 py-1.5 text-caption-1-semibold tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-border-focus-ring",
                slot === s ? "fx-pop border-accent-500 bg-accent-50 text-accent-600" : "border-border-button-default text-text-secondary hover:border-border-button-hover",
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2 pt-4">
          <Button className="flex-1" leadingIcon={RiCalendarCheckLine} disabled={!slot}>
            {slot ? `Book ${slot}` : "Pick a slot"}
          </Button>
          <Button variant="secondary" aria-label="Message" leadingIcon={RiChat3Line} />
        </div>
        <p className="mt-2 text-caption-1-regular text-text-tertiary">$48 / 50 min · first lesson free</p>
      </div>
    </FxCard>
  );
}

/* 27 — Study group, a talking card. Typing dots overlap in time; join fans the faces. */
export function StudyGroup() {
  const [joined, setJoined] = useState(false);
  return (
    <FxCard label="Study group: Organic chemistry" className="fx-fan-host flex flex-col p-5">
      <div className="flex items-start gap-3">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-2xl">
          <Photo src={EDU.chemistry} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-headline-semibold text-text-primary">Orgo night owls</p>
          <p className="text-caption-1-regular text-text-tertiary">Study group · 14 members · 3 online</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2.5 rounded-2xl bg-background-secondary-default p-3">
        <div className="flex items-end gap-2">
          <Img src={AVATARS.maria} alt="" className="size-6 rounded-full object-cover" />
          <p className="max-w-[80%] rounded-2xl rounded-es-md bg-background-primary-default px-3 py-2 text-body-2-regular text-text-primary">Anyone get #7? The SN2 one 😩</p>
        </div>
        <div className="flex flex-row-reverse items-end gap-2">
          <Img src={AVATARS.john} alt="" className="size-6 rounded-full object-cover" />
          <p className="max-w-[80%] rounded-2xl rounded-ee-md bg-accent-500 px-3 py-2 text-body-2-regular text-text-white">Backside attack → inversion. Drawing it now</p>
        </div>
        <div className="flex items-end gap-2">
          <Img src={AVATARS.aspen} alt="" className="size-6 rounded-full object-cover" />
          <p className="edu-typing flex gap-1 rounded-2xl rounded-es-md bg-background-primary-default px-3 py-3" aria-label="Aspen is typing">
            {[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-foreground-icon-tertiary" style={vars({ "--i": i })} />)}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <Faces people={[AVATARS.maria, AVATARS.john, AVATARS.aspen, AVATARS.livia, AVATARS.michael]} size="size-7" />
        <Button size="small" variant={joined ? "secondary" : "primary"} leadingIcon={joined ? RiChat3Line : RiUserAddLine} onClick={() => setJoined((j) => !j)}>
          {joined ? "Open chat" : "Join group"}
        </Button>
      </div>
    </FxCard>
  );
}

/* 28 — AI tutor, gradient glow. The answer streams; hints chips stagger after. */
const ANSWER = "Think of a derivative as a speedometer: it tells you how fast the function is changing right now, not where it is.";

export function AiTutor() {
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (reduced) return;
    setN(0);
    const id = setInterval(() => setN((c) => (c >= ANSWER.length ? c : c + 2)), 26);
    return () => clearInterval(id);
  }, [reduced, run]);
  const shown = reduced ? ANSWER.length : n;
  const done = shown >= ANSWER.length;
  return (
    <FxCard label="AI tutor" className="relative flex flex-col p-5">
      <div aria-hidden className="pointer-events-none absolute -start-20 -top-24 size-64 rounded-full bg-chart-5 opacity-20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -end-16 size-56 rounded-full bg-chart-1 opacity-20 blur-3xl" />
      <p className="relative inline-flex items-center gap-1.5 text-caption-1-semibold uppercase tracking-wider">
        <RiSparkling2Fill className="size-4 text-chart-5" aria-hidden /> <span className="fx-shimmer">Ask Ada · AI tutor</span>
      </p>
      <p className="relative ms-auto mt-4 max-w-[85%] rounded-2xl rounded-ee-md bg-background-secondary-default px-3 py-2 text-body-2-regular text-text-primary">
        I don't get derivatives. Explain like I'm 12?
      </p>
      <p className={cx("relative mt-3 min-h-[4.5rem] text-headline-medium text-text-primary", !done && "fx-caret")}>
        <span className="sr-only">{ANSWER}</span>
        <span aria-hidden>{ANSWER.slice(0, shown)}</span>
      </p>
      <div className={cx("relative mt-3 flex flex-wrap gap-1.5 transition-[opacity,transform] duration-300", done ? "opacity-100" : "translate-y-1 opacity-0")}>
        {["Show a graph", "Give me a practice problem", "Simpler please"].map((chip) => (
          <button key={chip} type="button" onClick={() => setRun((r) => r + 1)} className="rounded-full border border-border-button-default px-3 py-1.5 text-caption-1-semibold text-text-secondary outline-none transition-colors hover:border-border-button-hover hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring">
            {chip}
          </button>
        ))}
      </div>
      <div className="relative mt-4 flex items-center gap-2 rounded-2xl border border-border-button-default bg-background-primary-default p-1.5 ps-3.5">
        <span className="flex-1 text-body-2-regular text-text-placeholder">Ask a follow-up…</span>
        <Button size="small" aria-label="Send" leadingIcon={RiSendPlane2Fill} />
      </div>
    </FxCard>
  );
}

/* 29 — Event ticket. Tear the stub: anticipation, then follow-through as it falls. */
export function OpenDayTicket() {
  const [torn, setTorn] = useState(false);
  return (
    <FxCard label="Open day ticket" lift={false} className="!overflow-visible !border-0 !bg-transparent">
      <div className="flex">
        <div className="fx-ticket relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-s-3xl text-text-white" style={vars({ "--notch": "50%" })}>
          <Photo src={EDU.campus} alt="University campus quad at golden hour" />
          <div className="fx-scrim-b absolute inset-0" />
          <div className="relative mt-auto p-5 pt-24">
            <p className="text-caption-1-semibold uppercase tracking-wider opacity-80">Open day · Admit one</p>
            <p className="mt-1 text-title-2-semibold">Hartwell University</p>
            <p className="mt-1 inline-flex items-center gap-1 text-body-2-regular opacity-85">
              <RiMapPin2Line className="size-3.5" aria-hidden /> North quad · Sat, Mar 14 · 10:00
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setTorn((t) => !t)}
          aria-pressed={torn}
          aria-label={torn ? "Restore stub" : "Tear stub to check in"}
          className="edu-stub flex w-24 shrink-0 flex-col items-center justify-center gap-2 rounded-e-3xl border-s-2 border-dashed border-separator-border bg-chart-8 p-3 text-center text-accent-950 outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          data-torn={torn}
        >
          <span className="text-caption-2-bold uppercase tracking-wider [writing-mode:vertical-rl]">Check in</span>
          <span className="font-mono text-caption-1-bold">A-118</span>
        </button>
      </div>
      <p className="mt-2 px-1 text-caption-1-medium text-text-tertiary" aria-live="polite">
        {torn ? "Checked in ✓ — tap the gap to reset." : "Tear the stub to check in."}
      </p>
    </FxCard>
  );
}

/* 30 — Today's timetable. A breathing "now" line; past rows step back. */
const CLASSES = [
  { time: "09:00", end: "10:30", title: "Macroeconomics", room: "Hall B", color: "bg-chart-4" },
  { time: "11:00", end: "12:00", title: "Studio: Typography", room: "Studio 3", color: "bg-chart-3" },
  { time: "13:30", end: "15:00", title: "Data structures lab", room: "Lab 214", color: "bg-chart-2" },
  { time: "16:00", end: "17:00", title: "Cello ensemble", room: "Music wing", color: "bg-chart-5" },
];

export function Timetable() {
  const now = 1;
  return (
    <FxCard label="Today's timetable" className="p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-3-semibold text-text-primary">Today</p>
        <p className="text-body-2-medium text-text-tertiary">Tue, Dec 1</p>
      </div>
      <ol className="fx-stagger relative mt-4 flex flex-col gap-2" role="list">
        {CLASSES.map((c, i) => (
          <li key={c.title} className={cx("relative flex gap-3", i < now && "opacity-45")} style={vars({ "--i": i })}>
            <span className="w-11 shrink-0 pt-2.5 text-caption-1-semibold text-text-tertiary tabular-nums">{c.time}</span>
            <div className={cx("relative flex flex-1 items-center gap-3 overflow-hidden rounded-xl border p-2.5 ps-4", i === now ? "border-border-button-hover bg-background-secondary-default" : "border-border-button-default")}>
              <span className={cx("absolute inset-y-0 start-0 w-1.5", c.color)} aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="truncate text-body-medium text-text-primary">{c.title}</p>
                <p className="text-caption-1-regular text-text-tertiary tabular-nums">{c.time}–{c.end} · {c.room}</p>
              </div>
              {i === now ? <Chip color="rose" variant="caption">Now</Chip> : null}
            </div>
            {i === now ? (
              <span className="edu-now absolute -bottom-1 start-12 end-0 h-0.5 bg-status-rose-text text-status-rose-text" aria-label="Current time 11:40" />
            ) : null}
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 31 — Alumni outcome, 21:9 ultra-wide. Graduation photo with stats that count up. */
function useCount(target: number, play: boolean, ms = 1400) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!play) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - start) / ms));
      setV(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [play, target, ms]);
  return v;
}

function Stat({ value, suffix, label, play }: { value: number; suffix: string; label: string; play: boolean }) {
  const v = useCount(value, play);
  return (
    <div>
      <p className="text-display-4-semibold tabular-nums">{v.toLocaleString("en-US")}{suffix}</p>
      <p className="text-body-2-regular opacity-80">{label}</p>
    </div>
  );
}

export function AlumniOutcome() {
  return (
    <FxCard label="Graduate outcomes" className="aspect-[21/9] min-h-[20rem] text-text-white">
      {(play) => (
        <>
          <Photo src={EDU.graduation} alt="Graduates throwing caps into the sky" />
          <div className="fx-scrim-b absolute inset-0" />
          <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-md">
              <p className="text-caption-1-semibold uppercase tracking-wider opacity-80">Class of 2026 · outcomes report</p>
              <p className="mt-1 text-title-1-semibold text-balance">They came to learn. They left with offers.</p>
            </div>
            <div className="flex flex-wrap gap-8">
              <Stat value={94} suffix="%" label="hired within 6 months" play={play} />
              <Stat value={41} suffix="%" label="average salary jump" play={play} />
              <Stat value={2180} suffix="" label="hiring partners" play={play} />
            </div>
            <a href="#" className="fx-cta inline-flex items-center gap-1 rounded-full fx-glass px-3.5 py-2 text-body-2-semibold outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring">
              Read the report <RiArrowRightUpLine className="size-4" aria-hidden />
            </a>
          </div>
        </>
      )}
    </FxCard>
  );
}
