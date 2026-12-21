"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { RiArrowUpLine } from "@/components/foundations/icons/remix/RiArrowUpLine";
import { RiAwardLine } from "@/components/foundations/icons/remix/RiAwardLine";
import { RiCalendarCheckLine } from "@/components/foundations/icons/remix/RiCalendarCheckLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCustomerService2Line } from "@/components/foundations/icons/remix/RiCustomerService2Line";
import { RiFireLine } from "@/components/foundations/icons/remix/RiFireLine";
import { RiHandCoinLine } from "@/components/foundations/icons/remix/RiHandCoinLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiTeamLine } from "@/components/foundations/icons/remix/RiTeamLine";
import { RiTimeLine } from "@/components/foundations/icons/remix/RiTimeLine";
import { RiTrophyLine } from "@/components/foundations/icons/remix/RiTrophyLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Delta,
  Eyebrow,
  FOCUS,
  Faces,
  FxCard,
  Head,
  Live,
  Media,
  Meter,
  Ring,
  Seg,
  Shot,
  WEEK,
  chart,
  money,
  tint,
  useTick,
  vars,
} from "@/components/application/dashboard-cards/db-kit";
import { Img } from "@/components/foundations/image/img";

const P = AVATARS;

/* 55 · Sales leaderboard · re-rank. Slow in / out: when the period changes,
   rows travel to their new rank instead of jumping; the leader squashes as
   it lands (squash & stretch). */
export function Leaderboard() {
  const people = [
    { n: "Livia Saris", a: P.livia, w: 182, m: 640 },
    { n: "Michael Ekström", a: P.michael, w: 214, m: 590 },
    { n: "Kianna Vaccaro", a: P.kianna, w: 150, m: 712 },
    { n: "John Clarkson", a: P.john, w: 96, m: 488 },
    { n: "Aspen Lubin", a: P.aspen, w: 133, m: 402 },
  ];
  const [p, setP] = useState<"w" | "m">("w");
  const ranked = [...people].sort((x, y) => y[p] - x[p]);
  const max = ranked[0][p];
  const ROW = 56;
  return (
    <FxCard label="Sales leaderboard" className="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-3">
        <Head title="Leaderboard" sub="Closed-won, $K" icon={RiTrophyLine} tone={4} />
        <Seg label="Period" value={p} onChange={setP} options={[["w", "Week"], ["m", "Month"]]} />
      </div>
      <ol className="relative" style={{ height: ROW * people.length }}>
        {people.map((x) => {
          const rank = ranked.indexOf(x);
          return (
            <li key={x.n} className="db-rank absolute inset-x-0 flex items-center gap-3" style={{ height: ROW, transform: `translateY(${rank * ROW}px)` }}>
              <span className={cx("grid size-7 shrink-0 place-items-center rounded-lg text-caption-1-bold", rank === 0 ? "bg-status-yellow-background text-status-yellow-text" : "bg-background-secondary-default text-text-secondary")}>{rank + 1}</span>
              <Img src={x.a} alt="" className={cx("size-9 shrink-0 rounded-full object-cover", rank === 0 && "db-land")} key={`${x.n}-${p}-${rank}`} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-body-2-semibold text-text-primary">{x.n}</p>
                <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-chart-track">
                  <span className="block h-full rounded-full transition-[width] duration-700" style={{ width: `${(x[p] / max) * 100}%`, background: chart(rank === 0 ? 4 : 1), transitionTimingFunction: "var(--fx-in-out)" }} />
                </span>
              </div>
              <span className="w-14 text-end text-body-2-semibold text-text-primary tabular-nums">${x[p]}K</span>
            </li>
          );
        })}
      </ol>
    </FxCard>
  );
}

/* 56 · Sales director · 4:5 portrait. Staging: the portrait is the stage;
   quota ring and one sentence are all that share it. */
