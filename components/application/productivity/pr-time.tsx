"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiCupLine } from "@/components/foundations/icons/remix/RiCupLine";
import { RiNotificationOffLine } from "@/components/foundations/icons/remix/RiNotificationOffLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiSunLine } from "@/components/foundations/icons/remix/RiSunLine";
import { RiVideoOnLine } from "@/components/foundations/icons/remix/RiVideoOnLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Switch } from "@/components/base/switch/switch";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Eyebrow,
  FOCUS,
  Faces,
  FxCard,
  Ring,
  Seg,
  Shot,
  mmss,
  vars,
} from "@/components/application/productivity/pr-kit";
import { Img } from "@/components/foundations/image/img";

/** Counts down once a second while `on`; reset returns it to `from`. */
function useCountdown(from: number, on: boolean) {
  const [left, setLeft] = useState(from);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : from)), 1000);
    return () => clearInterval(id);
  }, [on, from]);
  return [left, setLeft] as const;
}

/* 13 · Focus session · 9:16. Secondary action: while the timer counts (the
   primary action), soft rings ripple out of it — sound on, world off. */
export function FocusSession() {
  const total = 25 * 60;
  const [on, setOn] = useState(false);
  const [left, setLeft] = useCountdown(total, on);
  const pct = 1 - left / total;
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <FxCard label="Focus session" className="relative aspect-[9/16] max-h-[44rem]">
      <Shot slug="focus-woman" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="fx-scrim-t absolute inset-x-0 top-0 h-1/3" />
      <div className="relative flex h-full flex-col justify-between p-6 text-text-white">
        <div className="flex items-center justify-between">
          <span className="fx-glass inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-caption-1-semibold">
            <RiNotificationOffLine className="size-3.5" aria-hidden />
            Notifications paused
          </span>
          <span className="text-caption-1-semibold text-text-white/75 tabular-nums">2 of 4</span>
        </div>
        <div className="flex flex-col items-center gap-6">
          <div className="relative grid size-44 place-items-center" data-running={on}>
            {[0, 1, 2].map((i) => <span key={i} className="pr-ripple-ring" style={vars({ "--i": i })} aria-hidden />)}
            <svg viewBox="0 0 160 160" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="80" cy="80" r={r} fill="none" strokeWidth="6" stroke="rgb(255 255 255 / 0.22)" />
              <circle cx="80" cy="80" r={r} fill="none" strokeWidth="6" strokeLinecap="round" stroke="white" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} className="pr-ring-live" />
            </svg>
            <div className="text-center">
              <p className="text-display-3-bold tabular-nums" role="timer" aria-live="off">{mmss(left)}</p>
              <p className="text-caption-1-semibold text-text-white/75">Deep work</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setLeft(total)} aria-label="Reset" className={cx("fx-glass grid size-11 cursor-pointer place-items-center rounded-full transition-transform active:scale-95", FOCUS)}>
              <RiRefreshLine className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => setOn((v) => !v)} aria-label={on ? "Pause" : "Start"} className={cx("grid size-16 cursor-pointer place-items-center rounded-full bg-text-white text-text-primary shadow-lg transition-transform active:scale-95", FOCUS)}>
              {on ? <RiPauseFill className="pv-ink-text size-7" aria-hidden /> : <RiPlayFill className="pv-ink-text size-7" aria-hidden />}
            </button>
            <button type="button" aria-label="Take a break" className={cx("fx-glass grid size-11 cursor-pointer place-items-center rounded-full transition-transform active:scale-95", FOCUS)}>
              <RiCupLine className="size-5" aria-hidden />
            </button>
          </div>
          <p className="text-body-2-medium text-text-white/80">Writing the Q4 strategy memo</p>
        </div>
      </div>
    </FxCard>
  );
}

/* 14 · Kitchen timer · 1:1 product. Timing + squash: while it runs, the
   tomato wobbles on every second like a mechanical escapement. */
