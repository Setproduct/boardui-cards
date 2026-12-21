"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { RiAlertLine } from "@/components/foundations/icons/remix/RiAlertLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiCalendarCloseLine } from "@/components/foundations/icons/remix/RiCalendarCloseLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiCheckDoubleLine } from "@/components/foundations/icons/remix/RiCheckDoubleLine";
import { RiCloudOffLine } from "@/components/foundations/icons/remix/RiCloudOffLine";
import { RiDropboxFill } from "@/components/foundations/icons/remix/RiDropboxFill";
import { RiFigmaFill } from "@/components/foundations/icons/remix/RiFigmaFill";
import { RiGithubFill } from "@/components/foundations/icons/remix/RiGithubFill";
import { RiGoogleFill } from "@/components/foundations/icons/remix/RiGoogleFill";
import { RiInboxLine } from "@/components/foundations/icons/remix/RiInboxLine";
import { RiMapPinLine } from "@/components/foundations/icons/remix/RiMapPinLine";
import { RiNotionFill } from "@/components/foundations/icons/remix/RiNotionFill";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiSendPlane2Line } from "@/components/foundations/icons/remix/RiSendPlane2Line";
import { RiSlackFill } from "@/components/foundations/icons/remix/RiSlackFill";
import { RiTrelloFill } from "@/components/foundations/icons/remix/RiTrelloFill";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Skeleton } from "@/components/base/skeleton/skeleton";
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
  Tick,
  vars,
} from "@/components/application/productivity/pr-kit";
import { Img } from "@/components/foundations/image/img";

/* 36 · Daily standup · 3:2 photo over text. Staging: the photo sets the
   room, then the three questions arrive one after another (overlapping). */