export function RepPortrait() {
  return (
    <FxCard label="Regional sales director" className="relative flex aspect-[4/5] flex-col justify-end">
      {(play) => (
        <>
          <div className="db-photo-dim absolute inset-0"><Shot slug="ceo-portrait" /></div>
          <div className="fx-scrim-b absolute inset-0" />
          <div className="relative flex items-end justify-between gap-4 p-6 text-text-white">
            <div className="min-w-0">
              <p className="text-caption-1-medium text-text-white/75">EMEA · Sales director</p>
              <p className="text-title-2-semibold">Erik Holm</p>
              <p className="mt-1 text-caption-1-medium text-text-white/80">$2.1M closed · 14 deals · 31% win rate</p>
            </div>
            <div className="relative grid size-20 shrink-0 place-items-center">
              <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="40" cy="40" r="34" fill="none" strokeWidth="6" stroke="rgb(255 255 255 / 0.25)" />
                <circle cx="40" cy="40" r="34" fill="none" strokeWidth="6" strokeLinecap="round" stroke="white" pathLength={100} className="fx-draw" style={vars({ "--len": 100, "--to": 100 - 112 / 1.25 })} />
              </svg>
              <div className="text-center"><p className="text-body-bold tabular-nums"><CountUp to={112} play={play} />%</p><p className="text-caption-2-medium text-text-white/75">quota</p></div>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 57 · Pipeline stages · kanban summary. Overlapping action: columns rise
   on a stagger; the money counter at the top rolls last. */
export function PipelineColumns() {
  const cols = [
    ["Lead", 42, 1.2, 1],
    ["Qualified", 28, 2.4, 2],
    ["Proposal", 14, 1.9, 3],
    ["Negotiation", 8, 1.4, 4],
    ["Won", 5, 0.9, 1],
  ] as const;
  return (
    <FxCard label="Pipeline" className="flex flex-col gap-4 p-6">
      {(play) => (
        <>
          <div className="flex items-end justify-between gap-3">
            <div>
              <Eyebrow>Open pipeline</Eyebrow>
              <p className="text-title-1-bold text-text-primary"><CountUp to={7800000} play={play} duration={1400} format={(v) => money(v, { compact: true })} /></p>
            </div>
            <span className="text-caption-1-medium text-text-tertiary">97 deals · weighted $3.1M</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {cols.map(([l, n, v, t], i) => (
              <div key={l} className="flex flex-col gap-2">
                <div className="flex h-32 items-end rounded-xl bg-background-secondary-default p-1.5">
                  <span className="fx-bar-y block w-full rounded-lg" style={{ ...vars({ "--i": i }), height: `${(v / 2.4) * 100}%`, background: chart(t) }} />
                </div>
                <div>
                  <p className="truncate text-caption-1-semibold text-text-primary">{l}</p>
                  <p className="text-caption-2-medium text-text-tertiary tabular-nums">{n} · ${v}M</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 58 · Deal won · stamp. Exaggeration: "WON" slams in at 2.4× and rotates
   to rest; confetti falls on arcs (fx.css). */
export function DealWon() {
  const [k, setK] = useState(0);
  const colors = [chart(1), chart(2), chart(3), chart(4), chart(5)];
  return (
    <FxCard label="Deal won" className="relative flex flex-col gap-4 overflow-hidden p-6">
      <div className="fx-confetti pointer-events-none absolute inset-0" key={k} data-replay={k ? "" : undefined} aria-hidden>
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={vars({ "--x": `${(i * 37) % 100}%`, "--c": colors[i % 5], "--drift": `${((i * 13) % 60) - 30}px`, "--spin": `${300 + i * 40}deg`, "--delay": `${300 + i * 40}ms` })} />
        ))}
      </div>
      <div className="flex items-start justify-between">
        <Head title="Globex · Enterprise" sub="Closed by Kianna Vaccaro" icon={RiHandCoinLine} tone={1} />
        <span key={`s-${k}`} className="fx-stamp rounded-xl border-[3px] border-status-lime-text px-3 py-1 text-title-3-bold text-status-lime-text" data-replay={k ? "" : undefined}>WON</span>
      </div>
      <p className="text-display-4-bold text-text-primary">$486,000</p>
      <div className="flex items-center justify-between">
        <span className="text-caption-1-medium text-text-tertiary">3-year term · 92-day cycle</span>
        <Button size="small" variant="secondary" onClick={() => setK((v) => v + 1)}>Celebrate again</Button>
      </div>
    </FxCard>
  );
}

/* 59 · Team workload · capacity bars. Follow-through: overloaded bars
   overshoot past 100% and the overflow tips red. */
export function Workload() {
  const team = [
    ["Ann", P.ann, 72],
    ["John", P.john, 104],
    ["Maria", P.maria, 88],
    ["Aspen", P.aspen, 46],
    ["Michael", P.michael, 118],
  ] as const;
  return (
    <FxCard label="Team workload" className="flex flex-col gap-4 p-6">
      <Head title="Workload" sub="This sprint · hours vs capacity" icon={RiTeamLine} tone={3} />
      <ul className="grid gap-3">
        {team.map(([n, a, v], i) => (
          <li key={n} className="grid grid-cols-[auto_4rem_1fr_3rem] items-center gap-3">
            <Img src={a} alt="" className="size-7 rounded-full object-cover" />
            <span className="text-caption-1-semibold text-text-primary">{n}</span>
            <span className="relative block h-3 rounded-full bg-chart-track">
              <span className="fx-bar absolute inset-y-0 start-0 rounded-full" style={{ ...vars({ "--i": i }), width: `${Math.min(v, 100) * 0.83}%`, background: chart(1) }} />
              {v > 100 ? <span className="fx-bar absolute inset-y-0 rounded-e-full" style={{ ...vars({ "--i": i + 3 }), insetInlineStart: "83%", width: `${(v - 100) * 0.83}%`, background: chart(5) }} /> : null}
              <span className="absolute -inset-y-1 w-px bg-text-tertiary" style={{ insetInlineStart: "83%" }} aria-hidden />
            </span>
            <span className={cx("text-end text-caption-1-semibold tabular-nums", v > 100 ? "text-status-rose-text" : "text-text-secondary")}>{v}%</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 60 · OKR tree. Overlapping action: key results unfold under the
   objective one at a time, each ring sweeping as it arrives. */
export function OkrCard() {
  const krs = [
    ["Lift activation to 45%", 0.82, 1],
    ["Ship self-serve onboarding", 0.6, 2],
    ["Cut time-to-value under 3 days", 0.34, 4],
  ] as const;
  return (
    <FxCard label="Objectives and key results" className="flex flex-col gap-4 p-6">
      <div>
        <Chip variant="caption" color="purple">Objective · Q1</Chip>
        <p className="mt-2 text-headline-semibold text-text-primary">Make the first week unforgettable</p>
      </div>
      <ul className="fx-stagger grid gap-2">
        {krs.map(([l, v, t], i) => (
          <li key={l} className="flex items-center gap-3 rounded-2xl bg-background-secondary-default p-3" style={vars({ "--i": i + 1 })}>
            <Ring pct={v} size={40} width={5} stroke={`stroke-chart-${t}`}>
              <span className="text-caption-2-bold text-text-primary">{Math.round(v * 100)}</span>
            </Ring>
            <span className="flex-1 text-body-2-medium text-text-primary">{l}</span>
            <Chip variant="caption" color={v > 0.7 ? "lime" : v > 0.5 ? "yellow" : "rose"}>{v > 0.7 ? "On track" : v > 0.5 ? "At risk" : "Behind"}</Chip>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 61 · Support queue · agent photo. Secondary action: the live ring around
   the agent pulses while the queue numbers lead. */
export function SupportQueue() {
  const t = useTick(3000);
  const waiting = 12 + (t % 4);
  return (
    <FxCard label="Support queue" className="grid sm:grid-cols-[2fr_3fr]">
      <Media slug="support-agent" className="aspect-square sm:aspect-auto">
        <span className="fx-glass-solid absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary"><Live className="text-status-lime-text" />18 online</span>
      </Media>
      <div className="flex flex-col gap-4 p-6">
        <Head title="Support queue" sub="All channels" icon={RiCustomerService2Line} tone={2} />
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-background-secondary-default p-3"><p className="text-caption-1-medium text-text-tertiary">Waiting</p><p key={waiting} className="db-land text-title-1-bold text-text-primary tabular-nums">{waiting}</p></div>
          <div className="rounded-2xl bg-background-secondary-default p-3"><p className="text-caption-1-medium text-text-tertiary">First reply</p><p className="text-title-1-bold text-text-primary tabular-nums">1m 48s</p></div>
          <div className="rounded-2xl bg-background-secondary-default p-3"><p className="text-caption-1-medium text-text-tertiary">CSAT</p><p className="text-title-1-bold text-text-primary tabular-nums">96%</p></div>
          <div className="rounded-2xl bg-background-secondary-default p-3"><p className="text-caption-1-medium text-text-tertiary">Resolved</p><p className="text-title-1-bold text-text-primary tabular-nums">412</p></div>
        </div>
      </div>
    </FxCard>
  );
}

/* 62 · CSAT faces. Squash & stretch: the picked face boings; its bar grows
   to show what share of people agree. */
export function CsatFaces() {
  const faces = [["😠", 4], ["🙁", 7], ["😐", 12], ["🙂", 33], ["😍", 44]] as const;
  const [pick, setPick] = useState<number | null>(4);
  return (
    <FxCard label="Customer satisfaction" className="flex flex-col gap-4 p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-body-semibold text-text-primary">How did we do?</h3>
        <span className="text-caption-1-medium text-text-tertiary">2,148 ratings</span>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {faces.map(([f, v], i) => (
          <button key={i} type="button" aria-pressed={pick === i} aria-label={`Rating ${i + 1} of 5, ${v}%`} onClick={() => setPick(i)} className={cx("flex cursor-pointer flex-col items-center gap-2 rounded-2xl p-2 transition-colors", pick === i ? "bg-background-secondary-default" : "hover:bg-background-secondary-default", FOCUS)}>
            <span key={`${i}-${pick === i}`} className="fx-face text-title-1-regular" data-picked={pick === i}>{f}</span>
            <span className="flex h-16 w-2.5 items-end overflow-hidden rounded-full bg-chart-track">
              <span className="fx-bar-y block w-full rounded-full" style={{ ...vars({ "--i": i }), height: `${v * 2}%`, background: chart(i > 2 ? 1 : i === 2 ? 4 : 5) }} />
            </span>
            <span className="text-caption-2-semibold text-text-secondary tabular-nums">{v}%</span>
          </button>
        ))}
      </div>
    </FxCard>
  );
}

/* 63 · Hiring pipeline · dots. Arcs: candidate dots hop from stage to stage
   on a parabola when you advance them. */
export function HiringPipeline() {
  const stages = ["Applied", "Screen", "Onsite", "Offer"];
  const [pos, setPos] = useState([0, 0, 1, 1, 2, 3]);
  return (
    <FxCard label="Hiring pipeline" className="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-3">
        <Head title="Senior Designer" sub="6 candidates · opened 18 days ago" icon={RiCalendarCheckLine} tone={4} className="min-w-0 flex-1" />
        <Button size="small" variant="secondary" onClick={() => setPos((p) => p.map((v, i) => (i === p.findIndex((x) => x < 3) ? v + 1 : v)))}>Advance</Button>
      </div>
      <div className="relative grid grid-cols-4 gap-2">
        {stages.map((s, si) => (
          <div key={s} className="flex flex-col items-center gap-2 rounded-2xl bg-background-secondary-default p-2 pb-3">
            <span className="text-caption-2-semibold text-text-tertiary">{s}</span>
            <div className="flex min-h-16 flex-wrap content-start justify-center gap-1">
              {pos.map((p, i) => (p === si ? <Img key={`${i}-${p}`} src={Object.values(P)[i]} alt="" className="fx-token-dot size-7 rounded-full object-cover ring-2 ring-background-primary-default" style={{ animation: "fx-hop 520ms var(--fx-in-out)" }} /> : null))}
            </div>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 64 · Team meeting · 16:9 photo. Staging: the meeting is the scene; the
   standup stats sit in one glass strip at the bottom. */
export function StandupHero() {
  return (
    <FxCard label="Daily standup" className="relative aspect-[16/9] min-h-[16rem]">
      <div className="db-photo-dim absolute inset-0"><Shot slug="team-meeting" /></div>
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-6 text-text-white">
        <span className="db-chip inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-caption-1-semibold"><RiTimeLine className="size-4" aria-hidden />Standup · 09:30</span>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-title-2-semibold">Growth squad</p>
            <div className="fx-fan-host mt-2"><Faces people={[P.ann, P.john, P.maria, P.aspen, P.kianna]} ring="ring-text-white/60" /></div>
          </div>
          <div className="fx-glass grid grid-cols-3 gap-4 rounded-2xl px-4 py-3">
            {[["Done", "14"], ["Doing", "9"], ["Blocked", "2"]].map(([l, v]) => <div key={l}><p className="text-caption-1-medium text-text-white/70">{l}</p><p className="text-title-3-semibold tabular-nums">{v}</p></div>)}
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 65 · Streak · flame. Secondary action: the flame flickers off-beat while
   the day dots, the actual progress, stay still. */
export function ShipStreak() {
  return (
    <FxCard label="Shipping streak" className="flex flex-col gap-4 p-6">
      <div className="flex items-center gap-4">
        <span className="relative grid size-16 shrink-0 place-items-center rounded-3xl bg-status-orange-background text-status-orange-text">
          <RiFireLine className="db-breathe size-9" aria-hidden />
        </span>
        <div>
          <p className="text-display-4-bold text-text-primary tabular-nums">23 days</p>
          <p className="text-caption-1-medium text-text-tertiary">shipping something every weekday</p>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {WEEK.map((d, i) => (
          <div key={d} className="flex flex-col items-center gap-1">
            <span className={cx("db-pop grid size-8 place-items-center rounded-full", i < 5 ? "bg-status-orange-text text-text-white" : "bg-background-secondary-default text-text-tertiary")} style={vars({ "--i": i, "--step": "70ms" })}>
              {i < 5 ? <RiCheckLine className="size-4" aria-hidden /> : null}
            </span>
            <span className="text-caption-2-semibold text-text-tertiary">{d[0]}</span>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 66 · Quota attainment · bars per rep. Follow-through: the bars race up
   and the 100% line is already waiting (anticipation). */
export function QuotaBars() {
  const reps = [["L", 128], ["M", 112], ["K", 97], ["J", 84], ["A", 66], ["T", 51]] as const;
  return (
    <FxCard label="Quota attainment" className="flex flex-col gap-4 p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-body-semibold text-text-primary">Quota attainment</h3>
        <span className="text-caption-1-medium text-text-tertiary">3 of 6 at quota</span>
      </div>
      <div className="relative flex h-40 items-end gap-3">
        <span className="absolute inset-x-0 border-t-2 border-dashed border-text-tertiary" style={{ bottom: `${(100 / 140) * 100}%` }} aria-hidden>
          <span className="absolute -top-5 end-0 text-caption-2-semibold text-text-tertiary">100%</span>
        </span>
        {reps.map(([n, v], i) => (
          <div key={n} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <span className="text-caption-2-bold text-text-primary tabular-nums">{v}%</span>
            <span className="fx-bar-y block w-full rounded-t-lg" style={{ ...vars({ "--i": i }), height: `${(v / 140) * 100}%`, background: v >= 100 ? chart(1) : chart(3) }} />
            <span className="text-caption-2-semibold text-text-tertiary">{n}</span>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 67 · Analyst insight · 3:4 portrait. Staging: the person and a single
   pull-quote — the dashboard as editorial. */
export function AnalystNote() {
  return (
    <FxCard label="Analyst note" className="relative flex aspect-[3/4] flex-col justify-end">
      <div className="db-photo-dim absolute inset-0"><Shot slug="analyst-woman" /></div>
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative p-6 text-text-white">
        <RiChat3Line className="size-6 opacity-80" aria-hidden />
        <p className="mt-2 text-title-3-semibold text-balance">“Weekend orders grew 3× faster than weekdays. We should move the promo to Saturday.”</p>
        <p className="mt-3 text-caption-1-medium text-text-white/75">Maya Chen · Growth analyst · 2h ago</p>
      </div>
    </FxCard>
  );
}

/* 68 · Reviews summary. Staging: stars pop in left to right; the score
   counts up only after the last one lands. */
export function ReviewScore() {
  const dist = [68, 19, 7, 3, 3];
  return (
    <FxCard label="Customer reviews" className="flex gap-5 p-6">
      {(play) => (
        <>
          <div className="flex flex-col items-center justify-center gap-1">
            <p className="text-display-3-bold text-text-primary"><CountUp to={47} play={play} format={(v) => (v / 10).toFixed(1)} /></p>
            <span className="flex text-status-yellow-text">{Array.from({ length: 5 }, (_, i) => <RiStarFill key={i} className="db-pop size-4" style={vars({ "--i": i, "--step": "80ms" })} aria-hidden />)}</span>
            <span className="text-caption-1-medium text-text-tertiary">8,204 reviews</span>
          </div>
          <ul className="grid flex-1 gap-1.5">
            {dist.map((v, i) => (
              <li key={i} className="grid grid-cols-[1rem_1fr_2.5rem] items-center gap-2 text-caption-1-medium">
                <span className="text-text-secondary">{5 - i}</span>
                <Meter value={v} tone={i < 2 ? 1 : i === 2 ? 4 : 5} i={i} className="h-2" />
                <span className="text-end text-text-tertiary tabular-nums">{v}%</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </FxCard>
  );
}

/* 69 · Trophy · milestone. Exaggeration: the trophy drops in from above,
   squashes on landing and stands. */
export function Milestone() {
  return (
    <FxCard label="Milestone reached" className="flex flex-col items-center gap-3 p-6 text-center">
      <span className="db-drop grid size-20 place-items-center rounded-full bg-status-yellow-background text-status-yellow-text"><RiTrophyLine className="size-10" aria-hidden /></span>
      <p className="text-headline-semibold text-text-primary">10,000 customers</p>
      <p className="max-w-[28ch] text-caption-1-medium text-text-tertiary">Reached 41 days ahead of plan. Customer 10,000 was Blue Bottle, Tokyo.</p>
      <Button size="small" variant="secondary" leadingIcon={RiAwardLine}>Share with team</Button>
    </FxCard>
  );
}

/* 70 · Commission estimator. Follow-through: the payout rolls and its bar
   overshoots as you drag the closed amount. */
export function Commission() {
  const [deals, setDeals] = useState(240);
  const rate = deals > 300 ? 0.12 : deals > 200 ? 0.1 : 0.08;
  return (
    <FxCard label="Commission estimator" className="flex flex-col gap-4 p-6">
      <Head title="Your commission" sub="December · accelerators at $200K and $300K" icon={RiHandCoinLine} tone={1} />
      <p className="text-display-4-bold text-text-primary tabular-nums">{money(deals * 1000 * rate)}</p>
      <input
        type="range"
        min={50}
        max={400}
        step={10}
        value={deals}
        onChange={(e) => setDeals(Number(e.target.value))}
        aria-label="Closed amount in thousands"
        className={cx("w-full cursor-pointer accent-[var(--color-accent-500)]", FOCUS)}
      />
      <div className="flex justify-between text-caption-1-medium text-text-tertiary">
        <span>Closed ${deals}K</span>
        <span key={rate} className="db-land rounded-md bg-status-lime-background px-1.5 text-status-lime-text">{Math.round(rate * 100)}% rate</span>
      </div>
    </FxCard>
  );
}

/* 71 · Meeting load · week. Overlapping action: blocks drop into each day
   column, top to bottom, like a calendar filling. */
export function MeetingLoad() {
  const days = [[2, 1, 1], [3, 2], [1, 1], [2, 2, 1, 1], [1]] as const;
  return (
    <FxCard label="Meeting load" className="flex flex-col gap-4 p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-body-semibold text-text-primary">Meetings this week</h3>
        <Delta value={-12} suffix="%" className="text-caption-1-semibold" />
      </div>
      <div className="grid grid-cols-5 gap-2">
        {days.map((d, i) => (
          <div key={i} className="flex h-36 flex-col gap-1 rounded-xl bg-background-secondary-default p-1">
            {d.map((h, j) => (
              <span key={j} className="db-pop rounded-md" style={{ ...vars({ "--i": i * 2 + j, "--step": "60ms" }), flex: `0 0 ${h * 18}px`, ...tint(j % 2 ? 2 : 1, 55) }} />
            ))}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-5 text-center text-caption-2-semibold text-text-tertiary">{WEEK.slice(0, 5).map((d) => <span key={d}>{d}</span>)}</div>
      <p className="text-caption-1-medium text-text-tertiary">14.5h in meetings · 2 focus blocks protected</p>
    </FxCard>
  );
}

/* 72 · Team pulse. Secondary action: avatars fan on hover while the
   headline mood score stays put. */
export function TeamPulse() {
  return (
    <FxCard label="Team pulse" className="fx-fan-host flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <Eyebrow>Weekly pulse · 38 responses</Eyebrow>
        <Chip variant="caption" color="lime"><RiArrowUpLine className="me-0.5 size-3.5" aria-hidden />0.3</Chip>
      </div>
      <p className="text-display-3-bold text-text-primary">8.2<span className="text-title-3-semibold text-text-tertiary">/10</span></p>
      <div className="grid grid-cols-10 gap-1" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="fx-bar-y h-10 rounded-md" style={{ ...vars({ "--i": i }), background: i < 8 ? chart(1) : i === 8 ? `color-mix(in srgb, ${chart(1)} 40%, var(--color-chart-track))` : "var(--color-chart-track)" }} />
        ))}
      </div>
      <Faces people={[P.livia, P.michael, P.kianna, P.john, P.ann]} />
    </FxCard>
  );
}
