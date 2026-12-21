"use client";

import { useEffect, useState } from "react";
import { RiCalendarLine } from "@/components/foundations/icons/remix/RiCalendarLine";
import { RiMailOpenLine } from "@/components/foundations/icons/remix/RiMailOpenLine";
import { RiMailSendLine } from "@/components/foundations/icons/remix/RiMailSendLine";
import { RiMicLine } from "@/components/foundations/icons/remix/RiMicLine";
import { RiMicOffLine } from "@/components/foundations/icons/remix/RiMicOffLine";
import { RiPhoneFill } from "@/components/foundations/icons/remix/RiPhoneFill";
import { RiPhoneLine } from "@/components/foundations/icons/remix/RiPhoneLine";
import { RiSparkling2Fill } from "@/components/foundations/icons/remix/RiSparkling2Fill";
import { RiStickyNoteLine } from "@/components/foundations/icons/remix/RiStickyNoteLine";
import { RiVideoOnLine } from "@/components/foundations/icons/remix/RiVideoOnLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Faces, Photo, usePrefersReducedMotion, vars } from "@/components/application/gallery/fx-kit";
import { ART } from "./crm-art";
import { Img } from "@/components/foundations/image/img";

/* 20 — Live call, dark 9:16 phone-ish card. Waveform is the secondary action. */
export function LiveCall() {
  const [muted, setMuted] = useState(false);
  const [seconds, setSeconds] = useState(252);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const time = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  return (
    <FxCard label="Live call with Sofia Alvarez" className="flex aspect-[9/16] max-h-[34rem] flex-col text-text-white">
      <Photo src={ART.agent} />
      <div className="fx-scrim-call absolute inset-0" />
      <div className="relative flex h-full flex-col items-center p-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full fx-glass px-2.5 py-1 text-caption-1-semibold">
          <span className="size-1.5 animate-pulse rounded-full bg-status-rose-text" aria-hidden /> Recording
        </span>
        <div className="mt-auto">
          <p className="inline-flex items-center gap-2 text-caption-1-semibold uppercase tracking-wider opacity-80">
            <span className="fx-pulse size-2 rounded-full bg-status-lime-text text-status-lime-text" aria-hidden />
            Connected · {time}
          </p>
          <p className="mt-1 text-title-1-semibold">Sofia Alvarez</p>
          <p className="text-body-regular opacity-80">Ops lead · Kumo Robotics</p>
        </div>
        <div className="fx-wave mt-5 flex h-10 items-center gap-1 text-text-white" data-paused={muted} aria-hidden>
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} style={vars({ "--i": i, height: `${30 + ((i * 37) % 70)}%` })} />
          ))}
        </div>
        <p className="mt-3 rounded-xl fx-glass px-3 py-2 text-body-2-regular">
          <RiSparkling2Fill className="me-1 inline size-3.5 text-chart-4" aria-hidden />
          He mentioned budget freezes twice — offer quarterly billing.
        </p>
        <div className="mt-5 flex items-center gap-4">
          <button
            type="button"
            aria-pressed={muted}
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={() => setMuted((m) => !m)}
            className="grid size-12 place-items-center rounded-full fx-glass outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            {muted ? <RiMicOffLine className="size-5" aria-hidden /> : <RiMicLine className="size-5" aria-hidden />}
          </button>
          <button
            type="button"
            aria-label="Hang up"
            className="grid size-14 place-items-center rounded-full bg-button-danger outline-none transition-transform hover:rotate-[135deg] active:scale-90 focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            <RiPhoneFill className="size-6" aria-hidden />
          </button>
          <button type="button" aria-label="Add note" className="grid size-12 place-items-center rounded-full fx-glass outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-border-focus-ring">
            <RiStickyNoteLine className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </FxCard>
  );
}

