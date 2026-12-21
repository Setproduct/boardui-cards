"use client";

import { useEffect, useRef, useState } from "react";
import { RiArrowUpLine } from "@/components/foundations/icons/remix/RiArrowUpLine";
import { RiFlashlightFill } from "@/components/foundations/icons/remix/RiFlashlightFill";
import { RiFootballLine } from "@/components/foundations/icons/remix/RiFootballLine";
import { RiNotification3Line } from "@/components/foundations/icons/remix/RiNotification3Line";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRocket2Fill } from "@/components/foundations/icons/remix/RiRocket2Fill";
import { RiThunderstormsLine } from "@/components/foundations/icons/remix/RiThunderstormsLine";
import { RiWindyLine } from "@/components/foundations/icons/remix/RiWindyLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  FOCUS,
  FxCard,
  Kicker,
  LiveTag,
  Media,
  Meta,
  Shot,
  Spark,
  Words,
  clock,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/news/nw-kit";
import { Img } from "@/components/foundations/image/img";

/* 11 · Live blog. New entries arrive on a timer and drop in with a squash;
   the "new posts" pill appears instead of shoving the reader's place when
   the feed is paused (staging: one thing changes, and you choose when). */
const POOL = [
  ["Rescue boats have reached Vale do Rio, the last village without road access.", "Field desk"],
  ["Regional governor: 1,240 people evacuated overnight, no new casualties reported.", "Ann Press"],
  ["River level at the central gauge falling for the first time in 72 hours.", "Data desk"],
  ["Power restored to 60% of homes in the northern districts.", "Field desk"],
  ["Volunteers asked to stay away from the main bridge until engineers finish checks.", "Ann Press"],
] as const;

export function LiveBlog() {
  const [entries, setEntries] = useState([
    { id: -1, time: "19:40", text: "Army engineers begin building a temporary crossing south of the dam.", by: "Field desk" },
    { id: -2, time: "19:26", text: "Helicopters resume supply drops after the wind eases below 40 km/h.", by: "Ann Press" },
    { id: -3, time: "19:05", text: "Schools in three districts will stay closed until Monday.", by: "Regional desk" },
  ]);
  const [paused, setPaused] = useState(false);
  const [queued, setQueued] = useState(0);
  const [fresh, setFresh] = useState(false);
  const next = useRef(0);
  const minute = useRef(41);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      if (paused) return setQueued((q) => Math.min(q + 1, 9));
      const [text, by] = POOL[next.current % POOL.length];
      next.current += 1;
      minute.current += 2;
      const time = `19:${String(minute.current % 60).padStart(2, "0")}`;
      setEntries((e) => [{ id: next.current, time, text, by }, ...e].slice(0, 4));
      setFresh(true);
    }, 4200);
    return () => clearInterval(id);
  }, [paused, reduced]);

  return (
    <FxCard label="Live coverage: floods" className="flex flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <LiveTag />
        <button
          type="button"
          onClick={() => { setPaused((p) => !p); setQueued(0); }}
          className={cx("inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-caption-1-semibold text-text-secondary hover:bg-background-secondary-default", FOCUS)}
        >
          {paused ? <RiPlayFill className="size-3.5" aria-hidden /> : <RiPauseFill className="size-3.5" aria-hidden />}
          {paused ? "Resume" : "Pause updates"}
        </button>
      </div>
      <h3 className="mt-3 text-title-3-semibold text-text-primary">Floods: rescue teams reach the last cut-off village</h3>
      <div className="relative mt-3 min-h-72">
        {queued > 0 ? (
          <button
            type="button"
            onClick={() => { setPaused(false); setQueued(0); }}
            className={cx("fx-pop absolute start-1/2 top-0 z-10 inline-flex -translate-x-1/2 cursor-pointer items-center gap-1 rounded-full bg-accent-500 px-3 py-1 text-caption-1-semibold text-text-white shadow-lg rtl:translate-x-1/2", FOCUS)}
          >
            <RiArrowUpLine className="size-3.5" aria-hidden />
            {queued} new {queued === 1 ? "update" : "updates"}
          </button>
        ) : null}
        <ol className="relative border-s border-separator-border ps-4" aria-live="polite">
          {entries.map((entry, i) => (
            <li key={entry.id} className={cx("relative pb-4", i === 0 && fresh && "nw-drop")}>
              <span className={cx("absolute -start-[1.3rem] top-1.5 size-2.5 rounded-full ring-4 ring-background-primary-default", i === 0 ? "bg-text-error-primary" : "bg-background-quaternary-default")} aria-hidden />
              <p className="text-caption-1-semibold text-text-error-primary tabular-nums">{entry.time}</p>
              <p className="mt-0.5 text-body-regular text-text-primary">{entry.text}</p>
              <p className="mt-0.5 text-caption-1-medium text-text-tertiary">{entry.by}</p>
            </li>
          ))}
        </ol>
      </div>
    </FxCard>
  );
}