export function KitchenTimer() {
  const presets = [5, 15, 25] as const;
  const [mins, setMins] = useState<(typeof presets)[number]>(15);
  const [on, setOn] = useState(false);
  const [left, setLeft] = useCountdown(mins * 60, on);
  return (
    <FxCard label="Pomodoro timer" className="relative flex aspect-square flex-col">
      <div className="pr-tick relative flex-1 overflow-hidden" data-running={on}>
        <div className="absolute inset-0"><Shot slug="tomato-timer" /></div>
      </div>
      <div className="flex items-center gap-3 border-t border-separator-border p-4">
        <div className="min-w-0 flex-1">
          <p className="text-title-2-bold text-text-primary tabular-nums" role="timer">{mmss(left)}</p>
          <p className="text-caption-1-medium text-text-tertiary">{on ? "Ticking…" : "Ready when you are"}</p>
        </div>
        <Seg
          label="Minutes"
          value={String(mins) as "5" | "15" | "25"}
          onChange={(v) => {
            setMins(Number(v) as 5 | 15 | 25);
            setLeft(Number(v) * 60);
            setOn(false);
          }}
          options={presets.map((p) => [String(p) as "5" | "15" | "25", `${p}m`] as const)}
        />
        <Button iconOnly leadingIcon={on ? RiPauseFill : RiPlayFill} aria-label={on ? "Pause" : "Start"} onClick={() => setOn((v) => !v)} />
      </div>
    </FxCard>
  );
}

/* 15 · Day agenda · compact timeline. Timing: the now line is linear and
   the dot breathes off-beat — time is the one thing that never eases. */
const AGENDA = [
  { at: 9, len: 0.5, t: "Standup", tone: 2 },
  { at: 10, len: 1.5, t: "Focus · pricing memo", tone: 1 },
  { at: 12, len: 1, t: "Lunch with Ola", tone: 4 },
  { at: 14, len: 0.75, t: "Design review", tone: 6 },
  { at: 15.5, len: 1, t: "1:1 Jonas", tone: 3 },
];
export function DayAgenda() {
  const start = 9;
  const end = 17;
  const now = 13.4;
  const pos = (h: number) => ((h - start) / (end - start)) * 100;
  return (
    <FxCard label="Today's agenda" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-headline-semibold text-text-primary">Tuesday</p>
          <p className="text-caption-1-medium text-text-tertiary">5 events · 3h free</p>
        </div>
        <Chip variant="caption" color="lime">Next: Design review in 36m</Chip>
      </div>
      <div className="relative h-60 ps-11">
        {Array.from({ length: end - start + 1 }, (_, i) => (
          <div key={i} className="absolute inset-x-0 flex items-center gap-2" style={{ top: `${pos(start + i)}%` }}>
            <span className="w-9 -translate-y-1/2 text-end text-caption-2-medium text-text-tertiary tabular-nums">{String(start + i).padStart(2, "0")}:00</span>
            <span className="h-px flex-1 -translate-y-1/2 bg-separator-border" />
          </div>
        ))}
        <ul className="fx-stagger absolute inset-y-0 end-0 start-11">
          {AGENDA.map((e, i) => (
            <li
              key={e.t}
              className={cx("absolute inset-x-1 min-h-6 overflow-hidden rounded-lg border-s-[3px] px-2 py-1", e.at + e.len < now && "opacity-55")}
              style={{
                top: `${pos(e.at)}%`,
                height: `calc(${(e.len / (end - start)) * 100}% - 2px)`,
                borderColor: `var(--color-chart-${e.tone}-active)`,
                background: `color-mix(in srgb, var(--color-chart-${e.tone}) 22%, var(--color-background-primary-default))`,
                ...vars({ "--i": i }),
              }}
            >
              <p className="truncate text-caption-1-semibold text-text-primary">{e.t}</p>
            </li>
          ))}
        </ul>
        <div className="absolute inset-x-0 z-10 flex h-4 -translate-y-1/2 items-center" style={{ top: `${pos(now)}%` }} aria-label="Now, 13:24" role="img">
          <span className="w-9 text-end text-caption-2-bold leading-none text-status-rose-text tabular-nums">13:24</span>
          <span className="pr-now-dot ms-2 size-2 shrink-0 rounded-full bg-status-rose-text" />
          <span className="h-0.5 flex-1 bg-status-rose-text" />
        </div>
      </div>
    </FxCard>
  );
}