const STANDUP = [
  { who: AVATARS.maria, name: "Mara", y: "Shipped the billing migration", t: "Pairing with Jay on invoices", block: false },
  { who: AVATARS.jaydon, name: "Jay", y: "Reviewed 4 PRs", t: "Invoice PDF export", block: true },
  { who: AVATARS.kianna, name: "Kia", y: "User interviews ×3", t: "Synthesis doc", block: false },
];
export function StandupCard() {
  return (
    <FxCard label="Daily standup" className="flex flex-col">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Shot slug="standup" />
        <div className="lf-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
          <div>
            <Eyebrow>Thursday · 9:30</Eyebrow>
            <p className="text-title-2-bold text-text-primary">Daily standup</p>
          </div>
          <Chip color="lime" className="gap-1.5"><span className="size-1.5 rounded-full bg-current" aria-hidden />3 of 4 in</Chip>
        </div>
      </div>
      <ul className="fx-stagger flex flex-col divide-y divide-separator-border px-5 pb-3">
        {STANDUP.map((s, i) => (
          <li key={s.name} className="flex gap-3 py-3" style={vars({ "--i": i })}>
            <Img src={s.who} alt="" className="size-8 shrink-0 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 text-body-2-semibold text-text-primary">
                {s.name}
                {s.block ? <Chip variant="subtle" color="rose" className="gap-1"><RiAlertLine className="size-3.5" aria-hidden />Blocked</Chip> : null}
              </p>
              <p className="truncate text-caption-1-medium text-text-tertiary">Yesterday · {s.y}</p>
              <p className="truncate text-caption-1-medium text-text-secondary">Today · {s.t}</p>
            </div>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 37 · Mentions thread · chat. Squash & stretch: a sent reply pops in from
   the composer, and its read receipt lands a beat later. */
export function MentionThread() {
  const [sent, setSent] = useState(false);
  return (
    <FxCard label="Comment thread with mention" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Comments · Pricing page v3</Eyebrow>
        <Chip variant="subtle" color="purple" className="gap-1"><RiChat3Line className="size-3.5" aria-hidden />3</Chip>
      </div>
      <div className="flex gap-3">
        <Img src={AVATARS.livia} alt="" className="size-8 shrink-0 rounded-full object-cover" />
        <div className="min-w-0 rounded-2xl rounded-ss-md bg-background-secondary-default px-3.5 py-2.5">
          <p className="text-caption-1-semibold text-text-primary">Livia <span className="text-text-tertiary">· 10m</span></p>
          <p className="mt-0.5 text-body-2-regular text-text-secondary">
            <mark className="rounded bg-status-purple-background px-1 text-status-purple-text">@you</mark> can we move the annual toggle above the fold? Conversions dip below it.
          </p>
        </div>
      </div>
      {sent ? (
        <div className="fx-pop flex flex-row-reverse gap-3" style={{ transformOrigin: "100% 100%" }}>
          <div className="max-w-[80%] rounded-2xl rounded-se-md bg-accent-500 px-3.5 py-2.5 text-text-white">
            <p className="text-body-2-regular">Yes — doing it now. Will post a before/after.</p>
            <p className="fx-fade-late mt-1 flex items-center justify-end gap-1 text-caption-2-medium opacity-80"><RiCheckDoubleLine className="size-3.5" aria-hidden />Seen</p>
          </div>
        </div>
      ) : null}
      <div className="mt-auto flex items-center gap-2 rounded-xl border border-border-button-default p-1.5 ps-3">
        <p className={cx("flex-1 truncate text-body-2-regular", sent ? "text-text-placeholder" : "text-text-primary")}>{sent ? "Reply…" : "Yes — doing it now. Will post a before/after."}</p>
        <Button size="small" iconOnly aria-label={sent ? "Reset" : "Send reply"} leadingIcon={sent ? RiRefreshLine : RiSendPlane2Line} onClick={() => setSent((v) => !v)} />
      </div>
    </FxCard>
  );
}

/* 38 · Notification deck · stack. Overlapping action: the stack fans open
   card by card, each a little later than the one above. */
const NOTES = [
  { icon: RiGithubFill, app: "GitHub", text: "Jay requested your review on #482", time: "2m" },
  { icon: RiCalendarCloseLine, app: "Calendar", text: "Design crit moved to 3:30 PM", time: "18m" },
  { icon: RiSlackFill, app: "Slack", text: "Mara: launch checklist is green ✅", time: "1h" },
  { icon: RiFigmaFill, app: "Figma", text: "Kia left 4 comments on Onboarding", time: "2h" },
];
export function NotificationDeck() {
  const [open, setOpen] = useState(false);
  return (
    <FxCard label="Notification stack" className="flex flex-col gap-4 bg-background-secondary-default p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Notifications</p>
        <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className={cx("cursor-pointer rounded-full bg-background-primary-default px-3 py-1 text-caption-1-semibold text-text-secondary shadow-sm", FOCUS)}>
          {open ? "Show less" : `Show all ${NOTES.length}`}
        </button>
      </div>
      <ul className="pr-deck relative flex flex-col gap-2.5" data-open={open}>
        {NOTES.map((n, i) => (
          <li key={n.text} className="relative flex h-16 items-center gap-3 rounded-2xl border border-border-button-default bg-background-primary-default px-3 shadow-sm" style={vars({ "--i": i, zIndex: NOTES.length - i })}>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-background-secondary-default"><n.icon className="size-5 text-foreground-icon-primary" aria-hidden /></span>
            <div className="min-w-0 flex-1">
              <p className="text-caption-1-semibold text-text-tertiary">{n.app} · {n.time}</p>
              <p className="truncate text-body-2-medium text-text-primary">{n.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 39 · Integrations orbit · 1:1. Arcs: apps circle the hub on a slow orbit
   and counter-rotate to stay upright; hover pauses the whole system. */
const APPS = [
  { icon: RiSlackFill, tone: 1 },
  { icon: RiGithubFill, tone: 9 },
  { icon: RiGoogleFill, tone: 3 },
  { icon: RiNotionFill, tone: 5 },
  { icon: RiFigmaFill, tone: 4 },
  { icon: RiDropboxFill, tone: 2 },
  { icon: RiTrelloFill, tone: 6 },
];
export function IntegrationsOrbit() {
  return (
    <FxCard label="Integrations" className="relative flex aspect-square flex-col items-center justify-between overflow-hidden p-6 text-center">
      <div className="fx-dotgrid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative">
        <Eyebrow>Integrations</Eyebrow>
        <p className="mt-1 text-title-3-semibold text-text-primary text-balance">Plays well with your stack</p>
      </div>
      <div className="relative aspect-square w-[68%]" aria-hidden>
        <div className="absolute inset-[12%] rounded-full border border-dashed border-border-button-default" />
        <div className="absolute inset-0 rounded-full border border-separator-border" />
        <div className="pr-orbit absolute inset-0">
          {APPS.map((a, i) => {
            const t = (i / APPS.length) * Math.PI * 2;
            const r = i % 2 ? 50 : 38;
            return (
              <span
                key={i}
                className="absolute -ms-5 -mt-5 grid size-10 place-items-center rounded-xl border border-border-button-default bg-background-primary-default shadow-sm"
                style={{ left: `${50 + Math.cos(t) * r}%`, top: `${50 + Math.sin(t) * r}%` }}
              >
                <a.icon className="size-5" style={{ color: `var(--color-chart-${a.tone}-active)` }} />
              </span>
            );
          })}
        </div>
        <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-accent-500 text-title-2-bold text-text-white shadow-lg">✓</span>
      </div>
      <Button variant="secondary" size="small" trailingIcon={RiArrowRightSLine} className="fx-cta relative">Browse 40+ apps</Button>
    </FxCard>
  );
}

/* 40 · Calendar conflict · alert. Exaggeration: the clashing slot shakes its
   head once, harder than real; resolving it slides the meeting cleanly. */
export function CalendarConflict() {
  const [moved, setMoved] = useState(false);
  const [shake, setShake] = useState(0);
  return (
    <FxCard label="Calendar conflict" className="flex flex-col">
      <div className="relative h-28 overflow-hidden">
        <Shot slug="wall-calendar" style={{ objectPosition: "50% 40%" }} />
        <div className="lf-veil-b absolute inset-0" />
      </div>
      <div className="-mt-6 flex flex-col gap-4 p-5 pt-0">
        <div className="relative flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-status-rose-background text-status-rose-text"><RiCalendarCloseLine className="size-5" aria-hidden /></span>
          <p className="text-headline-semibold text-text-primary">{moved ? "Conflict resolved" : "Double-booked at 2 PM"}</p>
        </div>
        <div className="relative grid grid-cols-[3rem_1fr] gap-x-3 text-caption-1-medium text-text-tertiary">
          {["1 PM", "2 PM", "3 PM"].map((h) => (
            <span key={h} className="h-12 border-t border-separator-border pt-1 tabular-nums">{h}</span>
          ))}
          <div className="col-start-2 row-span-3 row-start-1 relative">
            <div className="absolute inset-x-0 top-12 h-12 rounded-lg border-s-4 border-status-blue-text bg-status-blue-background p-2 text-caption-1-semibold text-status-blue-text">Investor sync</div>
            <div
              key={shake}
              data-replay={shake && !moved ? "" : undefined}
              className={cx(
                "pr-no absolute h-12 rounded-lg border-s-4 p-2 text-caption-1-semibold transition-[top,inset-inline-start,background-color] duration-500 ease-[cubic-bezier(.2,.9,.3,1.2)]",
                moved ? "inset-x-0 top-24 border-status-lime-text bg-status-lime-background text-status-lime-text" : "end-0 start-1/3 top-[3.75rem] border-status-rose-text bg-status-rose-background text-status-rose-text shadow-md",
              )}
            >
              Design crit
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="small" className="fx-cta" onClick={() => setMoved((v) => !v)}>{moved ? "Undo" : "Move to 3 PM"}</Button>
          <Button size="small" variant="ghost" onClick={() => { setMoved(false); setShake((s) => s + 1); }}>Keep both</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 41 · Team workload · capacity bars. Follow-through: an overloaded bar
   overshoots the capacity line and wobbles before it settles. */
const LOAD = [
  { who: AVATARS.maria, name: "Mara", h: 32 },
  { who: AVATARS.john, name: "John", h: 46 },
  { who: AVATARS.kianna, name: "Kia", h: 24 },
  { who: AVATARS.michael, name: "Mike", h: 38 },
  { who: AVATARS.aspen, name: "Aspen", h: 41 },
];
export function TeamWorkload() {
  const CAP = 40;
  const MAX = 50;
  return (
    <FxCard label="Team workload" className="flex flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Workload · this week</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">2 people over capacity</p>
        </div>
        <Seg label="Range" value="week" onChange={() => {}} options={[["week", "Week"], ["sprint", "Sprint"]]} />
      </div>
      <div className="relative flex flex-col gap-3">
        <div className="pointer-events-none absolute inset-y-0 z-10 border-s border-dashed border-status-rose-text" style={{ insetInlineStart: `calc(5.5rem + (100% - 5.5rem - 2.5rem) * ${CAP / MAX})` }} aria-hidden>
          <span className="absolute -top-5 -translate-x-1/2 text-caption-2-bold text-status-rose-text">40h</span>
        </div>
        {LOAD.map((p, i) => {
          const over = p.h > CAP;
          return (
            <div key={p.name} className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-0">
              <span className="flex items-center gap-2 text-body-2-medium text-text-primary"><Img src={p.who} alt="" className="size-6 rounded-full object-cover" />{p.name}</span>
              <span className="h-3 overflow-visible rounded-full bg-background-tertiary-default">
                <span className="pr-strain block h-full" data-over={over} style={{ width: `${(p.h / MAX) * 100}%` }}>
                  <span className={cx("fx-bar block h-full rounded-full", over ? "bg-status-rose-text" : "bg-chart-1")} style={vars({ "--i": i })} />
                </span>
              </span>
              <span className={cx("text-end text-caption-1-semibold tabular-nums", over ? "text-status-rose-text" : "text-text-tertiary")}>{p.h}h</span>
            </div>
          );
        })}
      </div>
      <Button variant="secondary" size="small" className="fx-cta self-start">Rebalance</Button>
    </FxCard>
  );
}

/* 42 · Desk booking · 3:4 photo + seat map. Anticipation: a seat pulls
   down a hair on press, then pops to booked. */
const SEATS = Array.from({ length: 12 }, (_, i) => ({ id: `A${i + 1}`, taken: [1, 4, 5, 9].includes(i) }));
export function DeskBooking() {
  const [pick, setPick] = useState<string | null>("A7");
  return (
    <FxCard label="Book a desk" className="relative flex aspect-[3/4] flex-col justify-end overflow-hidden">
      <Shot slug="cowork" />
      <div className="lf-veil-b absolute inset-0" />
      <div className="relative flex flex-col gap-4 p-5">
        <div>
          <p className="flex items-center gap-1 text-caption-1-semibold text-text-secondary"><RiMapPinLine className="size-4" aria-hidden />Studio Loft · Floor 2</p>
          <p className="text-title-2-bold text-text-primary">Book a desk for Friday</p>
        </div>
        <div className="fx-glass-solid rounded-2xl p-3">
          <div className="grid grid-cols-6 gap-1.5" role="radiogroup" aria-label="Desks">
            {SEATS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={pick === s.id}
                disabled={s.taken}
                onClick={() => setPick(s.id)}
                className={cx(
                  "grid h-8 place-items-center rounded-lg text-caption-2-bold transition-[transform,background-color] duration-200 active:scale-[0.92]",
                  s.taken ? "cursor-not-allowed bg-background-tertiary-default text-text-placeholder line-through" : pick === s.id ? "fx-pop bg-accent-500 text-text-white" : "cursor-pointer border border-border-button-default bg-background-primary-default text-text-secondary hover:border-border-button-hover",
                  FOCUS,
                )}
              >
                {s.id}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-caption-1-medium text-text-tertiary">{pick ? `Desk ${pick} · window side` : "Pick a desk"}</span>
            <Button size="small" className="fx-cta" disabled={!pick}>Book</Button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 43 · Weekly review · split with photo. Appeal: ticking the last goal
   makes the score ring glow — the reward is earned, not ambient. */
const GOALS = ["Ship onboarding v2", "Write Q4 plan draft", "1:1s with the team", "Inbox to zero on Friday"];
export function WeeklyReview() {
  const [done, setDone] = useState([true, true, false, false]);
  const n = done.filter(Boolean).length;
  const all = n === GOALS.length;
  return (
    <FxCard label="Weekly review" className="grid md:grid-cols-[1fr_1.1fr]">
      {(play) => (
        <>
          <div className="relative min-h-56 overflow-hidden">
            <Shot slug="home-office" />
            <div className="absolute start-4 top-4"><Chip color="soft">Week 42 · Oct 14–18</Chip></div>
          </div>
          <div className="flex flex-col gap-4 p-5">
            <div className="flex items-center gap-4">
              <span className="pr-glow rounded-full" data-done={all}>
                <Ring pct={play ? n / GOALS.length : 0} size={72} width={8} stroke={all ? "stroke-status-lime-text" : "stroke-chart-1"}>
                  <span className="text-headline-bold tabular-nums text-text-primary">{n}/{GOALS.length}</span>
                </Ring>
              </span>
              <div>
                <Eyebrow>Weekly review</Eyebrow>
                <p className="text-title-3-semibold text-text-primary">{all ? "Clean sweep. Rest well." : "Two to go before Friday"}</p>
              </div>
            </div>
            <ul className="flex flex-col gap-1">
              {GOALS.map((g, i) => (
                <li key={g}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={done[i]}
                    data-checked={done[i]}
                    onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                    className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-start hover:bg-background-secondary-default", FOCUS)}
                  >
                    <Tick on={done[i]} round tone="lime" />
                    <span className={cx("fx-strike text-body-2-medium", done[i] ? "text-text-tertiary" : "text-text-primary")}>{g}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-auto grid grid-cols-3 gap-2 border-t border-separator-border pt-3 text-center">
              {[["Focus", 18, "h"], ["Tasks", 34, ""], ["Meetings", 9, ""]].map(([k, v, u]) => (
                <div key={k as string}>
                  <p className="text-headline-bold text-text-primary"><CountUp to={v as number} play={play} />{u}</p>
                  <p className="text-caption-2-medium text-text-tertiary">{k}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 44 · Inbox zero · 1:1 empty state. Squash & stretch: the tray hops —
   stretched in the air, squashed on landing, its shadow shrinking under it. */
export function InboxZero() {
  return (
    <FxCard label="Inbox zero" className="flex aspect-square flex-col items-center justify-center gap-5 p-6 text-center">
      <div className="relative grid place-items-center" aria-hidden>
        <span className="pr-hop grid size-20 place-items-center rounded-3xl bg-status-lime-background text-status-lime-text">
          <RiInboxLine className="size-10" />
        </span>
        <span className="pr-hop-shadow mt-2 h-2 w-16 rounded-full bg-text-primary/10" />
      </div>
      <div>
        <p className="text-title-3-semibold text-text-primary">Inbox zero</p>
        <p className="mx-auto mt-1 max-w-[16rem] text-body-2-regular text-text-secondary text-pretty">Nothing needs you right now. Go do the thing you’ve been putting off.</p>
      </div>
      <div className="flex gap-2">
        <Button size="small" className="fx-cta">Start focus</Button>
        <Button size="small" variant="ghost">View archive</Button>
      </div>
    </FxCard>
  );
}

/* 45 · Sync failed → loading → loaded · edge state. Timing: retry spins
   once, skeletons hold the exact shape, then content fades through blur. */
export function SyncState() {
  const [state, setState] = useState<"offline" | "loading" | "done">("offline");
  useEffect(() => {
    if (state !== "loading") return;
    const t = setTimeout(() => setState("done"), 1600);
    return () => clearTimeout(t);
  }, [state]);
  const rows = [
    { t: "Review Q4 roadmap", tag: "Strategy" },
    { t: "Reply to Livia’s pricing note", tag: "Web" },
    { t: "Book desk for Friday", tag: "Office" },
  ];
  return (
    <FxCard label="Sync status" className="flex flex-col gap-4 p-5">
      <div
        className={cx(
          "flex items-center gap-3 rounded-2xl p-3 transition-colors duration-300",
          state === "offline" ? "bg-status-orange-background" : state === "loading" ? "bg-background-secondary-default" : "bg-status-lime-background",
        )}
        role="status"
      >
        <span className={cx("grid size-9 shrink-0 place-items-center rounded-xl bg-background-primary-default", state === "offline" ? "text-status-orange-text" : state === "done" ? "text-status-lime-text" : "text-foreground-icon-secondary")}>
          {state === "offline" ? <RiCloudOffLine className="size-5" aria-hidden /> : state === "loading" ? <RiRefreshLine className="size-5 animate-spin" aria-hidden /> : <RiCheckDoubleLine className="fx-pop size-5" aria-hidden />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-body-2-semibold text-text-primary">{state === "offline" ? "You’re offline" : state === "loading" ? "Syncing 3 changes…" : "All synced"}</p>
          <p className="text-caption-1-medium text-text-secondary">{state === "offline" ? "Changes are saved on this device." : state === "loading" ? "Hang tight, this takes a second." : "Last synced just now."}</p>
        </div>
        {state !== "loading" ? (
          <Button size="xs" variant="secondary" leadingIcon={RiRefreshLine} onClick={() => setState(state === "done" ? "offline" : "loading")}>{state === "done" ? "Replay" : "Retry"}</Button>
        ) : null}
      </div>
      <ul className="flex flex-col gap-3">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center gap-3">
            <Skeleton shape="rect" isLoaded={state !== "loading"} className="size-5 shrink-0"><Tick on={false} /></Skeleton>
            <Skeleton shape="text" isLoaded={state !== "loading"} className="min-w-0 flex-1">
              <span className="block truncate text-body-2-medium text-text-primary">{r.t}</span>
            </Skeleton>
            <Skeleton shape="text" isLoaded={state !== "loading"}>
              <Chip variant="subtle" color={state === "offline" ? "orange" : "gray"}>{state === "offline" ? "Pending" : r.tag}</Chip>
            </Skeleton>
          </li>
        ))}
      </ul>
      <p className="flex items-center gap-2 text-caption-1-medium text-text-tertiary">
        <Faces people={[AVATARS.maria, AVATARS.john]} size="size-5" />
        2 teammates editing
      </p>
    </FxCard>
  );
}
