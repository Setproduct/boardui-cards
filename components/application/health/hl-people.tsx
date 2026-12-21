"use client";

import { useState } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBluetoothLine } from "@/components/foundations/icons/remix/RiBluetoothLine";
import { RiCalendarLine } from "@/components/foundations/icons/remix/RiCalendarLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiHeartFill } from "@/components/foundations/icons/remix/RiHeartFill";
import { RiLock2Line } from "@/components/foundations/icons/remix/RiLock2Line";
import { RiMedalFill } from "@/components/foundations/icons/remix/RiMedalFill";
import { RiQrCodeLine } from "@/components/foundations/icons/remix/RiQrCodeLine";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiRunLine } from "@/components/foundations/icons/remix/RiRunLine";
import { RiSendPlane2Fill } from "@/components/foundations/icons/remix/RiSendPlane2Fill";
import { RiShareLine } from "@/components/foundations/icons/remix/RiShareLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiStethoscopeLine } from "@/components/foundations/icons/remix/RiStethoscopeLine";
import { RiUserAddLine } from "@/components/foundations/icons/remix/RiUserAddLine";
import { RiWifiOffLine } from "@/components/foundations/icons/remix/RiWifiOffLine";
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
  HoldButton,
  Media,
  Shot,
  Stat,
  vars,
} from "@/components/application/health/hl-kit";
import { Img } from "@/components/foundations/image/img";

/* Coach profile · 1:1 portrait over a booking row. Arcs: client faces fan on hover. */
export function CoachProfile() {
  return (
    <FxCard label="Coach Marcus Hale" className="fx-fan-host flex flex-col">
      <Media slug="coach-male" ratio="1/1">
        <div className="hl-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-4">
          <div className="flex items-center gap-1.5"><Chip color="lime" variant="caption">Available today</Chip></div>
          <p className="mt-2 text-title-1-semibold text-text-primary">Marcus Hale</p>
          <p className="text-body-2-medium text-text-secondary">Strength &amp; conditioning · 9 yrs</p>
        </div>
      </Media>
      <div className="flex items-center justify-between gap-3 p-5">
        <div className="flex items-center gap-2">
          <Faces people={[AVATARS.aspen, AVATARS.jaydon, AVATARS.kianna, AVATARS.john]} size="size-7" />
          <span className="inline-flex items-center gap-0.5 text-body-2-semibold text-text-primary"><RiStarFill className="size-4 text-chart-8" aria-hidden />4.9</span>
        </div>
        <Button variant="primary" size="small" leadingIcon={RiCalendarLine}>Book · $60</Button>
      </div>
    </FxCard>
  );
}

