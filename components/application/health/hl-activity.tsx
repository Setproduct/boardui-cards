"use client";

import { useEffect, useState } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBluetoothLine } from "@/components/foundations/icons/remix/RiBluetoothLine";
import { RiFireFill } from "@/components/foundations/icons/remix/RiFireFill";
import { RiFootprintLine } from "@/components/foundations/icons/remix/RiFootprintLine";
import { RiMapPinLine } from "@/components/foundations/icons/remix/RiMapPinLine";
import { RiPulseLine } from "@/components/foundations/icons/remix/RiPulseLine";
import { RiRunLine } from "@/components/foundations/icons/remix/RiRunLine";
import { RiTrophyLine } from "@/components/foundations/icons/remix/RiTrophyLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Delta,
  Eyebrow,
  FOCUS,
  FxCard,
  Media,
  Seg,
  Shot,
  Spark,
  Stat,
  TripleRing,
  vars,
} from "@/components/application/health/hl-kit";

/* Activity rings. Three goals, drawn one after another (overlapping action). */
export function ActivityRings() {
  return (
    <FxCard label="Activity rings" className="flex flex-col p-5">
      {(play) => (
        <>
          <Eyebrow>Today · Tuesday</Eyebrow>
          <div className="mt-4 flex items-center gap-5">
            <TripleRing values={[0.82, 1, 0.58]} size={128}>
              <RiFireFill className="size-5 text-chart-3" aria-hidden />
            </TripleRing>
            <dl className="flex flex-col gap-2.5">
              {[
                { k: "Move", v: 512, goal: 620, u: "kcal", tone: "bg-chart-3" },
                { k: "Exercise", v: 34, goal: 30, u: "min", tone: "bg-chart-2" },
                { k: "Stand", v: 7, goal: 12, u: "hrs", tone: "bg-chart-4" },
              ].map((r) => (
                <div key={r.k}>
                  <dt className="flex items-center gap-1.5 text-caption-1-medium text-text-tertiary"><i className={cx("size-2 rounded-full", r.tone)} />{r.k}</dt>
                  <dd className="text-headline-semibold text-text-primary tabular-nums">
                    <CountUp to={r.v} play={play} />
                    <span className="text-caption-1-medium text-text-tertiary">/{r.goal} {r.u}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* Steps today. Big number, hourly bars overshoot and settle (follow-through). */
const HOURS = [0, 0, 0, 0, 0, 0, 120, 840, 1300, 420, 380, 260, 940, 510, 300, 280, 420, 1650, 1980, 640, 300, 120, 0, 0];
export function StepsToday() {
  const total = HOURS.reduce((s, v) => s + v, 0);
  const max = Math.max(...HOURS);
  return (
    <FxCard label="Steps today" className="flex flex-col p-5">
      {(play) => (
        <>
          <div className="flex items-start justify-between">
            <div>
              <Eyebrow>Steps</Eyebrow>
              <p className="mt-1 text-display-3-semibold text-text-primary"><CountUp to={total} play={play} duration={1400} /></p>
              <p className="text-body-2-medium text-text-secondary"><Delta value={12.4} /> vs your average</p>
            </div>
            <span className="grid size-10 place-items-center rounded-xl bg-status-lime-background text-status-lime-text"><RiFootprintLine className="size-5" aria-hidden /></span>
          </div>
          <div className="mt-5 flex h-24 items-end gap-[3px]" aria-hidden>
            {HOURS.map((v, i) => (
              <div key={i} className={cx("fx-bar-y flex-1 rounded-t-sm", v === max ? "bg-chart-2-active" : v ? "bg-chart-2" : "bg-chart-track")} style={{ height: `${Math.max(4, (v / max) * 100)}%`, ...vars({ "--i": i }) }} />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-caption-2-medium text-text-tertiary"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
        </>
      )}
    </FxCard>
  );
}

/* Route map. The route draws in, then a runner follows it (follow-through). */
const ROUTE = "M20,140 C60,150 70,90 110,96 C150,102 140,40 190,36 C240,32 250,92 280,70";
export function RouteMap() {
  return (
    <FxCard label="Saturday long run route" className="flex flex-col">
      <div className="fx-dotgrid relative grid h-48 place-items-center overflow-hidden bg-background-secondary-default">
        <div className="relative h-[170px] w-[300px]">
          <svg viewBox="0 0 300 170" className="absolute inset-0 size-full" aria-hidden>
            <path d="M0,120 C80,100 120,160 300,130" fill="none" strokeWidth="18" className="stroke-status-cyan-background" strokeLinecap="round" />
            <path d={ROUTE} fill="none" strokeWidth="4" strokeLinecap="round" pathLength={1} className="fx-draw stroke-chart-6" style={vars({ "--len": 1, "--to": 0 })} />
            <circle cx="20" cy="140" r="6" className="fill-chart-2" />
            <circle cx="280" cy="70" r="6" className="fill-chart-3" />
          </svg>
          <span className="hl-route-dot absolute start-0 top-0 -ms-2 -mt-2 size-4 rounded-full bg-background-primary-default ring-4 ring-chart-6" style={{ offsetPath: `path("${ROUTE}")` }} aria-hidden />
        </div>
        <span className="absolute start-4 top-4"><Chip color="gray" variant="caption">Riverside loop</Chip></span>
      </div>
      <div className="grid grid-cols-3 gap-3 p-5">
        <Stat label="Distance" value="14.2" unit="km" />
        <Stat label="Elevation" value="168" unit="m" />
        <Stat label="Est. time" value="1:18" />
      </div>
    </FxCard>
  );
}

/* Cycling ride · 3:2. Photo on top, an elevation profile that fills in. */
const ELEV = [20, 22, 30, 44, 52, 48, 60, 78, 92, 88, 70, 62, 54, 66, 72, 58, 40, 30, 26, 22];
export function CyclingRide() {
  return (
    <FxCard label="Coastal ride" className="flex flex-col">
      <Media slug="cyclist" ratio="3/2">
        <div className="hl-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3 flex items-end justify-between gap-3">
          <div>
            <Eyebrow>Ride · Sunday</Eyebrow>
            <p className="text-title-2-semibold text-text-primary">Cliff road, 62 km</p>
          </div>
          <Chip color="lime" variant="caption">KOM attempt</Chip>
        </div>
      </Media>
      <div className="px-5 pt-3">
        <Spark data={ELEV} className="h-16 w-full" fill="var(--color-chart-7)" stroke="stroke-chart-7" id="ride-elev" />
      </div>
      <div className="grid grid-cols-4 gap-3 p-5 pt-3">
        <Stat label="Avg" value="28.4" unit="km/h" />
        <Stat label="Climb" value="840" unit="m" />
        <Stat label="Power" value="212" unit="W" />
        <Stat label="Time" value="2:11" />
      </div>
    </FxCard>
  );
}

/* Stair climb · 9:16. Tap to climb; the figure hops and lands (squash & stretch). */
export function StairClimb() {
  const goal = 10;
  const [floors, setFloors] = useState(6);
  const [moving, setMoving] = useState(false);
  const climb = () => {
    setMoving(true);
    setFloors((f) => (f >= goal ? 0 : f + 1));
    setTimeout(() => setMoving(false), 520);
  };
  return (
    <FxCard label="Floors climbed" className="relative aspect-[9/16] max-h-[38rem]">
      <Shot slug="stairs" />
      <div className="hl-veil-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="mb-4 flex h-28 items-end gap-1" aria-hidden>
          {Array.from({ length: goal }, (_, i) => (
            <div key={i} className="relative flex-1">
              <div className={cx("rounded-t-sm transition-colors duration-300", i < floors ? "bg-chart-8" : "bg-background-primary-default/70")} style={{ height: `${(i + 1) * 10}px` }} />
              {i === Math.max(0, floors - 1) ? (
                <span className="hl-climber absolute start-1/2 -ms-1.5" data-moving={moving} style={{ bottom: `${(i + 1) * 10 + 2}px` }}>
                  <span className="size-3 rounded-full bg-text-primary" />
                </span>
              ) : null}
            </div>
          ))}
        </div>
        <Eyebrow>Floors climbed</Eyebrow>
        <p className="text-display-3-semibold text-text-primary tabular-nums">{floors}<span className="text-title-2-medium text-text-tertiary"> / {goal}</span></p>
        <Button variant="primary" className="mt-3 w-full" onClick={climb}>{floors >= goal ? "Start again" : "Log a floor"}</Button>
      </div>
    </FxCard>
  );
}

/* VO₂ max gauge. The needle sweeps on a spring and overshoots a hair. */
export function Vo2Gauge() {
  const [age, setAge] = useState<"30" | "40" | "50">("30");
  const value = 48;
  const ranges = { "30": [32, 56], "40": [29, 52], "50": [26, 48] } as const;
  const [lo, hi] = ranges[age];
  const pct = Math.min(1, Math.max(0, (value - lo) / (hi - lo)));
  const [shown, setShown] = useState(0);
  useEffect(() => { const t = setTimeout(() => setShown(pct), 300); return () => clearTimeout(t); }, [pct]);
  const label = pct > 0.75 ? "Excellent" : pct > 0.5 ? "Good" : pct > 0.25 ? "Fair" : "Low";
  return (
    <FxCard label="VO2 max" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-2">
        <Eyebrow>Cardio fitness · VO₂ max</Eyebrow>
        <Seg label="Compare with age" value={age} onChange={setAge} options={[["30", "30s"], ["40", "40s"], ["50", "50s"]]} />
      </div>
      <div className="relative mx-auto mt-4 h-[100px] w-[200px]">
        <svg viewBox="0 0 200 100" className="absolute inset-0" aria-hidden>
          {Array.from({ length: 25 }, (_, i) => {
            const a = Math.PI - (i / 24) * Math.PI;
            const tone = i < 6 ? "stroke-chart-3" : i < 12 ? "stroke-chart-8" : i < 18 ? "stroke-chart-2" : "stroke-chart-1";
            return <line key={i} x1={(100 + Math.cos(a) * 78).toFixed(2)} y1={(98 - Math.sin(a) * 78).toFixed(2)} x2={(100 + Math.cos(a) * 94).toFixed(2)} y2={(98 - Math.sin(a) * 94).toFixed(2)} strokeWidth="5" strokeLinecap="round" className={cx("hl-tick-mark", tone)} style={vars({ "--i": i })} />;
          })}
        </svg>
        <span className="hl-needle absolute bottom-0.5 start-1/2 -ms-[2px] h-[72px] w-1 rounded-full bg-text-primary" style={{ transform: `rotate(${shown * 180 - 90}deg)` }} aria-hidden />
        <span className="absolute -bottom-1 start-1/2 -ms-2 size-4 rounded-full bg-text-primary ring-4 ring-background-primary-default" aria-hidden />
      </div>
      <div className="mt-4 text-center">
        <p className="text-display-4-semibold text-text-primary tabular-nums">{value}<span className="text-body-medium text-text-tertiary"> ml/kg/min</span></p>
        <p className="text-body-2-medium text-text-secondary">{label} for your {age}s</p>
      </div>
    </FxCard>
  );
}

/* Weight trend. Range redraws the line; the goal is a dashed horizon. */
const WEIGHT = {
  "1M": [78.4, 78.1, 78.3, 77.8, 77.6, 77.9, 77.2, 77.0],
  "6M": [83.2, 82.4, 81.9, 81.0, 80.2, 79.6, 79.1, 78.6, 78.2, 77.9, 77.4, 77.0],
} as const;
export function WeightTrend() {
  const [range, setRange] = useState<keyof typeof WEIGHT>("6M");
  const data = [...WEIGHT[range]];
  const change = data[data.length - 1] - data[0];
  return (
    <FxCard label="Weight trend" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Weight</Eyebrow>
          <p className="mt-1 text-title-1-semibold text-text-primary tabular-nums">77.0 kg</p>
          <p className="text-body-2-medium text-status-lime-text tabular-nums">{change.toFixed(1)} kg · {range}</p>
        </div>
        <Seg label="Range" value={range} onChange={setRange} options={[["1M", "1M"], ["6M", "6M"]]} />
      </div>
      <div key={range} data-play="" className="mt-4">
        <Spark data={data} className="h-28 w-full" fill="var(--color-chart-5)" stroke="stroke-chart-5" id={`wt-${range}`} />
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-background-secondary-default px-3 py-2">
        <span className="text-caption-1-medium text-text-secondary">Goal 75 kg</span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-chart-track">
          <span className="fx-bar block h-full rounded-full bg-chart-5" style={{ width: "76%" }} />
        </span>
        <span className="text-caption-1-semibold text-text-primary tabular-nums">2.0 kg to go</span>
      </div>
    </FxCard>
  );
}

/* Body composition. Segments fill left to right with a spring. */
const COMP = [
  { k: "Muscle", v: 41, tone: "bg-chart-6" },
  { k: "Fat", v: 18, tone: "bg-chart-8" },
  { k: "Water", v: 33, tone: "bg-chart-4" },
  { k: "Bone", v: 8, tone: "bg-chart-5" },
];
export function BodyComposition() {
  return (
    <FxCard label="Body composition" className="flex flex-col p-5">
      <div className="flex items-start justify-between">
        <div>
          <Eyebrow>Body composition</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-primary">Smart scale · this morning</p>
        </div>
        <span className="inline-flex items-center gap-1 text-caption-1-medium text-text-tertiary"><RiBluetoothLine className="size-3.5" aria-hidden />Synced</span>
      </div>
      <div className="mt-5 flex h-4 gap-1 overflow-hidden rounded-full">
        {COMP.map((c, i) => (
          <div key={c.k} className={cx("fx-bar h-full first:rounded-s-full last:rounded-e-full", c.tone)} style={{ width: `${c.v}%`, ...vars({ "--i": i }) }} />
        ))}
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3">
        {COMP.map((c) => (
          <div key={c.k} className="flex items-center gap-2 rounded-xl bg-background-secondary-default p-3">
            <i className={cx("size-2.5 rounded-full", c.tone)} />
            <dt className="flex-1 text-body-2-medium text-text-secondary">{c.k}</dt>
            <dd className="text-body-semibold text-text-primary tabular-nums">{c.v}%</dd>
          </div>
        ))}
      </dl>
    </FxCard>
  );
}

/* Watch product · 1:1. A pure ad: photo, one promise, one price, one button. */
export function WatchProduct() {
  return (
    <FxCard label="Pulse watch" className="relative aspect-square">
      <Shot slug="smartwatch" />
      <div className="hl-veil-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <div>
          <Eyebrow>New · Pulse 3</Eyebrow>
          <p className="text-title-2-semibold text-text-primary">Knows when to push, and when to rest.</p>
          <p className="mt-1 text-body-2-medium text-text-secondary">From $249 · 14-day battery</p>
        </div>
        <Button variant="primary" size="small" trailingIcon={RiArrowRightLine} className="fx-cta shrink-0">Buy</Button>
      </div>
    </FxCard>
  );
}

/* Sneaker mileage · 4:5. The shoe's life as a bar; retire at 800 km. */
export function SneakerMileage() {
  const km = 612;
  const life = 800;
  return (
    <FxCard label="Shoe mileage" className="flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Shot slug="sneakers" className="hl-bob" />
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between">
          <p className="text-headline-semibold text-text-primary">Cloud Tempo · pair 2</p>
          <p className="text-body-2-medium text-text-tertiary tabular-nums">{km}/{life} km</p>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-chart-track">
          <div className="fx-bar h-full rounded-full bg-gradient-to-r from-chart-2 via-chart-8 to-chart-3" style={{ width: `${(km / life) * 100}%` }} />
        </div>
        <p className="mt-2 text-body-2-regular text-text-secondary">About 6 weeks left at your pace. We&apos;ll nudge you at 750 km.</p>
      </div>
    </FxCard>
  );
}

/* Year heatmap. Cells pop in on a diagonal sweep (overlapping action). */
const HEAT = Array.from({ length: 7 * 26 }, (_, i) => {
  const s = Math.sin(i * 12.9898) * 43758.5453;
  const r = s - Math.floor(s);
  return r < 0.28 ? 0 : r < 0.55 ? 1 : r < 0.8 ? 2 : r < 0.94 ? 3 : 4;
});
const HEAT_TONE = ["bg-chart-track", "bg-chart-7/30", "bg-chart-7/55", "bg-chart-7/80", "bg-chart-7"];
export function YearHeatmap() {
  const active = HEAT.filter(Boolean).length;
  return (
    <FxCard label="Workouts heatmap" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <Eyebrow>Last 6 months</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-primary">{active} active days</p>
        </div>
        <Chip color="lime" variant="caption">Top 8% of runners</Chip>
      </div>
      <div className="mt-4 grid grid-flow-col grid-rows-7 gap-[3px]" aria-hidden>
        {HEAT.map((v, i) => {
          const col = Math.floor(i / 7);
          const row = i % 7;
          return <span key={i} className={cx("hl-cell aspect-square rounded-[3px]", HEAT_TONE[v])} style={vars({ "--i": col + row })} />;
        })}
      </div>
      <div className="mt-3 flex items-center justify-end gap-1 text-caption-2-medium text-text-tertiary">
        Less {HEAT_TONE.map((t) => <span key={t} className={cx("size-2.5 rounded-[3px]", t)} />)} More
      </div>
    </FxCard>
  );
}

/* Streak flame. Secondary action: the flame never quite holds still. */
export function StreakFlame() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const done = 5;
  return (
    <FxCard label="Workout streak" className="flex flex-col items-center p-5 text-center">
      <div className="relative mt-2 h-20 w-16" aria-hidden>
        <svg viewBox="0 0 64 80" className="hl-flame absolute inset-0 size-full"><path d="M32 2C40 20 58 30 58 52a26 26 0 0 1-52 0C6 38 16 30 20 18c4 10 10 12 12 4 2-6 0-14 0-20z" className="fill-chart-8" /></svg>
        <svg viewBox="0 0 64 80" className="hl-flame-inner absolute inset-0 size-full"><path d="M32 36c5 8 14 12 14 24a14 14 0 0 1-28 0c0-8 6-12 8-18 2 4 6 2 6-6z" className="fill-chart-3" /></svg>
      </div>
      <p className="mt-2 text-display-3-semibold text-text-primary tabular-nums">23 days</p>
      <p className="text-body-2-medium text-text-secondary">Longest streak this year</p>
      <div className="mt-4 flex gap-1.5">
        {days.map((d, i) => (
          <span key={i} className={cx("grid size-8 place-items-center rounded-full text-caption-1-semibold", i < done ? "bg-chart-8 text-text-primary" : i === done ? "border-2 border-dashed border-chart-8 text-text-secondary" : "bg-background-secondary-default text-text-tertiary")}>{d}</span>
        ))}
      </div>
    </FxCard>
  );
}

/* Trail hike · 4:5. Altitude climbs as a count-up while the bar fills. */
export function TrailHike() {
  return (
    <FxCard label="Ridge trail" className="relative aspect-[4/5]">
      {(play) => (
        <>
          <Shot slug="trail-hike" />
          <div className="hl-veil-b absolute inset-0" />
          <div className="absolute start-5 top-5"><Chip color="gray" variant="caption"><RiMapPinLine className="me-1 inline size-3.5" aria-hidden />Dolomites</Chip></div>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-title-1-semibold text-text-primary">Ridge to the hut</p>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <Stat label="Summit" value={<CountUp to={2412} play={play} duration={1600} />} unit="m" />
              <Stat label="Length" value="11.4" unit="km" />
              <Stat label="Grade" value="Hard" />
            </div>
            <Button variant="primary" size="small" className="fx-cta mt-4" trailingIcon={RiArrowRightLine}>Download offline map</Button>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* Tennis match · 3:2. A scoreboard with a serve indicator that ticks over. */
export function TennisMatch() {
  const [point, setPoint] = useState(2);
  const pts = ["0", "15", "30", "40", "Ad"];
  return (
    <FxCard label="Tennis match" className="flex flex-col">
      <Media slug="tennis" ratio="3/2">
        <span className="absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-status-rose-background px-2.5 py-1 text-caption-1-semibold text-status-rose-text"><span className="hl-live size-2 rounded-full bg-current" />Live · Set 3</span>
      </Media>
      <div className="p-5">
        <table className="w-full text-body-semibold tabular-nums text-text-primary">
          <caption className="sr-only">Score</caption>
          <tbody>
            {[
              { n: "You", sets: [6, 4, 3], serving: true, p: pts[point] },
              { n: "Marcus", sets: [3, 6, 2], serving: false, p: "15" },
            ].map((row) => (
              <tr key={row.n} className="border-b border-separator-border last:border-0">
                <th scope="row" className="py-2 text-start font-[inherit]">
                  <span className="inline-flex items-center gap-2">{row.n}{row.serving ? <span className="size-2 rounded-full bg-chart-2" aria-label="serving" /> : null}</span>
                </th>
                {row.sets.map((s, i) => <td key={i} className="w-8 text-center text-text-secondary">{s}</td>)}
                <td className="w-12 text-end"><span key={row.p} className="hl-rep inline-block rounded-md bg-background-secondary-default px-2">{row.p}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <Button variant="secondary" size="small" className="mt-3 w-full" onClick={() => setPoint((p) => (p >= 4 ? 0 : p + 1))}>Point won</Button>
      </div>
    </FxCard>
  );
}

/* Splits. Per-km pace bars; the fastest gets the trophy. */
const SPLITS = [312, 305, 298, 301, 296, 289, 293, 284, 290, 279];
export function RunSplits() {
  const best = Math.min(...SPLITS);
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  return (
    <FxCard label="Run splits" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Splits · 10 km</Eyebrow>
        <span className="inline-flex items-center gap-1 text-caption-1-medium text-status-lime-text"><RiRunLine className="size-3.5" aria-hidden />Negative split</span>
      </div>
      <ol className="mt-3 flex flex-col gap-1.5">
        {SPLITS.map((s, i) => (
          <li key={i} className="flex items-center gap-2 text-caption-1-medium tabular-nums">
            <span className="w-5 text-text-tertiary">{i + 1}</span>
            <span className="relative h-4 flex-1 overflow-hidden rounded-md bg-background-secondary-default">
              <span className={cx("fx-bar absolute inset-y-0 start-0 rounded-md", s === best ? "bg-chart-2" : "bg-chart-4/60")} style={{ width: `${(1 - (s - 260) / 80) * 100}%`, ...vars({ "--i": i }) }} />
            </span>
            <span className="w-9 text-end text-text-primary">{fmt(s)}</span>
            <span className="w-4">{s === best ? <RiTrophyLine className="size-3.5 text-chart-8-active" aria-label="Fastest" /> : null}</span>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* Readiness. One number, one sentence, one decision. */
export function Readiness() {
  const score = 84;
  return (
    <FxCard label="Readiness" className="flex flex-col p-5">
      {(play) => (
        <>
          <div className="flex items-center justify-between">
            <Eyebrow>Readiness</Eyebrow>
            <RiPulseLine className="size-5 text-foreground-icon-tertiary" aria-hidden />
          </div>
          <div className="mt-3 flex items-end gap-3">
            <p className="text-display-1-semibold leading-none text-text-primary"><CountUp to={score} play={play} /></p>
            <Chip color="lime" variant="caption" className="mb-2">Primed</Chip>
          </div>
          <p className="mt-3 text-body-regular text-text-secondary">HRV is 9% above baseline and you slept 7h 48m. A good day for the hard intervals.</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[{ k: "HRV", v: "68 ms" }, { k: "Resting HR", v: "52" }, { k: "Sleep", v: "91" }].map((m) => (
              <div key={m.k} className="rounded-xl bg-background-secondary-default p-2.5">
                <p className="text-caption-2-medium text-text-tertiary">{m.k}</p>
                <p className="text-body-semibold text-text-primary tabular-nums">{m.v}</p>
              </div>
            ))}
          </div>
          <button type="button" className={cx("mt-4 inline-flex items-center gap-1 self-start rounded-md text-body-2-semibold text-accent-600", FOCUS)}>See why <RiArrowRightLine className="fx-cta-arrow size-4" aria-hidden /></button>
        </>
      )}
    </FxCard>
  );
}