/* 16 · Week time-blocking · 16:9. Squash & stretch: a new block pops in wide
   from its leading edge, overshoots and settles into its slot. */
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const BLOCKS = [
  { d: 0, from: 0, len: 2, t: "Deep work", tone: 1 },
  { d: 1, from: 1, len: 1, t: "Hiring", tone: 3 },
  { d: 2, from: 0, len: 3, t: "Deep work", tone: 1 },
  { d: 3, from: 2, len: 1, t: "Reviews", tone: 6 },
  { d: 4, from: 1, len: 2, t: "Admin", tone: 4 },
];
export function TimeBlocks() {
  const [added, setAdded] = useState<{ d: number; n: number }[]>([]);
  const add = () => setAdded((a) => (a.length >= 3 ? [] : [...a, { d: [1, 3, 0][a.length], n: Date.now() }]));
  const focus = 12 + added.length * 1.5;
  return (
    <FxCard label="Week plan" className="flex flex-col gap-4 p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Week 42 · time-blocking</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary"><span className="tabular-nums">{focus}</span>h of focus planned</p>
        </div>
        <Button size="small" variant="secondary" leadingIcon={added.length >= 3 ? RiRefreshLine : RiAddLine} onClick={add}>
          {added.length >= 3 ? "Reset" : "Block focus"}
        </Button>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {WEEK.map((d, di) => (
          <div key={d} className="flex flex-col gap-1.5">
            <p className="text-center text-caption-1-semibold text-text-tertiary">{d}</p>
            <div className="relative grid h-40 grid-rows-4 gap-1 rounded-xl bg-background-secondary-default p-1">
              {BLOCKS.filter((b) => b.d === di).map((b) => (
                <span
                  key={b.t + b.d}
                  className="flex items-start rounded-lg px-1.5 py-1 text-caption-2-bold text-text-primary"
                  style={{ gridRow: `${b.from + 1} / span ${b.len}`, background: `color-mix(in srgb, var(--color-chart-${b.tone}) 40%, var(--color-background-primary-default))` }}
                >
                  {b.t}
                </span>
              ))}
              {added.filter((a) => a.d === di).map((a) => (
                <span key={a.n} className="pr-block-in flex items-start rounded-lg bg-accent-500 px-1.5 py-1 text-caption-2-bold text-text-white" style={{ gridRow: `4 / span 1` }}>
                  Focus
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 17 · Next meeting · compact. Anticipation: the join button breathes with
   a pulse ring only in the last two minutes — it gets ready before you do. */
export function NextMeeting() {
  return (
    <FxCard label="Next meeting" className="flex flex-col gap-4 p-5">
      <div className="flex items-start gap-3">
        <div className="grid w-12 shrink-0 place-items-center rounded-xl bg-status-purple-background py-1.5 text-status-purple-text">
          <span className="text-caption-2-bold uppercase">Oct</span>
          <span className="text-title-3-semibold leading-none tabular-nums">14</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-headline-semibold text-text-primary">Design review · Atlas</p>
          <p className="text-caption-1-medium text-text-tertiary">14:00 – 14:45 · Video call</p>
        </div>
      </div>
      <div className="fx-fan-host flex items-center gap-3">
        <Faces people={[AVATARS.ann, AVATARS.aspen, AVATARS.jaydon, AVATARS.kianna]} size="size-7" />
        <span className="text-caption-1-medium text-text-secondary">Ann, Aspen +2 · 1 declined</span>
      </div>
      <div className="flex items-center gap-2 rounded-xl bg-background-secondary-default p-1.5 ps-3">
        <span className="me-auto text-caption-1-semibold text-text-secondary">Starts in <span className="text-text-primary tabular-nums">2 min</span></span>
        <span className="fx-pulse rounded-lg text-accent-500">
          <Button size="small" leadingIcon={RiVideoOnLine}>Join</Button>
        </span>
      </div>
    </FxCard>
  );
}

/* 18 · Weekly goal · 3:4 hourglass. Slow in / slow out: the goal ring
   sweeps to its value on the same eased curve as the sand. */
export function DeepWorkGoal() {
  return (
    <FxCard label="Weekly deep work goal" className="relative aspect-[3/4]">
      {(play) => (
        <>
          <Shot slug="hourglass" />
          <div className="lf-veil-b absolute inset-0" />
          <div className="relative flex h-full flex-col justify-end gap-4 p-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <Eyebrow>Weekly goal</Eyebrow>
                <p className="mt-1 text-display-4-bold text-text-primary">
                  <CountUp to={14.5} play={play} format={(v) => v.toFixed(1)} />
                  <span className="text-title-3-medium text-text-tertiary"> / 20h</span>
                </p>
                <p className="text-body-2-medium text-text-secondary">deep work this week</p>
              </div>
              <Ring pct={0.725} size={72} width={7} stroke="stroke-chart-1">
                <span className="text-caption-1-bold text-text-primary tabular-nums">73%</span>
              </Ring>
            </div>
            <p className="rounded-xl bg-background-secondary-default px-3 py-2 text-caption-1-medium text-text-secondary">
              Two 3-hour blocks on Thursday get you there.
            </p>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 19 · Focus heatmap · wide. Timing: cells pop in on a scattered delay so
   the week fills in like it was lived, not printed. */
const HOURS = ["8", "10", "12", "14", "16", "18"];
const heat = (d: number, h: number) => ((d * 7 + h * 13 + d * h * 3) % 11) / 10;
export function FocusHeatmap() {
  return (
    <FxCard label="When you focus best" className="flex flex-col gap-4 p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Last 4 weeks</Eyebrow>
          <p className="mt-1 text-headline-semibold text-text-primary">You focus best on <span className="text-chart-1-active">Tue & Thu mornings</span></p>
        </div>
        <div className="flex items-center gap-1 text-caption-2-medium text-text-tertiary">
          Less
          {[0.15, 0.4, 0.65, 0.9].map((o) => <span key={o} className="size-3 rounded-sm" style={{ background: `color-mix(in srgb, var(--color-chart-1) ${o * 100}%, var(--color-background-secondary-default))` }} />)}
          More
        </div>
      </div>
      <div className="grid grid-cols-[2rem_repeat(6,1fr)] gap-1.5" dir="ltr">
        <span />
        {HOURS.map((h) => <span key={h} className="text-center text-caption-2-medium text-text-tertiary tabular-nums">{h}:00</span>)}
        {WEEK.map((d, di) => (
          <div key={d} className="contents">
            <span className="self-center text-caption-2-semibold text-text-tertiary">{d}</span>
            {HOURS.map((h, hi) => {
              const v = (di === 1 || di === 3) && hi < 2 ? 0.95 : heat(di, hi) * 0.8;
              return (
                <span
                  key={h}
                  className="pr-cell h-7 rounded-md"
                  title={`${d} ${h}:00 · ${Math.round(v * 60)} min`}
                  style={{ background: `color-mix(in srgb, var(--color-chart-1) ${Math.max(10, v * 100)}%, var(--color-background-secondary-default))`, ...vars({ "--d": (di * 97 + hi * 53) % 480 }) }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 20 · Do not disturb · 16:9 photo. Staging: flipping the switch dims the
   world (the photo) and brings only the schedule forward. */
export function DoNotDisturb() {
  const [on, setOn] = useState(true);
  return (
    <FxCard label="Do not disturb" className="relative aspect-[4/5] min-h-[14rem] sm:aspect-[16/9] sm:min-h-[13.5rem]">
      <Shot slug="headphones-desk" className={cx("transition-[filter] duration-500", on && "saturate-50")} />
      <div className="lf-veil-s absolute inset-0" />
      <div className="relative flex h-full max-w-sm flex-col justify-between p-6">
        <div>
          <Eyebrow>Focus mode</Eyebrow>
          <p className="mt-1 text-title-2-bold text-text-primary">{on ? "You're heads-down" : "You're reachable"}</p>
          <p className="mt-1 text-body-2-regular text-text-secondary">{on ? "Slack, mail and calendar invites wait until 12:00. VIPs still ring." : "Everything comes through. Turn on to protect the next block."}</p>
        </div>
        <div className="fx-glass-solid flex flex-col gap-3 rounded-2xl p-4">
          <Switch isSelected={on} onChange={setOn}>Do not disturb</Switch>
          <div className={cx("grid grid-cols-3 gap-2 transition-opacity duration-300", !on && "opacity-40")}>
            {[["Until", "12:00"], ["Muted", "4 apps"], ["Allowed", "2 VIPs"]].map(([k, v]) => (
              <div key={k}>
                <p className="text-caption-2-medium text-text-tertiary">{k}</p>
                <p className="text-body-2-semibold text-text-primary">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 21 · Team clocks · strip. Arcs: each sun/moon sits on a day arc at the
   person's local hour, so "is it late for them?" reads at a glance. */
const ZONES = [
  { city: "San Francisco", who: AVATARS.john, off: -8 },
  { city: "New York", who: AVATARS.aspen, off: -5 },
  { city: "Lisbon", who: AVATARS.livia, off: 0 },
  { city: "Berlin", who: AVATARS.michael, off: 1 },
  { city: "Tokyo", who: AVATARS.kianna, off: 9 },
];
export function TeamClocks() {
  const utc = 14.5;
  return (
    <FxCard label="Team time zones" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Team clocks</p>
        <span className="text-caption-1-medium text-text-tertiary">Best overlap 15:00–16:00 UTC</span>
      </div>
      <ul className="fx-stagger grid grid-cols-2 gap-3 sm:grid-cols-5">
        {ZONES.map((z, i) => {
          const h = (utc + z.off + 24) % 24;
          const day = h >= 7 && h <= 19;
          const t = Math.max(0, Math.min(1, (h - 6) / 14));
          const x = 6 + t * 88;
          const y = 34 - Math.sin(t * Math.PI) * 26;
          return (
            <li key={z.city} style={vars({ "--i": i })} className={cx("flex flex-col gap-2 rounded-2xl p-3", day ? "bg-status-yellow-background" : "bg-background-tertiary-default")}>
              <svg viewBox="0 0 100 40" className="h-8 w-full" aria-hidden>
                <path d="M6 34 Q50 -18 94 34" fill="none" strokeDasharray="2 3" className="stroke-foreground-icon-quaternary" strokeWidth="1.2" />
                <circle cx={x} cy={day ? y : 34} r="5" className={day ? "fill-status-orange-text" : "fill-foreground-icon-tertiary"} />
              </svg>
              <div className="flex items-center gap-2">
                <Img src={z.who} alt="" className="size-6 rounded-full object-cover" />
                <div className="min-w-0">
                  <p className="text-body-2-semibold text-text-primary tabular-nums">{String(Math.floor(h)).padStart(2, "0")}:{h % 1 ? "30" : "00"}</p>
                  <p className="truncate text-caption-2-medium text-text-tertiary">{z.city}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 22 · Month at a glance · 1:1. Pose to pose: pick a day and the selection
   jumps there; deadlines are dots, so the month reads before the list. */
const DUE: Record<number, { t: string; tone: number }[]> = {
  3: [{ t: "Invoice run", tone: 4 }],
  9: [{ t: "Board deck", tone: 3 }],
  14: [{ t: "Design review", tone: 6 }, { t: "1:1 Jonas", tone: 2 }],
  17: [{ t: "Research synthesis", tone: 3 }],
  22: [{ t: "Atlas beta", tone: 1 }],
  28: [{ t: "Quarterly review", tone: 4 }, { t: "Offsite", tone: 2 }],
};
export function MonthGlance() {
  const [sel, setSel] = useState(14);
  const lead = 2;
  return (
    <FxCard label="October" className="flex aspect-square min-h-[24.5rem] flex-col gap-3 p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-headline-semibold text-text-primary">October</p>
        <p className="text-caption-1-medium text-text-tertiary">9 deadlines</p>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="text-caption-2-semibold text-text-tertiary">{d}</span>)}
        {Array.from({ length: lead }, (_, i) => <span key={`l${i}`} />)}
        {Array.from({ length: 31 }, (_, i) => {
          const day = i + 1;
          const on = sel === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSel(day)}
              aria-pressed={on}
              aria-label={`October ${day}${DUE[day] ? `, ${DUE[day].length} due` : ""}`}
              className={cx(
                "relative grid aspect-square cursor-pointer place-items-center rounded-lg text-caption-1-semibold tabular-nums transition-colors duration-150",
                on ? "bg-accent-500 text-text-white" : day === 14 ? "text-accent-500" : "text-text-primary hover:bg-background-secondary-default",
                FOCUS,
              )}
            >
              {day}
              {DUE[day] ? (
                <span className="absolute bottom-0.5 flex gap-0.5">
                  {DUE[day].map((d) => <span key={d.t} className="size-1 rounded-full" style={{ background: on ? "var(--color-text-white)" : `var(--color-chart-${d.tone}-active)` }} />)}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      <div key={sel} className="pr-token mt-auto rounded-xl bg-background-secondary-default p-3" aria-live="polite">
        <p className="text-caption-1-semibold text-text-tertiary">Oct {sel}</p>
        {DUE[sel] ? (
          DUE[sel].map((d) => (
            <p key={d.t} className="flex items-center gap-2 text-body-2-semibold text-text-primary">
              <span className="size-2 rounded-full" style={{ background: `var(--color-chart-${d.tone}-active)` }} />
              {d.t}
            </p>
          ))
        ) : (
          <p className="text-body-2-medium text-text-secondary">Nothing due — a good day to think.</p>
        )}
      </div>
    </FxCard>
  );
}

/* 23 · Time tracked · split donut. Follow-through: the segments draw in
   one after another, each starting as the previous one slows. */
const TRACKED = [
  { k: "Deep work", h: 14.5, tone: 1 },
  { k: "Meetings", h: 9, tone: 3 },
  { k: "Email & chat", h: 6, tone: 4 },
  { k: "Admin", h: 3.5, tone: 6 },
];
export function TimeTracked() {
  const total = TRACKED.reduce((s, x) => s + x.h, 0);
  const r = 52;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <FxCard label="Time tracked this week" className="grid items-center gap-6 p-5 sm:grid-cols-[auto_1fr]">
      <div className="relative mx-auto grid size-40 place-items-center">
        <svg viewBox="0 0 128 128" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="64" cy="64" r={r} fill="none" strokeWidth="14" className="stroke-chart-track" />
          {TRACKED.map((s, i) => {
            const len = (s.h / total) * c;
            const seg = (
              <circle
                key={s.k}
                cx="64"
                cy="64"
                r={r}
                fill="none"
                strokeWidth="14"
                className="fx-draw"
                stroke={`var(--color-chart-${s.tone})`}
                style={{ ...vars({ "--len": len, "--to": 0 }), strokeDasharray: `${len - 2} ${c}`, transform: `rotate(${(acc / c) * 360}deg)`, transformOrigin: "64px 64px", animationDelay: `${200 + i * 260}ms` }}
              />
            );
            acc += len;
            return seg;
          })}
        </svg>
        <div className="text-center">
          <p className="text-title-2-bold text-text-primary tabular-nums">{total}h</p>
          <p className="text-caption-2-medium text-text-tertiary">this week</p>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div>
          <Eyebrow>Week 42</Eyebrow>
          <p className="text-headline-semibold text-text-primary">Meetings down 3h from last week</p>
        </div>
        <ul className="flex flex-col gap-2">
          {TRACKED.map((s) => (
            <li key={s.k} className="flex items-center gap-2 text-body-2-medium">
              <span className="size-2.5 rounded-full" style={{ background: `var(--color-chart-${s.tone})` }} />
              <span className="text-text-secondary">{s.k}</span>
              <span className="ms-auto text-text-primary tabular-nums">{s.h}h</span>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 24 · Out of office · 21:9. Slow in / slow out: the lake drifts; the
   auto-reply preview types itself once, then holds still. */
export function OutOfOffice() {
  const [on, setOn] = useState(true);
  return (
    <FxCard label="Out of office" className="relative min-h-[28rem] sm:aspect-[21/9] sm:min-h-0">
      <Shot slug="workation" className="pr-drift" />
      <div className="lf-veil-s absolute inset-0" />
      <div className="lf-veil-b absolute inset-0 sm:hidden" />
      <div className="relative flex h-full max-w-lg flex-col justify-between gap-6 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <Chip color="cyan" className="gap-1"><RiSunLine className="size-4" aria-hidden />Away Oct 20 – 31</Chip>
          <Chip color="soft">Covering: Ola</Chip>
        </div>
        <div>
          <h3 className="text-display-4-bold text-balance text-text-primary">Offline, on purpose</h3>
          <div className="fx-glass-solid mt-4 rounded-2xl p-4">
            <p className="text-caption-1-semibold text-text-tertiary">Auto-reply</p>
            <p className="fx-caret mt-1 text-body-2-regular text-text-primary">Hi! I'm by a lake until Oct 31 with no laptop. Ola has the keys to Atlas — ping her for anything urgent.</p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Switch isSelected={on} onChange={setOn}>Auto-reply {on ? "on" : "off"}</Switch>
            <Button variant="secondary" size="small" trailingIcon={RiArrowRightSLine} className="fx-cta">Edit message</Button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}
