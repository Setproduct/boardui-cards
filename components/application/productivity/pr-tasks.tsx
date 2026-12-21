"use client";

import { useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiCalendarLine } from "@/components/foundations/icons/remix/RiCalendarLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiFireFill } from "@/components/foundations/icons/remix/RiFireFill";
import { RiFlagLine } from "@/components/foundations/icons/remix/RiFlagLine";
import { RiHashtag } from "@/components/foundations/icons/remix/RiHashtag";
import { RiInboxArchiveLine } from "@/components/foundations/icons/remix/RiInboxArchiveLine";
import { RiTimeLine } from "@/components/foundations/icons/remix/RiTimeLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  Eyebrow,
  FOCUS,
  Faces,
  FxCard,
  Odometer,
  Paper,
  Priority,
  Ring,
  Shot,
  Tick,
  vars,
} from "@/components/application/productivity/pr-kit";
import { Img } from "@/components/foundations/image/img";

/* 01 · Today hero · 21:9. Slow in / slow out: the desk drifts in over
   twenty-eight seconds, so the morning feels alive without moving at you.
   Ticking a task sweeps the ring to its new value. */
const TODAY = [
  { id: "a", t: "Send Q3 plan to Mara", at: "09:30" },
  { id: "b", t: "Review onboarding copy", at: "11:00" },
  { id: "c", t: "Ship the pricing page", at: "15:00" },
];
export function TodayHero() {
  const [done, setDone] = useState<string[]>(["a"]);
  const pct = done.length / TODAY.length;
  return (
    <FxCard label="Today" className="relative min-h-[30rem] sm:aspect-[21/9] sm:min-h-[20rem]">
      <Shot slug="desk-morning" className="pr-drift" />
      <div className="lf-veil-s absolute inset-0" />
      <div className="lf-veil-b absolute inset-0 sm:hidden" />
      <div className="relative flex h-full max-w-xl flex-col justify-between gap-6 p-6 sm:p-10">
        <div>
          <Eyebrow>Tuesday, 14 October</Eyebrow>
          <h3 className="mt-2 text-display-4-bold text-balance text-text-primary">Good morning, Mara</h3>
          <p className="mt-2 max-w-[40ch] text-body-regular text-text-secondary">Three things matter today. Everything else can wait until Thursday.</p>
        </div>
        <div className="flex items-end gap-5">
          <ul className="fx-glass-solid flex min-w-0 flex-1 flex-col gap-1 rounded-2xl p-2">
            {TODAY.map((task) => {
              const on = done.includes(task.id);
              return (
                <li key={task.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    data-checked={on}
                    onClick={() => setDone((d) => (on ? d.filter((x) => x !== task.id) : [...d, task.id]))}
                    className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-start transition-colors hover:bg-background-secondary-default", FOCUS)}
                  >
                    <Tick on={on} round />
                    <span className={cx("fx-strike min-w-0 flex-1 truncate text-body-medium", on ? "text-text-tertiary" : "text-text-primary")}>{task.t}</span>
                    <span className="text-caption-1-medium text-text-tertiary tabular-nums">{task.at}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <Ring pct={pct} size={92} width={9} stroke="stroke-accent-500" className="hidden shrink-0 sm:inline-grid">
            <span className="text-headline-semibold text-text-primary tabular-nums">{done.length}/3</span>
          </Ring>
        </div>
      </div>
    </FxCard>
  );
}

/* 02 · Task list · compact. Squash & stretch: the box squashes as the tick
   lands, then the strike-through draws across like a pen. */
const LIST = [
  { t: "Draft launch email", p: 3 as const, tag: "Marketing" },
  { t: "Book venue for offsite", p: 2 as const, tag: "Ops" },
  { t: "Reply to Jonas about API limits", p: 2 as const, tag: "Eng" },
  { t: "Water the office plants", p: 1 as const, tag: "Life" },
];
export function TaskList() {
  const [done, setDone] = useState([false, true, false, false]);
  const left = done.filter((d) => !d).length;
  return (
    <FxCard label="Task list" className="flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-headline-semibold text-text-primary">Inbox</p>
          <p className="text-caption-1-medium text-text-tertiary" aria-live="polite">{left} open · {4 - left} done</p>
        </div>
        <Button size="small" variant="secondary" leadingIcon={RiAddLine}>Add</Button>
      </div>
      <ul className="fx-stagger flex flex-col">
        {LIST.map((task, i) => (
          <li key={task.t} style={vars({ "--i": i })} className="border-t border-separator-border first:border-t-0">
            <button
              type="button"
              role="checkbox"
              aria-checked={done[i]}
              data-checked={done[i]}
              onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
              className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-lg py-2.5 text-start", FOCUS)}
            >
              <Tick on={done[i]} />
              <span className={cx("fx-strike min-w-0 flex-1 truncate text-body-medium", done[i] ? "text-text-tertiary" : "text-text-primary")}>{task.t}</span>
              <Chip variant="caption" color="soft">{task.tag}</Chip>
              <Priority level={task.p} />
            </button>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 03 · Kanban · 16:9. Arcs + squash & stretch: "move" sends a card to the
   next column; it drops in from above, squashes on landing and settles. */
type Col = "todo" | "doing" | "done";
const COLS: [Col, string, string][] = [
  ["todo", "To do", "bg-foreground-icon-quaternary"],
  ["doing", "In progress", "bg-status-orange-text"],
  ["done", "Done", "bg-status-lime-text"],
];
const START: { id: number; t: string; col: Col; who: string; tag: string }[] = [
  { id: 1, t: "Empty state illustrations", col: "todo", who: AVATARS.aspen, tag: "Design" },
  { id: 2, t: "Billing webhooks retry", col: "todo", who: AVATARS.john, tag: "Backend" },
  { id: 3, t: "Onboarding checklist v2", col: "doing", who: AVATARS.kianna, tag: "Product" },
  { id: 4, t: "Release notes 4.2", col: "done", who: AVATARS.michael, tag: "Docs" },
];
export function KanbanBoard() {
  const [cards, setCards] = useState(START.map((c) => ({ ...c, n: 0 })));
  const move = (id: number) =>
    setCards((all) =>
      all.map((c) => (c.id === id ? { ...c, col: c.col === "todo" ? "doing" : c.col === "doing" ? "done" : "todo", n: c.n + 1 } : c)),
    );
  return (
    <FxCard label="Sprint board" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <Eyebrow>Sprint 24 · 6 days left</Eyebrow>
          <p className="text-headline-semibold text-text-primary">Onboarding revamp</p>
        </div>
        <Faces people={[AVATARS.aspen, AVATARS.john, AVATARS.kianna, AVATARS.michael]} size="size-7" />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {COLS.map(([col, label, dot]) => {
          const list = cards.filter((c) => c.col === col);
          return (
            <section key={col} aria-label={label} className="flex min-h-40 flex-col gap-2 rounded-2xl bg-background-secondary-default p-2">
              <p className="flex items-center gap-2 px-1.5 pt-1 text-caption-1-semibold text-text-secondary">
                <span className={cx("size-2 rounded-full", dot)} />
                {label}
                <span className="ms-auto tabular-nums text-text-tertiary">{list.length}</span>
              </p>
              {list.map((c) => (
                <article key={`${c.id}-${c.n}`} className={cx("pr-nudge-host flex flex-col gap-2 rounded-xl border border-border-button-default bg-background-primary-default p-3 shadow-xs", c.n > 0 && "pr-land")}>
                  <p className={cx("text-body-2-semibold", col === "done" ? "text-text-tertiary line-through" : "text-text-primary")}>{c.t}</p>
                  <div className="flex items-center gap-2">
                    <Img src={c.who} alt="" className="size-5 rounded-full object-cover" />
                    <span className="text-caption-1-medium text-text-tertiary">{c.tag}</span>
                    <button
                      type="button"
                      onClick={() => move(c.id)}
                      aria-label={`Move “${c.t}” to ${col === "todo" ? "In progress" : col === "doing" ? "Done" : "To do"}`}
                      className={cx("ms-auto grid size-6 cursor-pointer place-items-center rounded-md text-foreground-icon-secondary transition-colors hover:bg-background-secondary-default", FOCUS)}
                    >
                      <RiArrowRightLine className="pr-nudge size-4 rtl:-scale-x-100" aria-hidden />
                    </button>
                  </div>
                </article>
              ))}
            </section>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 04 · Task detail · 4:5 with cover. Overlapping action: the subtasks
   arrive one after another and the progress bar follows the last one. */
const SUBS = ["Collect feedback from 12 interviews", "Cluster into themes", "Write the one-pager", "Present at Friday review"];
export function TaskDetail() {
  const [done, setDone] = useState([true, true, false, false]);
  const pct = done.filter(Boolean).length / SUBS.length;
  return (
    <FxCard label="Task: Research synthesis" className="flex flex-col">
      <div className="relative aspect-[16/7] overflow-hidden">
        <Shot slug="sticky-wall" />
        <span className="absolute start-4 top-4"><Chip variant="caption" color="purple">Research</Chip></span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <p className="text-title-3-semibold text-text-primary">Synthesise onboarding interviews</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-caption-1-medium text-text-secondary">
            <span className="flex items-center gap-1"><RiCalendarLine className="size-4 text-foreground-icon-tertiary" aria-hidden />Due Fri, 17 Oct</span>
            <span className="flex items-center gap-1"><RiFlagLine className="size-4 text-status-rose-text" aria-hidden />High</span>
            <span className="fx-fan-host ms-auto"><Faces people={[AVATARS.livia, AVATARS.ann]} size="size-6" /></span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-background-tertiary-default" aria-hidden>
            <span className="block h-full rounded-full bg-accent-500 transition-[width] duration-500 ease-out" style={{ width: `${pct * 100}%` }} />
          </div>
          <span className="text-caption-1-semibold text-text-secondary tabular-nums">{Math.round(pct * 100)}%</span>
        </div>
        <ul className="fx-stagger flex flex-col gap-0.5">
          {SUBS.map((s, i) => (
            <li key={s} style={vars({ "--i": i })}>
              <button
                type="button"
                role="checkbox"
                aria-checked={done[i]}
                data-checked={done[i]}
                onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                className={cx("fx-check flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1.5 text-start hover:bg-background-secondary-default", FOCUS)}
              >
                <Tick on={done[i]} round />
                <span className={cx("fx-strike text-body-2-medium", done[i] ? "text-text-tertiary" : "text-text-primary")}>{s}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 05 · Sticky notes · 1:1. Follow-through: hover a note and it lifts, then
   its corner curls a beat later — the paper keeps moving after the hand. */
const NOTES = [
  { tone: "yellow" as const, tilt: -3, t: "Ask Jonas re: rate limits", by: "Mon" },
  { tone: "pink" as const, tilt: 2, t: "Retro: fewer meetings on Wed?", by: "Tue" },
  { tone: "mint" as const, tilt: -1, t: "Ship it, then polish ✦", by: "Wed" },
  { tone: "blue" as const, tilt: 3, t: "Book dentist (really)", by: "Thu" },
];
export function StickyNotes() {
  return (
    <FxCard label="Sticky notes" className="fx-dotgrid flex aspect-square flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Pinboard</p>
        <Button size="small" variant="secondary" leadingIcon={RiAddLine}>Note</Button>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-4 p-1">
        {NOTES.map((n) => (
          <div key={n.t} className="pr-note-host">
            <Paper tone={n.tone} className="pr-note flex h-full flex-col justify-between gap-2 rounded-lg p-3" style={vars({ "--tilt": `${n.tilt}deg` })}>
              <p className="text-body-2-semibold text-balance">{n.t}</p>
              <p className="pr-paper-muted text-caption-2-semibold uppercase tracking-wider">{n.by}</p>
            </Paper>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 06 · Priority matrix · 1:1. Staging: hover a quadrant and it takes the
   stage — the other three step back so only one thing asks for attention. */
const QUADS = [
  { k: "Do now", d: "Urgent · important", n: 3, items: ["Fix checkout bug", "Board deck"], bg: "bg-status-rose-background", fg: "text-status-rose-text" },
  { k: "Schedule", d: "Important · not urgent", n: 5, items: ["Hiring plan", "Q4 roadmap"], bg: "bg-status-blue-background", fg: "text-status-blue-text" },
  { k: "Delegate", d: "Urgent · not important", n: 4, items: ["Vendor invoices", "Room booking"], bg: "bg-status-orange-background", fg: "text-status-orange-text" },
  { k: "Drop", d: "Neither", n: 2, items: ["Re-theme the wiki", "Inbox folders"], bg: "bg-background-secondary-default", fg: "text-text-secondary" },
] as const;
export function PriorityMatrix() {
  return (
    <FxCard label="Priority matrix" className="flex aspect-square min-h-[24rem] flex-col gap-3 p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-headline-semibold text-text-primary">Eisenhower</p>
        <p className="text-caption-1-medium text-text-tertiary">14 tasks</p>
      </div>
      <div className="pr-quads grid flex-1 grid-cols-2 gap-2">
        {QUADS.map((q) => (
          <div key={q.k} className={cx("pr-quad flex flex-col gap-1.5 rounded-2xl p-3", q.bg)}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={cx("text-body-2-bold", q.fg)}>{q.k}</p>
              <span className="text-caption-1-semibold text-text-tertiary tabular-nums">{q.n}</span>
            </div>
            <p className="text-caption-2-medium text-text-tertiary">{q.d}</p>
            <ul className="mt-auto flex flex-col gap-1">
              {q.items.map((it) => (
                <li key={it} className="truncate rounded-md bg-background-primary-default px-2 py-1 text-caption-1-medium text-text-primary">{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 07 · Quick add · natural language. Anticipation: each recognised token
   lifts out of the sentence before it lands as a chip. */
const PARSE = [
  { re: /tomorrow|friday|monday/i, label: (m: string) => m[0].toUpperCase() + m.slice(1), icon: RiCalendarLine, color: "blue" as const },
  { re: /\d{1,2}(am|pm)/i, label: (m: string) => m, icon: RiTimeLine, color: "cyan" as const },
  { re: /#\w+/, label: (m: string) => m.slice(1), icon: RiHashtag, color: "purple" as const },
  { re: /!high|!p1/i, label: () => "High", icon: RiFlagLine, color: "rose" as const },
];
export function QuickAdd() {
  const [text, setText] = useState("Call the printer tomorrow 10am #launch !high");
  const tokens = PARSE.flatMap((p) => {
    const m = text.match(p.re);
    return m ? [{ ...p, value: p.label(m[0]) }] : [];
  });
  return (
    <FxCard label="Quick add" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-lg bg-accent-500 text-text-white"><RiAddLine className="size-5" aria-hidden /></span>
        <p className="text-headline-semibold text-text-primary">Quick add</p>
        <span className="ms-auto text-caption-1-medium text-text-tertiary">Type like you talk</span>
      </div>
      <label className="sr-only" htmlFor="pr-quick">New task</label>
      <input
        id="pr-quick"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="h-11 w-full rounded-xl border border-border-button-default bg-background-primary-default px-3 text-body-medium text-text-primary outline-none transition-colors placeholder:text-text-placeholder hover:border-border-button-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring"
      />
      <div className="flex min-h-7 flex-wrap gap-1.5" aria-live="polite">
        {tokens.map((t) => (
          <Chip key={`${t.color}-${t.value}`} variant="subtle" color={t.color} className="pr-token gap-1">
            <t.icon className="size-3.5" aria-hidden />
            {t.value}
          </Chip>
        ))}
        {tokens.length === 0 ? <span className="text-caption-1-medium text-text-tertiary">Try “friday 3pm #design !p1”</span> : null}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-separator-border pt-3">
        <span className="text-caption-1-medium text-text-tertiary">Adds to <span className="text-text-secondary">Inbox</span></span>
        <Button size="small" trailingIcon={RiArrowRightSLine} className="fx-cta">Add task</Button>
      </div>
    </FxCard>
  );
}

/* 08 · Habit streak · 3:4. Squash & stretch: today's dot squashes as it
   fills, and the streak rolls over on the odometer. */
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
export function HabitStreak() {
  const [today, setToday] = useState(false);
  const streak = 23 + (today ? 1 : 0);
  return (
    <FxCard label="Habit: Write 300 words" className="flex aspect-[3/4] flex-col justify-between gap-5 bg-status-orange-background p-6">
      <div>
        <Eyebrow>Daily habit</Eyebrow>
        <p className="mt-1 text-title-2-bold text-text-primary text-balance">Write 300 words before lunch</p>
      </div>
      <div className="flex items-end gap-3">
        <RiFireFill className={cx("size-14 text-status-orange-text transition-transform duration-300", today && "scale-110")} aria-hidden />
        <div>
          <p className="text-display-3-bold leading-none text-text-primary"><Odometer value={String(streak)} /></p>
          <p className="mt-1 text-body-2-medium text-text-secondary">day streak · best 31</p>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between gap-1">
          {DAYS.map((d, i) => {
            const isToday = i === 5;
            const on = i < 5 || (isToday && today);
            return (
              <span key={i} className="flex flex-col items-center gap-1.5">
                <span className={cx("fx-check", "flex")} data-checked={isToday ? today : undefined}>
                  <span className={cx("fx-check-box grid size-9 place-items-center rounded-full border-2 transition-colors", on ? "border-status-orange-text bg-status-orange-text text-text-white" : "border-dashed border-status-orange-text/50")}>
                    {on ? <RiCheckLine className="size-4" aria-hidden /> : null}
                  </span>
                </span>
                <span className={cx("text-caption-1-semibold", isToday ? "text-text-primary" : "text-text-tertiary")}>{d}</span>
              </span>
            );
          })}
        </div>
        <Button onClick={() => setToday((v) => !v)} variant={today ? "secondary" : "primary"} className="w-full">
          {today ? "Done for today · undo" : "Mark today done"}
        </Button>
      </div>
    </FxCard>
  );
}

/* 09 · Project milestones · split with photo. Follow-through: each phase
   bar overshoots on the spring and settles, left to right. */
const PHASES = [
  { k: "Discovery", from: 0, to: 22, tone: 2, done: true },
  { k: "Design", from: 18, to: 48, tone: 4, done: true },
  { k: "Build", from: 42, to: 82, tone: 1, done: false },
  { k: "Launch", from: 80, to: 100, tone: 6, done: false },
];
export function ProjectMilestones() {
  return (
    <FxCard label="Project: Atlas" className="grid md:grid-cols-[2fr_3fr]">
      <div className="relative min-h-56 overflow-hidden">
        <Shot slug="team-whiteboard" />
      </div>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow>Project · Q4</Eyebrow>
            <p className="text-title-3-semibold text-text-primary">Atlas — self-serve onboarding</p>
          </div>
          <Chip color="lime">On track</Chip>
        </div>
        <div className="relative flex flex-col gap-2.5">
          <span className="pointer-events-none absolute inset-y-0 z-10 w-px bg-status-rose-text" style={{ insetInlineStart: "61%" }} aria-hidden>
            <span className="absolute -top-1 -translate-x-1/2 rounded-sm bg-status-rose-text px-1 text-caption-2-bold text-text-white rtl:translate-x-1/2">Today</span>
          </span>
          {PHASES.map((p, i) => (
            <div key={p.k} className="grid grid-cols-[5rem_1fr] items-center gap-3">
              <span className="text-caption-1-semibold text-text-secondary">{p.k}</span>
              <div className="relative h-6 rounded-md bg-background-secondary-default">
                <span
                  className="fx-bar absolute inset-y-0 flex items-center rounded-md px-2 text-caption-2-bold text-text-primary"
                  style={{ insetInlineStart: `${p.from}%`, width: `${p.to - p.from}%`, background: `color-mix(in srgb, var(--color-chart-${p.tone}) ${p.done ? 70 : 35}%, var(--color-background-primary-default))`, ...vars({ "--i": i }) }}
                >
                  {p.done ? <RiCheckLine className="size-3.5" aria-hidden /> : null}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-separator-border pt-4 text-caption-1-medium text-text-tertiary">
          <span><b className="text-headline-semibold text-text-primary tabular-nums">38</b> of 61 tasks</span>
          <span><b className="text-headline-semibold text-text-primary tabular-nums">12</b> days to launch</span>
          <span className="fx-fan-host ms-auto"><Faces people={[AVATARS.maria, AVATARS.jaydon, AVATARS.livia]} size="size-7" /></span>
        </div>
      </div>
    </FxCard>
  );
}

/* 10 · Sprint burndown · 16:9 chart. Slow in / slow out: the real line
   draws itself after the dashed ideal is already there to compare against. */
export function Burndown() {
  const pts = [62, 60, 55, 54, 47, 41, 40, 33, 28, 24].map((v, i) => `${((i / 13) * 300).toFixed(1)},${(94 - (v / 62) * 88).toFixed(1)}`);
  const line = `M${pts.join(" L")}`;
  const lastX = (9 / 13) * 300;
  const real = [62, 60, 55, 54, 47, 41, 40, 33, 28, 24];
  return (
    <FxCard label="Sprint burndown" className="flex flex-col gap-4 p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Sprint 24 · day 10 of 14</Eyebrow>
          <p className="mt-1 text-display-4-bold text-text-primary tabular-nums">24 <span className="text-title-3-medium text-text-tertiary">points left</span></p>
        </div>
        <div className="flex gap-4 text-caption-1-medium text-text-secondary">
          <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-chart-1" />Actual</span>
          <span className="flex items-center gap-1.5"><span className="h-0 w-4 border-t-2 border-dashed border-foreground-icon-quaternary" />Ideal</span>
        </div>
      </div>
      <div className="relative aspect-[16/7] w-full">
        <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          {[25, 50, 75].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} className="stroke-separator-border" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
          <line x1="0" y1="6" x2="300" y2="94" className="stroke-foreground-icon-quaternary" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
          <defs>
            <linearGradient id="pr-burn" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line} L${lastX},100 L0,100 Z`} fill="url(#pr-burn)" className="fx-fade-late" />
          {/* No `non-scaling-stroke`: with it Chromium reads stroke-dasharray in
              screen pixels while pathLength={1} normalises the path to one unit,
              so the draw stopped a fifth short and the burn-down fill ran on to
              the corner. */}
          <path d={line} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="fx-draw stroke-chart-1" style={vars({ "--len": 1, "--to": 0 })} />
        </svg>
        <span className="pr-now-dot absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart-1" style={{ left: `${(lastX / 300) * 100}%`, top: `${94 - (24 / 62) * 88}%` }} aria-hidden />
      </div>
      <p className="text-caption-1-medium text-text-tertiary">Ahead of ideal by 3 points · velocity 41 pts / sprint</p>
    </FxCard>
  );
}

/* 11 · Paper checklist · 4:5 photo. Timing: the glass checklist fills in at
   a writing pace — one line per beat, like a pen. */
export function PaperChecklist() {
  const items = ["Inbox to zero", "Plan tomorrow", "Close 3 tabs", "Walk at 6"];
  return (
    <FxCard label="Evening shutdown ritual" className="relative aspect-[4/5]">
      <Shot slug="pen-notebook" />
      <div className="lf-veil-t absolute inset-0" />
      <div className="relative p-6">
        <Eyebrow>Shutdown ritual · 17:45</Eyebrow>
        <p className="mt-1 text-title-2-bold text-text-primary">Close the day on paper</p>
      </div>
      <ul className="fx-stagger fx-glass-solid absolute inset-x-4 bottom-4 flex flex-col gap-2 rounded-2xl p-4">
        {items.map((t, i) => (
          <li key={t} style={vars({ "--i": i * 2 })} className="flex items-center gap-2.5 text-body-2-semibold text-text-primary">
            <Tick on={i < 3} round tone="ink" />
            <span className={cx(i < 3 && "text-text-tertiary line-through")}>{t}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 12 · Triage · swipe stack. Arcs: a decided card leaves on a curve —
   up and away, rotating — never on a straight line. */
const TRIAGE = [
  { from: "Legal", t: "Sign the updated DPA before Friday", tag: "Contract" },
  { from: "Ola · Design", t: "Feedback on the new nav?", tag: "Review" },
  { from: "Finance bot", t: "3 expenses waiting for approval", tag: "Approval" },
  { from: "Jonas", t: "Can we move standup to 10:15?", tag: "Question" },
];
export function TriageStack() {
  const [i, setI] = useState(0);
  const [out, setOut] = useState<null | "left" | "right">(null);
  const decide = (dir: "left" | "right") => {
    if (out) return;
    setOut(dir);
    setTimeout(() => {
      setI((v) => (v + 1) % TRIAGE.length);
      setOut(null);
    }, 360);
  };
  const stack = [0, 1, 2].map((k) => TRIAGE[(i + k) % TRIAGE.length]);
  return (
    <FxCard label="Triage" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-headline-semibold text-text-primary"><RiInboxArchiveLine className="size-5 text-foreground-icon-secondary" aria-hidden />Triage</p>
        <span className="text-caption-1-medium text-text-tertiary tabular-nums">{TRIAGE.length - (i % TRIAGE.length)} to go</span>
      </div>
      <div className="relative h-36" aria-live="polite">
        {stack
          .map((card, k) => (
            <article
              key={`${i}-${k}`}
              className="absolute inset-x-0 top-0 flex h-32 flex-col justify-between rounded-2xl border border-border-button-default bg-background-primary-default p-4 shadow-sm"
              style={{
                zIndex: 3 - k,
                transform:
                  k === 0 && out
                    ? `translate(${out === "right" ? 120 : -120}%, -18%) rotate(${out === "right" ? 16 : -16}deg)`
                    : `translateY(${k * 8}px) scale(${1 - k * 0.04})`,
                opacity: k === 0 && out ? 0 : 1 - k * 0.25,
                transition: "transform 360ms var(--fx-in-out), opacity 300ms ease",
              }}
              aria-hidden={k > 0}
            >
              <p className="text-caption-1-semibold text-text-tertiary">{card.from}</p>
              <p className="text-body-semibold text-text-primary">{card.t}</p>
              <Chip variant="caption" color="soft" className="self-start">{card.tag}</Chip>
            </article>
          ))
          .reverse()}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" leadingIcon={RiCloseLine} onClick={() => decide("left")}>Later</Button>
        <Button leadingIcon={RiCheckLine} onClick={() => decide("right")}>Do it</Button>
      </div>
    </FxCard>
  );
}