/* Coach chat. The reply types in with staggered dots, then the bubble springs in. */
export function CoachChat() {
  const [sent, setSent] = useState(false);
  const [reply, setReply] = useState(false);
  return (
    <FxCard label="Message from your coach" className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <Img src="/health/coach-female.webp" alt="" className="size-10 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="text-body-semibold text-text-primary">Ana · your coach</p>
          <p className="text-caption-1-medium text-status-lime-text">Online</p>
        </div>
        <IconButton size="small" icon={RiChat3Line} aria-label="Open chat" />
      </div>
      <div className="mt-4 flex flex-col gap-2" aria-live="polite">
        <p className="hl-bubble max-w-[85%] rounded-2xl rounded-ss-md bg-background-secondary-default px-3 py-2 text-body-2-regular text-text-primary">Great squat session! How did the last set feel — RPE?</p>
        {sent ? <p className="hl-bubble max-w-[85%] self-end rounded-2xl rounded-se-md bg-accent-500 px-3 py-2 text-body-2-regular text-text-white" style={{ transformOrigin: "100% 100%" }}>Solid 8. Could do one more.</p> : null}
        {sent && !reply ? (
          <span className="hl-typing inline-flex w-14 gap-1 rounded-2xl rounded-ss-md bg-background-secondary-default px-3 py-3" aria-label="Ana is typing">
            {[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-foreground-icon-tertiary" style={vars({ "--i": i })} />)}
          </span>
        ) : null}
        {reply ? <p className="hl-bubble max-w-[85%] rounded-2xl rounded-ss-md bg-background-secondary-default px-3 py-2 text-body-2-regular text-text-primary">Perfect. +2.5 kg next week 💪</p> : null}
      </div>
      <div className="mt-auto flex gap-2 pt-4">
        {["RPE 7", "RPE 8", "RPE 9"].map((r) => (
          <Button key={r} variant="secondary" size="small" disabled={sent} onClick={() => { setSent(true); setTimeout(() => setReply(true), 1600); }}>{r}</Button>
        ))}
        <IconButton size="small" icon={sent ? RiRefreshLine : RiSendPlane2Fill} aria-label={sent ? "Reset chat" : "Send"} onClick={() => { setSent(false); setReply(false); }} />
      </div>
    </FxCard>
  );
}

/* Leaderboard. Rows slide in one after another; you're highlighted. */
const BOARD = [
  { n: "Kianna V.", km: 142, a: AVATARS.kianna },
  { n: "John C.", km: 128, a: AVATARS.john },
  { n: "You", km: 121, a: AVATARS.livia, me: true },
  { n: "Aspen L.", km: 117, a: AVATARS.aspen },
  { n: "Michael E.", km: 96, a: AVATARS.michael },
];
export function Leaderboard() {
  return (
    <FxCard label="Club leaderboard" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <div>
          <Eyebrow>November · Distance</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-primary">Harbour Run Club</p>
        </div>
        <RiMedalFill className="size-6 text-chart-8" aria-hidden />
      </div>
      <ol className="fx-stagger mt-3 flex flex-col gap-1" role="list">
        {BOARD.map((r, i) => (
          <li key={r.n} className={cx("flex items-center gap-3 rounded-xl px-2 py-2", r.me && "bg-background-secondary-default ring-1 ring-border-focus-ring")} style={vars({ "--i": i })}>
            <span className={cx("w-5 text-center text-body-2-bold tabular-nums", i === 0 ? "text-chart-8-active" : "text-text-tertiary")}>{i + 1}</span>
            <Img src={r.a} alt="" className="size-8 rounded-full object-cover" />
            <span className={cx("flex-1 text-body-medium", r.me ? "text-body-semibold text-text-primary" : "text-text-primary")}>{r.n}</span>
            <span className="text-body-semibold text-text-primary tabular-nums">{r.km} km</span>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* Group run invite · 16:9. Join flips the button and adds you to the faces. */
export function GroupRunInvite() {
  const [going, setGoing] = useState(false);
  const people = [AVATARS.ann, AVATARS.john, AVATARS.maria, AVATARS.jaydon];
  return (
    <FxCard label="Group run invite" className="fx-fan-host relative min-h-72 sm:aspect-[16/9]">
      <Shot slug="group-run" />
      <div className="hl-veil-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5">
        <div>
          <Chip color="gray" variant="caption">Saturday · 08:00 · Park gate</Chip>
          <p className="mt-2 text-title-1-semibold text-text-primary">Easy 8K + coffee</p>
          <div className="mt-2 flex items-center gap-2">
            <Faces people={going ? [...people, AVATARS.livia] : people} size="size-7" />
            <span className="text-body-2-medium text-text-secondary tabular-nums">{going ? 17 : 16} going</span>
          </div>
        </div>
        <Button variant={going ? "secondary" : "primary"} leadingIcon={going ? RiCheckLine : RiUserAddLine} onClick={() => setGoing((g) => !g)}>
          {going ? "You're in" : "Join run"}
        </Button>
      </div>
    </FxCard>
  );
}

/* Kudos feed. A friend's run with a heart that lands big and settles. */
export function KudosFeed() {
  const [liked, setLiked] = useState(false);
  return (
    <FxCard label="Friend's activity" className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <Img src={AVATARS.maria} alt="" className="size-10 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-body-semibold text-text-primary">Maria Lubin</p>
          <p className="truncate text-caption-1-medium text-text-tertiary">Morning run · 7:12 · Lisbon</p>
        </div>
        <Chip color="lime" variant="caption">PR</Chip>
      </div>
      <p className="mt-3 text-body-regular text-text-primary">First sub-50 10K. The hill at km 7 tried its best.</p>
      <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-background-secondary-default p-3">
        <Stat label="Distance" value="10.0" unit="km" />
        <Stat label="Pace" value="4:56" unit="/km" />
        <Stat label="Time" value="49:23" />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button" aria-pressed={liked} onClick={() => setLiked((v) => !v)}
          className={cx("hl-kudos inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-3 text-body-2-semibold transition-colors duration-200", liked ? "border-transparent bg-status-rose-background text-status-rose-text" : "border-border-button-default text-text-primary", FOCUS)}
        >
          <RiHeartFill className="size-4" aria-hidden />
          <span className="tabular-nums">{liked ? 25 : 24}</span>
        </button>
        <Button variant="secondary" size="small" leadingIcon={RiChat3Line}>3</Button>
        <IconButton size="small" icon={RiShareLine} aria-label="Share" className="ms-auto" />
      </div>
    </FxCard>
  );
}

/* Challenge progress. A runner icon travels the bar to the finish flag. */
export function ChallengeProgress() {
  const pct = 0.68;
  return (
    <FxCard label="November challenge" className="flex flex-col p-5">
      {(play) => (
        <>
          <div className="flex items-start justify-between gap-3">
            <div>
              <Eyebrow>Challenge · 9 days left</Eyebrow>
              <p className="mt-1 text-title-2-semibold text-text-primary">Run 100 km in November</p>
            </div>
            <Chip color="orange" variant="caption">4,210 joined</Chip>
          </div>
          <div className="relative mt-8 h-3 rounded-full bg-chart-track">
            <div className="fx-bar h-full rounded-full bg-gradient-to-r from-chart-8 to-chart-3" style={{ width: `${pct * 100}%` }} />
            <span
              className="absolute -top-6 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-background-primary-default text-chart-3 shadow-sm ring-1 ring-border-button-default transition-[inset-inline-start] duration-[1100ms] [transition-timing-function:var(--fx-spring)] rtl:translate-x-1/2"
              style={{ insetInlineStart: play ? `${pct * 100}%` : "0%" }}
              aria-hidden
            >
              <RiRunLine className="size-4" />
            </span>
          </div>
          <div className="mt-3 flex justify-between text-body-2-medium tabular-nums">
            <span className="text-text-primary"><CountUp to={68} play={play} /> km</span>
            <span className="text-text-tertiary">100 km</span>
          </div>
          <p className="mt-3 text-body-2-regular text-text-secondary">3.6 km a day finishes it. Your usual is 4.1.</p>
        </>
      )}
    </FxCard>
  );
}

/* Badge case. Medals hang on ribbons and swing on hover (follow-through). */
const BADGES = [
  { k: "First 5K", tone: "bg-chart-4", got: true },
  { k: "Early bird", tone: "bg-chart-8", got: true },
  { k: "Half marathon", tone: "bg-chart-5", got: true },
  { k: "100 workouts", tone: "bg-chart-2", got: true },
  { k: "Ultra", tone: "bg-chart-3", got: false },
  { k: "365 streak", tone: "bg-chart-6", got: false },
];
export function BadgeCase() {
  return (
    <FxCard label="Badges" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-2-semibold text-text-primary">Badges</p>
        <p className="text-body-2-medium text-text-tertiary">4 of 32</p>
      </div>
      <ul className="mt-5 grid grid-cols-3 gap-x-3 gap-y-5" role="list">
        {BADGES.map((b) => (
          <li key={b.k} className="flex flex-col items-center text-center">
            <span className="hl-medal relative flex flex-col items-center">
              <span className={cx("h-4 w-5 [clip-path:polygon(0_0,100%_0,75%_100%,25%_100%)]", b.got ? b.tone : "bg-chart-track")} aria-hidden />
              <span className={cx("grid size-14 place-items-center rounded-full ring-4", b.got ? cx(b.tone, "ring-background-secondary-default") : "bg-background-secondary-default ring-background-tertiary-default")}>
                {b.got ? <RiMedalFill className="size-6 text-text-primary/80" aria-hidden /> : <RiLock2Line className="size-5 text-foreground-icon-tertiary" aria-hidden />}
              </span>
            </span>
            <span className={cx("mt-2 text-caption-1-medium", b.got ? "text-text-primary" : "text-text-tertiary")}>{b.k}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* Gym check-in pass · ticket. The scan beam sweeps; hold to check in. */
export function GymPass() {
  const [inside, setInside] = useState(false);
  return (
    <FxCard label="Gym membership pass" className="fx-ticket flex flex-col" lift={false}>
      <Media slug="gym-interior" ratio="21/9">
        <div className="hl-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3 flex items-end justify-between">
          <div>
            <Eyebrow>Membership · Black</Eyebrow>
            <p className="text-title-2-semibold text-text-primary">Northside Studio</p>
          </div>
          <Chip color={inside ? "lime" : "gray"} variant="caption">{inside ? "Checked in" : "Valid to Dec 2027"}</Chip>
        </div>
      </Media>
      <div className="flex items-center gap-4 border-t border-dashed border-separator-border p-5">
        <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-background-secondary-default">
          <RiQrCodeLine className="size-20 text-text-primary" aria-hidden />
          <span className="hl-scan absolute inset-x-2 h-0.5 rounded-full bg-chart-2 shadow-[0_0_12px_2px] shadow-chart-2/60" aria-hidden />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div>
            <p className="text-body-semibold text-text-primary">Livia Saris</p>
            <p className="text-caption-1-medium text-text-tertiary tabular-nums">ID 0042 · 18 visits this month</p>
          </div>
          <HoldButton onDone={() => setInside((v) => !v)} done="Welcome in" fillClassName="bg-chart-2" className="w-full">
            {inside ? "Hold to check out" : "Hold to check in"}
          </HoldButton>
        </div>
      </div>
    </FxCard>
  );
}

/* Membership plans. Picking a plan moves the highlight on a spring. */
const PLANS = [
  { id: "basic", k: "Off-peak", p: 29, f: "Gym floor, 06–16" },
  { id: "plus", k: "Plus", p: 49, f: "All hours + classes" },
  { id: "black", k: "Black", p: 79, f: "Everything + coach chat" },
] as const;
export function MembershipPlans() {
  const [plan, setPlan] = useState<(typeof PLANS)[number]["id"]>("plus");
  const idx = PLANS.findIndex((p) => p.id === plan);
  return (
    <FxCard label="Membership plans" className="flex flex-col p-5">
      <Eyebrow>Membership</Eyebrow>
      <p className="mt-1 text-title-2-semibold text-text-primary">Pick a plan, cancel anytime</p>
      <div className="relative mt-4 flex flex-col gap-2" role="radiogroup" aria-label="Plan">
        <span className="pointer-events-none absolute inset-x-0 h-16 rounded-2xl ring-2 ring-accent-500 transition-transform duration-500 [transition-timing-function:var(--fx-spring)]" style={{ transform: `translateY(calc(${idx} * (4rem + 0.5rem)))` }} aria-hidden />
        {PLANS.map((p) => (
          <button
            key={p.id} type="button" role="radio" aria-checked={plan === p.id} onClick={() => setPlan(p.id)}
            className={cx("flex h-16 cursor-pointer items-center justify-between gap-3 rounded-2xl border border-border-button-default px-4 text-start transition-colors duration-200", plan === p.id ? "bg-background-secondary-default" : "hover:bg-background-secondary-default", FOCUS)}
          >
            <span>
              <span className="block text-body-semibold text-text-primary">{p.k}</span>
              <span className="block text-caption-1-medium text-text-tertiary">{p.f}</span>
            </span>
            <span className="text-title-3-semibold text-text-primary tabular-nums">${p.p}<span className="text-caption-1-medium text-text-tertiary">/mo</span></span>
          </button>
        ))}
      </div>
      <Button variant="primary" className="fx-cta mt-4" trailingIcon={RiArrowRightLine}>Continue with {PLANS[idx].k}</Button>
    </FxCard>
  );
}

/* Doctor check-up · 4:3. Health care, not fitness: calmer type, clear next step. */
export function DoctorCheckup() {
  return (
    <FxCard label="Annual check-up" className="flex flex-col">
      <Media slug="doctor-checkup" ratio="4/3" />
      <div className="p-5">
        <div className="flex items-center gap-2">
          <RiStethoscopeLine className="size-5 text-foreground-icon-secondary" aria-hidden />
          <Eyebrow>Annual check-up</Eyebrow>
        </div>
        <p className="mt-1 text-title-2-semibold text-text-primary">Dr. Elena Ruiz · GP</p>
        <p className="text-body-2-regular text-text-secondary">Bloods, blood pressure and a 20-minute chat. Covered by your plan.</p>
        <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-background-secondary-default px-3 py-2.5">
          <span className="text-body-2-semibold text-text-primary">Thu 12 Dec · 09:40</span>
          <Button variant="primary" size="small">Confirm</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* Vitals panel. Four numbers, each with its normal range as a track. */
const VITALS = [
  { k: "Blood pressure", v: "118/76", u: "mmHg", pos: 0.42, ok: true },
  { k: "Resting HR", v: "54", u: "bpm", pos: 0.3, ok: true },
  { k: "SpO₂", v: "98", u: "%", pos: 0.82, ok: true },
  { k: "Glucose", v: "104", u: "mg/dL", pos: 0.7, ok: false },
];
export function VitalsPanel() {
  return (
    <FxCard label="Vitals" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="text-title-2-semibold text-text-primary">Vitals</p>
        <span className="text-caption-1-medium text-text-tertiary">Updated 08:12</span>
      </div>
      <ul className="fx-stagger mt-3 flex flex-col divide-y divide-separator-border" role="list">
        {VITALS.map((v, i) => (
          <li key={v.k} className="py-3" style={vars({ "--i": i })}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-body-2-medium text-text-secondary">{v.k}</span>
              <span className="text-body-semibold text-text-primary tabular-nums">{v.v} <span className="text-caption-1-medium text-text-tertiary">{v.u}</span></span>
            </div>
            <div className="relative mt-2 h-1.5 rounded-full bg-gradient-to-r from-chart-2/40 via-chart-2/40 to-chart-8/60">
              <span className={cx("absolute -top-1 size-3.5 -translate-x-1/2 rounded-full ring-2 ring-background-primary-default rtl:translate-x-1/2", v.ok ? "bg-chart-2-active" : "bg-chart-8-active")} style={{ insetInlineStart: `${v.pos * 100}%` }} aria-hidden />
            </div>
            {!v.ok ? <p className="mt-1.5 text-caption-1-medium text-status-yellow-text">Slightly high after breakfast — recheck fasting.</p> : null}
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* Empty state. No workouts yet: an inviting first step, not a blank box. */
export function EmptyWorkouts() {
  return (
    <FxCard label="No workouts yet" className="flex flex-col items-center p-6 text-center">
      <div className="relative mt-2 grid size-24 place-items-center" aria-hidden>
        <span className="absolute inset-0 rounded-full border-2 border-dashed border-border-button-hover" />
        <span className="hl-reach grid size-14 place-items-center rounded-2xl bg-status-lime-background text-status-lime-text">
          <RiRunLine className="size-7" />
        </span>
      </div>
      <p className="mt-4 text-title-3-semibold text-text-primary">Your first workout goes here</p>
      <p className="mt-1 max-w-[30ch] text-body-2-regular text-text-secondary">Log one manually, or connect a watch and we&apos;ll fill this in as you move.</p>
      <div className="mt-4 flex gap-2">
        <Button variant="primary" size="small">Log workout</Button>
        <Button variant="secondary" size="small" leadingIcon={RiBluetoothLine}>Connect</Button>
      </div>
    </FxCard>
  );
}

/* Skeleton. Loading with the real heights, so nothing jumps when data lands. */
export function SyncSkeleton() {
  return (
    <FxCard label="Loading workout summary" className="flex flex-col p-5" lift={false}>
      <div aria-busy="true" aria-live="polite" className="flex flex-col">
        <span className="sr-only">Syncing your watch…</span>
        <div className="flex items-center gap-3" aria-hidden>
          <span className="hl-skel size-10 rounded-full" />
          <div className="flex flex-1 flex-col gap-1.5">
            <span className="hl-skel h-4 w-1/2 rounded-md" />
            <span className="hl-skel h-3 w-1/3 rounded-md" />
          </div>
        </div>
        <span className="hl-skel mt-4 h-28 rounded-xl" aria-hidden />
        <div className="mt-4 grid grid-cols-3 gap-3" aria-hidden>
          {[0, 1, 2].map((i) => <span key={i} className="hl-skel h-10 rounded-lg" />)}
        </div>
        <p className="mt-4 inline-flex items-center gap-1.5 text-caption-1-medium text-text-tertiary"><RiBluetoothLine className="size-3.5" aria-hidden />Syncing Pulse 3 · 2 workouts</p>
      </div>
    </FxCard>
  );
}

/* Offline. The workout was recorded; it'll upload later. Say so plainly. */
export function OfflineWorkout() {
  return (
    <FxCard label="Workout saved offline" className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-status-yellow-background text-status-yellow-text"><RiWifiOffLine className="size-5" aria-hidden /></span>
        <div>
          <p className="text-body-semibold text-text-primary">Saved on this phone</p>
          <p className="text-caption-1-medium text-text-tertiary">Uploads when you&apos;re back online</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl border border-dashed border-border-button-hover p-3">
        <Stat label="Trail run" value="8.4" unit="km" />
        <Stat label="Time" value="52:10" />
        <Stat label="Avg HR" value="151" />
      </div>
      <p className="mt-3 text-body-2-regular text-text-secondary">Your rings and streak already count it. Kudos and leaderboard wait for the upload.</p>
      <Button variant="secondary" size="small" className="mt-4 self-start" leadingIcon={RiRefreshLine}>Try now</Button>
    </FxCard>
  );
}

/* Year in motion · 3:4. The closing card: a recap poster that counts up. */
export function YearRecap() {
  return (
    <FxCard label="Your 2026 in motion" className="relative aspect-[3/4]">
      {(play) => (
        <>
          <Shot slug="running-track" />
          <div className="absolute inset-0 bg-gradient-to-b from-background-primary-default/85 via-background-primary-default/55 to-background-primary-default/90" />
          <div className="relative flex h-full flex-col justify-between p-6">
            <div>
              <Eyebrow>2026 · Wrapped</Eyebrow>
              <p className="mt-2 text-display-4-semibold text-text-primary">Your year<br />in motion</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4">
              {[
                { k: "Kilometres", v: 1842 },
                { k: "Workouts", v: 236 },
                { k: "Hours", v: 214 },
                { k: "PRs", v: 11 },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="text-caption-1-medium text-text-tertiary">{s.k}</dt>
                  <dd className="text-title-1-semibold text-text-primary"><CountUp to={s.v} play={play} duration={1600} /></dd>
                </div>
              ))}
            </dl>
            <Button variant="primary" leadingIcon={RiShareLine}>Share your year</Button>
          </div>
        </>
      )}
    </FxCard>
  );
}