/* 12 · Rocket launch, 9:16. Hold-to-launch: the frame rumbles for three
   seconds (anticipation), then the camera tilts up after the rocket on an
   accelerating curve (slow in). */
export function RocketLaunch() {
  const [t, setT] = useState(10);
  const [counting, setCounting] = useState(false);
  const launched = t === 0;
  useEffect(() => {
    if (!counting || launched) return;
    const id = setTimeout(() => setT((s) => s - 1), 600);
    return () => clearTimeout(id);
  }, [counting, t, launched]);
  const rumble = counting && t <= 3 && t > 0;
  return (
    <FxCard label="Rocket launch" className="relative aspect-[9/16] min-h-[30rem]">
      <div className={cx("absolute inset-0", rumble && "nw-rumble")}>
        <div className="nw-liftoff absolute inset-x-0 -top-[26%] bottom-0" data-launched={launched}>
          <Shot slug="rocket-launch" />
        </div>
        <div className="nw-glow absolute inset-0" data-on={launched || rumble} />
      </div>
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <LiveTag label={launched ? "Lift-off" : "Live"} />
          <Chip color="gray" variant="caption">Pad 39A</Chip>
        </div>
        <div>
          <Kicker tone="text-text-white/80">Space</Kicker>
          <h3 className="mt-1 text-title-2-semibold text-text-white">Crew-11 heads for the station</h3>
          <p className="mt-3 text-display-2-semibold text-text-white tabular-nums" role="timer" aria-live="off">
            {launched ? "Lift-off" : `T–${clock(t)}`}
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-text-white">
            {[["Wind", "9 kt", RiWindyLine], ["Weather", "Go", RiThunderstormsLine], ["Crew", "4", RiRocket2Fill]].map(([k, v, Icon]) => {
              const I = Icon as typeof RiWindyLine;
              return (
                <div key={k as string} className="fx-glass rounded-xl p-2">
                  <I className="size-4 opacity-80" aria-hidden />
                  <p className="mt-1 text-caption-2-medium opacity-70">{k as string}</p>
                  <p className="text-body-semibold">{v as string}</p>
                </div>
              );
            })}
          </div>
          <Button
            variant="secondary"
            className="mt-4 w-full"
            leadingIcon={launched ? undefined : RiRocket2Fill}
            onClick={() => (launched ? (setT(10), setCounting(false)) : setCounting((c) => !c))}
          >
            {launched ? "Watch again" : counting ? "Hold count" : "Start the countdown"}
          </Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 13 · Election hemicycle. 300 seats pop in along the arc, left to right;
   the majority line is drawn last, so the answer lands after the build-up. */
const PARTIES = [
  { name: "Social Democrats", seats: 112, tone: "fill-chart-3" },
  { name: "Greens", seats: 41, tone: "fill-chart-2" },
  { name: "Liberals", seats: 38, tone: "fill-chart-8" },
  { name: "Conservatives", seats: 96, tone: "fill-chart-4" },
  { name: "Others", seats: 13, tone: "fill-chart-neutral" },
];

function hemicycle(total: number, rows = 8) {
  const radii = Array.from({ length: rows }, (_, r) => 50 + r * 12);
  const sum = radii.reduce((a, b) => a + b, 0);
  const perRow = radii.map((r) => Math.round((r / sum) * total));
  perRow[rows - 1] += total - perRow.reduce((a, b) => a + b, 0);
  const seats: { x: number; y: number; a: number }[] = [];
  radii.forEach((r, ri) => {
    for (let i = 0; i < perRow[ri]; i++) {
      const a = Math.PI - (i / (perRow[ri] - 1)) * Math.PI;
      seats.push({ x: +(150 + r * Math.cos(a)).toFixed(2), y: +(150 - r * Math.sin(a)).toFixed(2), a });
    }
  });
  return seats.sort((p, q) => q.a - p.a);
}
const SEATS = hemicycle(300);

export function ElectionSeats() {
  const tones = PARTIES.flatMap((p) => Array(p.seats).fill(p.tone) as string[]);
  return (
    <FxCard label="Election results" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Kicker tone="text-status-blue-text">Election 2026</Kicker>
        <Chip color="lime" variant="caption">98% counted</Chip>
      </div>
      <h3 className="mt-1 text-title-3-semibold text-text-primary">Centre-left bloc reaches a majority</h3>
      <svg viewBox="0 -18 300 178" className="mt-3 w-full" role="img" aria-label="Seat chart: Social Democrats 112, Greens 41, Liberals 38, Conservatives 96, Others 13. 151 needed for a majority.">
        {SEATS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r="4.2" className={cx("nw-seat", tones[i])} style={vars({ "--i": i })} />
        ))}
        <line x1="150" y1="6" x2="150" y2="156" strokeWidth="1.5" strokeDasharray="3 3" className="fx-fade-late stroke-text-primary" style={{ animationDelay: "2100ms" }} />
        <text x="150" y="-6" textAnchor="middle" className="fx-fade-late fill-text-secondary text-[9px] font-semibold" style={{ animationDelay: "2100ms" }}>151 to govern</text>
      </svg>
      <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
        {PARTIES.map((p) => (
          <li key={p.name} className="flex items-center gap-2 text-caption-1-medium text-text-secondary">
            <svg className="size-2.5 shrink-0" viewBox="0 0 10 10" aria-hidden><circle cx="5" cy="5" r="5" className={p.tone} /></svg>
            <span className="truncate">{p.name}</span>
            <span className="ms-auto text-text-primary tabular-nums">{p.seats}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 14 · Match centre, 16:9. Tap "Simulate goal": the score lands like a ball
   (squash & stretch) and GOAL slams in (exaggeration). */
export function MatchCentre() {
  const [home, setHome] = useState(1);
  const [goal, setGoal] = useState(0);
  const [minute, setMinute] = useState(67);
  return (
    <FxCard label="Match centre" className="relative aspect-[16/9] min-h-80">
      <Shot slug="stadium" />
      <div className="nw-scrim-full absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <LiveTag label={`${minute}′`} />
          <Chip color="gray" variant="caption">Champions Cup · Semi-final</Chip>
        </div>
        <div className="relative flex items-center justify-center gap-6 text-text-white sm:gap-10">
          <div className="text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-chart-3 text-body-bold">NRD</span>
            <p className="mt-2 text-caption-1-medium opacity-80">Nordvik</p>
          </div>
          <p className="text-display-1-bold tabular-nums">
            <span key={home} className={cx(goal > 0 && "nw-squash")}>{home}</span>
            <span className="mx-3 opacity-50">–</span>
            <span>1</span>
          </p>
          <div className="text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-chart-4 text-body-bold">ATL</span>
            <p className="mt-2 text-caption-1-medium opacity-80">Atlético Sul</p>
          </div>
          {goal > 0 ? (
            <span key={goal} className="nw-slam pointer-events-none absolute -top-6 start-1/2 -ms-16 w-32 rounded-lg bg-chart-8 py-1 text-center text-title-2-bold text-text-primary" aria-hidden>
              GOAL!
            </span>
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-caption-1-medium text-text-white/80">
            {goal > 0 ? `${minute}′ Okafor — header from the corner` : "54′ Reyes equalises from the spot"}
          </p>
          <Button
            size="small"
            variant="secondary"
            leadingIcon={RiFootballLine}
            onClick={() => { setHome((h) => h + 1); setGoal((g) => g + 1); setMinute((m) => Math.min(90, m + 4)); }}
          >
            Simulate goal
          </Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 15 · Storm warning, 3:2. Lightning is a double flash, then a long dark
   gap — exaggeration through timing, not brightness. */
export function StormWarning() {
  return (
    <FxCard label="Severe weather warning" className="relative aspect-[3/2] min-h-72">
      <Shot slug="storm" />
      <div className="nw-bolt absolute inset-0" aria-hidden />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-chart-8 px-2 py-1 text-caption-1-bold uppercase tracking-wider text-text-primary">
          <RiFlashlightFill className="size-3.5" aria-hidden />
          Amber warning
        </span>
        <div>
          <h3 className="text-title-2-semibold text-text-white">Thunderstorms and hail across the plains until 23:00</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Gusts 90 km/h", "Hail 3 cm", "40 mm rain"].map((s) => (
              <span key={s} className="fx-glass rounded-full px-2.5 py-1 text-caption-1-semibold text-text-white">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 16 · Wildfire tracker, 16:9 split. Containment ring sweeps on reveal; the
   progress bars overshoot and settle (follow-through). */
export function WildfireTracker() {
  return (
    <FxCard label="Wildfire tracker" className="grid sm:grid-cols-[1.15fr_1fr]">
      {(play) => (
        <>
          <div className="relative aspect-[16/10] sm:aspect-auto"><Shot slug="wildfire-plane" /></div>
          <div className="flex flex-col p-5">
            <div className="flex items-center justify-between">
              <Kicker tone="text-status-orange-text">Wildfire · Day 4</Kicker>
              <LiveTag />
            </div>
            <h3 className="mt-1 text-title-3-semibold text-text-primary">Crews gain ground on the Ridge fire</h3>
            <div className="mt-4 flex items-center gap-4">
              <div className="relative grid size-24 shrink-0 place-items-center">
                <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
                  <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" className="stroke-chart-track" />
                  <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" strokeLinecap="round" pathLength={100} className="fx-draw stroke-chart-2" style={vars({ "--len": 100, "--to": 100 - 62 })} />
                </svg>
                <div className="text-center">
                  <p className="text-title-2-semibold text-text-primary"><CountUp to={62} play={play} />%</p>
                  <p className="text-caption-2-medium text-text-tertiary">contained</p>
                </div>
              </div>
              <dl className="grid flex-1 gap-2.5">
                {[["Area burned", "11,400 ha", 0.72], ["Evacuated", "3,100", 0.44], ["Crews", "860", 0.9]].map(([k, v, w], i) => (
                  <div key={k as string}>
                    <div className="flex justify-between text-caption-1-medium"><dt className="text-text-tertiary">{k as string}</dt><dd className="text-text-primary tabular-nums">{v as string}</dd></div>
                    <div className="mt-1 h-1.5 rounded-full bg-chart-track"><div className="fx-bar h-full rounded-full bg-chart-5" style={{ ...vars({ "--i": i }), width: `${(w as number) * 100}%` }} /></div>
                  </div>
                ))}
              </dl>
            </div>
            <Meta items={["Updated 6 min ago", "Source: State fire service"]} className="mt-auto pt-4" />
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 17 · Aurora alert, 9:16. Push-notification opt-in on a full-bleed photo;
   the bell swings after the tap (follow-through). */
export function AuroraAlert() {
  const [on, setOn] = useState(false);
  return (
    <FxCard label="Aurora alert" className="relative aspect-[9/16] min-h-[30rem]">
      <Shot slug="aurora" push />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-end gap-3 p-5">
        <Kicker tone="text-chart-2">Science · Tonight</Kicker>
        <Words text="The northern lights could reach as far south as Paris" className="text-title-1-semibold text-text-white" />
        <div className="fx-glass rounded-2xl p-3 text-text-white">
          <div className="flex items-center justify-between text-caption-1-medium"><span className="opacity-75">Kp index</span><span className="text-body-bold">7 · strong</span></div>
          <div className="mt-2 flex gap-1" aria-hidden>
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className={cx("fx-bar-y h-5 flex-1 rounded-sm", i < 7 ? "bg-chart-2" : "bg-text-white/20")} style={vars({ "--i": i })} />
            ))}
          </div>
          <p className="mt-2 text-caption-1-medium opacity-75">Best window 22:00–01:00 · clear skies north</p>
        </div>
        <button
          type="button"
          aria-pressed={on}
          onClick={() => setOn((v) => !v)}
          className={cx("flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl text-body-semibold transition-colors duration-200", on ? "bg-chart-2 text-text-primary" : "bg-accent-500 text-text-white", FOCUS)}
        >
          <RiNotification3Line className="nw-bell size-5" aria-hidden />
          {on ? "We'll ping you at Kp 6+" : "Alert me when it's visible"}
        </button>
      </div>
    </FxCard>
  );
}

/* 18 · Transit status in the rain. Rain falls behind the list (secondary
   action); the list itself stays perfectly still. */
const LINES = [
  ["1", "bg-chart-3", "Good service", "lime"],
  ["4", "bg-chart-4", "Minor delays · 8 min", "yellow"],
  ["7", "bg-chart-2", "Part suspended", "rose"],
  ["A", "bg-chart-5", "Good service", "lime"],
] as const;

export function TransitRain() {
  const drops = Array.from({ length: 26 }, (_, i) => ({ x: `${(i * 37) % 100}%`, d: `${700 + ((i * 53) % 500)}ms`, delay: `${-((i * 131) % 1000)}ms` }));
  return (
    <FxCard label="Commute status" className="relative flex flex-col">
      <Media slug="rain-crowd" ratio="16 / 7">
        <div className="nw-rain absolute inset-0 overflow-hidden" aria-hidden>
          {drops.map((d, i) => <i key={i} style={vars({ "--x": d.x, "--d": d.d, "--delay": d.delay })} />)}
        </div>
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3 text-text-white">
          <Kicker tone="text-text-white/80">City · Commute</Kicker>
          <h3 className="text-title-3-semibold">Heavy rain slows the evening rush</h3>
        </div>
      </Media>
      <ul className="fx-stagger divide-y divide-separator-border px-5 py-2">
        {LINES.map(([line, bg, status, tone], i) => (
          <li key={line} style={vars({ "--i": i })} className="flex items-center gap-3 py-2.5">
            <span className={cx("grid size-7 place-items-center rounded-full text-caption-1-bold text-text-primary", bg)}>{line}</span>
            <span className="text-body-medium text-text-primary">Line {line}</span>
            <Chip color={tone} variant="caption" className="ms-auto">{status}</Chip>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 19 · Live markets. The ticker strip runs constantly; prices tick and the
   changed cell flashes once, so motion means "this moved". */
const TICKS = [
  ["S&P 500", 6248.2, 0.84],
  ["NASDAQ", 20410.5, 1.42],
  ["FTSE 100", 8611.0, -0.21],
  ["Nikkei", 41208.3, 0.36],
  ["Brent", 71.84, -1.12],
  ["Gold", 3412.6, 0.48],
  ["EUR/USD", 1.1642, 0.12],
  ["BTC", 104820, 2.31],
] as const;

const MOVERS = [
  ["Helix Semi", "Chips · NASDAQ", 8.4, [10, 11, 10, 12, 13, 15, 17]],
  ["Norda Air", "Airlines · FTSE", -5.2, [16, 15, 15, 13, 12, 11, 10]],
  ["Volta Grid", "Energy · DAX", 3.1, [10, 10, 11, 11, 12, 12, 13]],
] as const;

export function MarketsStrip() {
  const [moves, setMoves] = useState<number[]>(TICKS.map((t) => t[2]));
  const [flash, setFlash] = useState(-1);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      const i = Math.floor(Math.random() * TICKS.length);
      setMoves((m) => m.map((v, j) => (j === i ? +(v + (Math.random() - 0.48) * 0.3).toFixed(2) : v)));
      setFlash(i);
    }, 1800);
    return () => clearInterval(id);
  }, [reduced]);
  return (
    <FxCard label="Markets" className="flex flex-col" lift={false}>
      <div className="flex items-center justify-between px-5 pt-4">
        <Kicker>Markets · Close</Kicker>
        <span className="flex items-center gap-1.5 text-caption-1-medium text-text-tertiary"><span className="nw-dot text-chart-2" aria-hidden />Delayed 15 min</span>
      </div>
      <div className="overflow-hidden py-3" style={{ maskImage: "linear-gradient(to right, transparent, #000 5%, #000 95%, transparent)" }}>
        <ul className="fx-marquee flex w-max gap-3 px-3" style={{ animationDuration: "40s" }}>
          {[...TICKS, ...TICKS].map(([name, price], k) => {
            const i = k % TICKS.length;
            const up = moves[i] >= 0;
            return (
              <li key={k} aria-hidden={k >= TICKS.length || undefined} className={cx("flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-700", flash === i ? (up ? "bg-status-lime-background" : "bg-status-rose-background") : "bg-background-secondary-default")}>
                <span className="text-caption-1-semibold text-text-secondary">{name}</span>
                <span className="text-body-semibold text-text-primary tabular-nums">{price.toLocaleString("en-US")}</span>
                <span className={cx("text-caption-1-semibold tabular-nums", up ? "text-status-lime-text" : "text-status-rose-text")}>{up ? "▲" : "▼"} {Math.abs(moves[i]).toFixed(2)}%</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="border-t border-separator-border px-5 pb-4 pt-3">
        <p className="text-caption-1-semibold text-text-tertiary">Biggest movers</p>
        <ul className="fx-stagger mt-1 divide-y divide-separator-border">
          {MOVERS.map(([name, desk, move, data], i) => (
            <li key={name} style={vars({ "--i": i })} className="flex items-center gap-3 py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body-semibold text-text-primary">{name}</span>
                <span className="block text-caption-1-medium text-text-tertiary">{desk}</span>
              </span>
              <Spark data={[...data]} className="h-8 w-20" stroke={move > 0 ? "stroke-chart-2" : "stroke-chart-3"} width={80} height={32} />
              <span className={cx("w-16 text-end text-body-semibold tabular-nums", move > 0 ? "text-status-lime-text" : "text-status-rose-text")}>{move > 0 ? "+" : "−"}{Math.abs(move).toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 20 · Reporter on the ground. A dispatch card with a voice note; the
   waveform only moves while it plays (secondary action).

   It used to be `aspect-square`, which capped the card at 318px while the
   quote, the player and the byline row need 399px; `overflow: hidden` ate the
   byline. Height now follows the content, with `min-h-80` keeping the floor. */
export function FieldDispatch() {
  const [playing, setPlaying] = useState(false);
  return (
    <FxCard label="Dispatch from the field" className="flex min-h-[26rem] flex-col">
      <Media slug="reporter" ratio="16 / 10" className="shrink-0">
        <div className="absolute start-4 top-4"><LiveTag label="On the ground" /></div>
      </Media>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-body-medium text-text-primary text-pretty">“The water is down a metre since this morning. People are already back, sweeping mud out of their doors.”</p>
        <div className="mt-auto flex items-center gap-3 pt-4">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause voice note" : "Play voice note"}
            className={cx("grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-accent-500 text-text-white transition-transform active:scale-90", FOCUS)}
          >
            {playing ? <RiPauseFill className="size-5" aria-hidden /> : <RiPlayFill className="size-5" aria-hidden />}
          </button>
          <div className="fx-wave nw-wave flex h-8 flex-1 items-center gap-[3px] text-accent-500" data-paused={!playing} aria-hidden>
            {Array.from({ length: 28 }, (_, i) => (
              <span key={i} style={{ ...vars({ "--i": i }), height: `${30 + ((i * 47) % 70)}%` }} />
            ))}
          </div>
          <span className="text-caption-1-medium text-text-tertiary tabular-nums">0:48</span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Img src={AVATARS.ann} alt="" className="size-5 rounded-full object-cover" />
          <Meta items={["Ann Press", "Vale do Rio", "12 min ago"]} />
        </div>
      </div>
    </FxCard>
  );
}