/* 21 — Meeting, landscape 4:3 photo + agenda. */
export function MeetingCard() {
  return (
    <FxCard label="Meeting: QBR with Nordlicht" className="fx-fan-host flex flex-col">
      <div className="relative aspect-[16/9]">
        <Photo src={ART.meeting} />
        <div className="absolute start-4 top-4 overflow-hidden rounded-xl bg-background-primary-default text-center shadow-md">
          <p className="bg-accent-500 px-3 py-0.5 text-caption-2-bold uppercase text-text-white">Dec</p>
          <p className="px-3 py-0.5 text-title-2-bold text-text-primary">04</p>
        </div>
        <span className="absolute end-4 top-4 inline-flex items-center gap-1 rounded-full fx-glass-solid px-2.5 py-1 text-caption-1-semibold text-text-primary">
          <span className="size-1.5 animate-pulse rounded-full bg-status-lime-text" aria-hidden /> In 25 min
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-title-3-semibold text-text-primary">Quarterly business review</p>
        <p className="mt-0.5 inline-flex items-center gap-1 text-body-2-regular text-text-secondary">
          <RiCalendarLine className="size-3.5" aria-hidden /> Thu, 10:00–11:00 CET · Nordlicht AG
        </p>
        <ol className="fx-stagger mt-3 flex flex-col gap-1.5 text-body-regular text-text-secondary">
          {["Usage review & seat growth", "EU residency timeline", "Renewal terms"].map((item, i) => (
            <li key={item} className="flex gap-2" style={vars({ "--i": i })}>
              <span className="text-text-tertiary tabular-nums">{i + 1}.</span> {item}
            </li>
          ))}
        </ol>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <Faces people={[AVATARS.ann, AVATARS.michael, AVATARS.livia, AVATARS.aspen]} size="size-7" />
          <Button size="small" leadingIcon={RiVideoOnLine}>Join</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 22 — Email thread preview. Envelope tilts; open & click rates as dots. */
export function EmailSequence() {
  const steps = [
    { day: "Day 1", subject: "Quick idea for Lumen's onboarding", opened: true, replied: false },
    { day: "Day 4", subject: "The 3-minute version (video)", opened: true, replied: false },
    { day: "Day 9", subject: "Should I close your file?", opened: true, replied: true },
  ];
  return (
    <FxCard label="Email sequence" className="p-5">
      <div className="flex items-center gap-3">
        <span className="fx-wiggle grid size-10 place-items-center rounded-xl bg-status-blue-background text-status-blue-text">
          <RiMailSendLine className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-headline-semibold text-text-primary">Outbound · Health-tech VPs</p>
          <p className="text-caption-1-regular text-text-tertiary">Kianna Vaccaro · step 3 of 3</p>
        </div>
      </div>
      <ol className="relative mt-4 flex flex-col gap-3 border-s-2 border-dashed border-separator-border ps-5">
        {steps.map((step, i) => (
          <li key={step.day} className="fx-stagger relative" style={vars({ "--i": i })}>
            <span className={cx("absolute -start-[1.72rem] top-1 size-3 rounded-full ring-4 ring-background-primary-default", step.replied ? "bg-status-lime-text" : "bg-accent-500")} aria-hidden />
            <div style={vars({ "--i": i })}>
              <p className="text-caption-1-semibold text-text-tertiary">{step.day}</p>
              <p className="text-body-medium text-text-primary">{step.subject}</p>
              <p className="mt-0.5 inline-flex gap-3 text-caption-1-medium text-text-secondary">
                <span className="inline-flex items-center gap-1"><RiMailOpenLine className="size-3.5" aria-hidden /> Opened</span>
                {step.replied ? <span className="text-status-lime-text">↩ Replied</span> : null}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-separator-border pt-4 text-center">
        {[["68%", "Open"], ["22%", "Click"], ["9%", "Reply"]].map(([v, l]) => (
          <div key={l}>
            <p className="text-title-3-semibold text-text-primary tabular-nums">{v}</p>
            <p className="text-caption-1-medium text-text-tertiary">{l}</p>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 23 — AI next-best-action. Typewriter text, shimmering title. */
const SUGGESTION =
  "Elena opened the pricing PDF 4 times since Monday. Send the ROI one-pager and propose a 20-min call Thursday.";

export function AiNextAction() {
  const reduced = usePrefersReducedMotion();
  const [chars, setChars] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setChars((c) => (c >= SUGGESTION.length ? c : c + 2)), 28);
    return () => clearInterval(id);
  }, [reduced]);
  const visible = reduced ? SUGGESTION.length : chars;
  const done = visible >= SUGGESTION.length;
  return (
    <FxCard label="AI suggested next action" className="relative p-5">
      <div aria-hidden className="pointer-events-none absolute -end-16 -top-16 size-48 rounded-full bg-accent-500 opacity-15 blur-3xl" />
      <p className="inline-flex items-center gap-1.5 text-caption-1-semibold uppercase tracking-wider">
        <RiSparkling2Fill className="size-4 text-accent-500" aria-hidden />
        <span className="fx-shimmer">Next best action</span>
      </p>
      <p className={cx("mt-3 min-h-[4.5rem] text-headline-medium text-text-primary", !done && "fx-caret")}>
        <span className="sr-only">{SUGGESTION}</span>
        <span aria-hidden>{SUGGESTION.slice(0, visible)}</span>
      </p>
      <div className={cx("mt-4 flex flex-wrap gap-2 transition-[opacity,transform] duration-300", done ? "opacity-100" : "translate-y-1 opacity-0")}>
        <Button size="small" leadingIcon={RiMailSendLine}>Draft email</Button>
        <Button size="small" variant="secondary" leadingIcon={RiPhoneLine}>Schedule call</Button>
        <Button size="small" variant="ghost">Dismiss</Button>
      </div>
      <p className="mt-3 text-caption-1-regular text-text-tertiary">Confidence 82% · based on 14 signals</p>
    </FxCard>
  );
}

/* 24 — Task checklist. Squash & stretch on the box, strike draws across. */
export function TaskChecklist() {
  const [tasks, setTasks] = useState([
    { id: 1, label: "Send revised quote to Harbor", due: "Today", done: false },
    { id: 2, label: "Prep QBR deck for Nordlicht", due: "Tomorrow", done: false },
    { id: 3, label: "Log call notes — Kumo", due: "Today", done: true },
    { id: 4, label: "Intro Aiko to solutions team", due: "Fri", done: false },
  ]);
  const left = tasks.filter((t) => !t.done).length;
  return (
    <FxCard label="My tasks" className="p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-3-semibold text-text-primary">My day</p>
        <p className="text-body-2-medium text-text-tertiary tabular-nums">{left} left</p>
      </div>
      <ul className="mt-3 flex flex-col" role="list">
        {tasks.map((task) => (
          <li key={task.id}>
            <label className="fx-check flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-background-secondary-default" data-checked={task.done}>
              <input
                type="checkbox"
                className="peer sr-only"
                checked={task.done}
                onChange={() => setTasks((all) => all.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t)))}
              />
              <span className={cx("fx-check-box grid size-5 shrink-0 place-items-center rounded-md border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-border-focus-ring", task.done ? "border-accent-500 bg-accent-500 text-text-white" : "border-border-button-hover")}>
                <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
                  <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark" />
                </svg>
              </span>
              <span className={cx("fx-strike flex-1 text-body-regular", task.done ? "text-text-tertiary" : "text-text-primary")}>{task.label}</span>
              <Chip color={task.due === "Today" && !task.done ? "orange" : "soft"} variant="caption">{task.due}</Chip>
            </label>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 25 — NPS pulse. Faces squash when picked. */
const FACES = ["😡", "🙁", "😐", "🙂", "🤩"];

export function NpsPulse() {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <FxCard label="Customer sentiment survey" className="flex flex-col p-5 text-center">
      <div className="mx-auto">
        <Img src={AVATARS.aspen} alt="" className="mx-auto size-12 rounded-full object-cover" />
        <p className="mt-3 text-headline-semibold text-text-primary">How was onboarding with Aspen?</p>
        <p className="text-body-2-regular text-text-tertiary">Bloom &amp; Stem · sent 2h ago</p>
      </div>
      <div className="mt-5 flex justify-center gap-2" role="radiogroup" aria-label="Rating">
        {FACES.map((face, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={picked === i}
            aria-label={`${i + 1} of 5`}
            data-picked={picked === i}
            onClick={() => setPicked(i)}
            className={cx(
              "fx-face grid size-11 place-items-center rounded-full text-2xl outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
              picked === i ? "bg-accent-100" : "bg-background-secondary-default grayscale-[60%]",
              picked !== null && picked !== i && "opacity-50",
            )}
          >
            {face}
          </button>
        ))}
      </div>
      <p className="mt-4 min-h-5 text-body-2-medium text-text-secondary" aria-live="polite">
        {picked === null ? "Tap a face" : picked >= 3 ? "Thanks! We'll pass it on to Aspen." : "Sorry — a CSM will reach out today."}
      </p>
    </FxCard>
  );
}

/* 26 — Customer story, editorial 4:5 with a pull quote. */
export function CustomerStory() {
  return (
    <FxCard label="Customer story: Bloom & Stem" className="flex aspect-[4/5] flex-col text-text-white">
      <Photo src={ART.cafe} />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative mt-auto p-6">
        <p className="font-serif text-6xl leading-none opacity-60" aria-hidden>“</p>
        <blockquote className="-mt-4 text-title-2-medium">
          We stopped losing catering orders in inboxes. Every request is a deal now.
        </blockquote>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-body-2-regular opacity-80">Hannah Moreau, owner · Café Lune</p>
          <span className="rounded-full fx-glass px-2.5 py-1 text-caption-1-bold tabular-nums">+38% repeat</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 27 — Segment strip, ultra-wide 21:9 marquee of verticals. */
export function SegmentMarquee() {
  const tiles = [
    { src: ART.warehouse, label: "Logistics", count: 214 },
    { src: ART.florist, label: "Retail", count: 388 },
    { src: ART.studio, label: "Architecture", count: 96 },
    { src: ART.conference, label: "Events", count: 152 },
    { src: ART.cafe, label: "Hospitality", count: 301 },
  ];
  return (
    <FxCard label="Customer segments" className="p-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-body-medium text-text-secondary">Segments</p>
          <p className="mt-1 text-title-3-semibold text-text-primary">1,151 accounts across 5 verticals</p>
        </div>
        <Button size="small" variant="secondary">Build audience</Button>
      </div>
      <div className="mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <ul className="fx-marquee flex w-max gap-3" role="list">
          {[...tiles, ...tiles].map((tile, i) => (
            <li key={i} aria-hidden={i >= tiles.length || undefined} className="relative h-40 w-56 shrink-0 overflow-hidden rounded-2xl text-text-white">
              <Img src={tile.src} alt="" className="absolute inset-0 size-full object-cover" />
              <div className="fx-scrim-b absolute inset-0" />
              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between">
                <p className="text-headline-semibold">{tile.label}</p>
                <p className="text-caption-1-semibold tabular-nums opacity-90">{tile.count}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}
