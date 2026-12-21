"use client";

import { useEffect, useRef, useState } from "react";
import { RiAlarmWarningLine } from "@/components/foundations/icons/remix/RiAlarmWarningLine";
import { RiArrowUpDownLine } from "@/components/foundations/icons/remix/RiArrowUpDownLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCompass3Line } from "@/components/foundations/icons/remix/RiCompass3Line";
import { RiFireLine } from "@/components/foundations/icons/remix/RiFireLine";
import { RiFlightTakeoffLine } from "@/components/foundations/icons/remix/RiFlightTakeoffLine";
import { RiNotification3Line } from "@/components/foundations/icons/remix/RiNotification3Line";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiRestaurant2Line } from "@/components/foundations/icons/remix/RiRestaurant2Line";
import { RiRoadMapLine } from "@/components/foundations/icons/remix/RiRoadMapLine";
import { RiWifiOffLine } from "@/components/foundations/icons/remix/RiWifiOffLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { Switch } from "@/components/base/switch/switch";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  Eyebrow,
  Faces,
  FOCUS,
  FxCard,
  Media,
  Odometer,
  Ring,
  Shot,
  Stat,
  price,
  tint,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/travel/tr-kit";

/* 37 · Passport · 1:1. Exaggeration: every country stamp slams down
   oversized and settles at its own tilt, one after another. */
const STAMPS = [
  { k: "JPN", d: "12 MAR", tone: 3, x: "8%", y: "10%", r: "-12deg", round: true },
  { k: "ISL", d: "02 JUN", tone: 5, x: "52%", y: "6%", r: "8deg", round: false },
  { k: "MAR", d: "19 SEP", tone: 8, x: "30%", y: "40%", r: "-4deg", round: true },
  { k: "GRC", d: "07 JUL", tone: 2, x: "62%", y: "44%", r: "14deg", round: false },
];
export function PassportStamps() {
  return (
    <FxCard label="Passport stamps, 2026" className="relative aspect-square">
      <Shot slug="passport" className="opacity-25" />
      <div className="absolute inset-0 bg-background-primary-default/60" />
      <div className="relative flex h-full flex-col p-5">
        <div className="flex items-start justify-between">
          <div>
            <Eyebrow>Your 2026 in stamps</Eyebrow>
            <p className="mt-1 text-title-2-semibold text-text-primary">4 countries · 31 days away</p>
          </div>
        </div>
        <div className="relative mt-3 flex-1" aria-hidden>
          {STAMPS.map((s, i) => (
            <span
              key={s.k}
              className={cx("tr-stamp absolute grid place-items-center border-[3px] border-double text-center", s.round ? "size-24 rounded-full" : "h-20 w-28 rounded-lg")}
              style={{ insetInlineStart: s.x, top: s.y, borderColor: `var(--color-chart-${s.tone}-active)`, color: `var(--color-chart-${s.tone}-active)`, ...vars({ "--i": i, "--r": s.r }) }}
            >
              <span>
                <span className="block text-title-3-bold tracking-widest">{s.k}</span>
                <span className="block text-caption-2-bold tracking-wider">{s.d}</span>
              </span>
            </span>
          ))}
        </div>
        <p className="sr-only">Japan in March, Iceland in June, Greece in July, Morocco in September.</p>
      </div>
    </FxCard>
  );
}

/* 38 · Carry-on check · 1:1. Follow-through: the scale needle overshoots
   the weight and wobbles to rest; over the limit, the verdict flips. */
export function CarryOnCheck() {
  const [kg, setKg] = useState(7.4);
  const limit = 8;
  const over = kg > limit;
  const angle = -90 + (kg / 12) * 180;
  return (
    <FxCard label="Carry-on weight check" className="flex flex-col">
      <Media slug="suitcase" ratio="16 / 10">
        <span className="absolute start-3 top-3"><Chip color={over ? "rose" : "lime"} variant="caption">{over ? `${(kg - limit).toFixed(1)} kg over` : "Fits the cabin"}</Chip></span>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 120 70" className="w-28 shrink-0" aria-hidden>
            <path d="M 10 62 A 50 50 0 0 1 110 62" fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-background-tertiary-default" />
            <path d="M 85 18.7 A 50 50 0 0 1 110 62" fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-status-rose-text/50" />
            <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "60px 62px", transition: "transform 900ms var(--fx-spring)" }}>
              <line x1="60" y1="62" x2="60" y2="20" strokeWidth="3" strokeLinecap="round" className="stroke-text-primary" />
            </g>
            <circle cx="60" cy="62" r="5" className="fill-text-primary" />
          </svg>
          <div>
            <p className="text-display-4-semibold text-text-primary tabular-nums">{kg.toFixed(1)}<span className="ms-1 text-title-3-medium text-text-tertiary">kg</span></p>
            <p className="text-caption-1-medium text-text-tertiary">Limit {limit} kg · 55 × 40 × 20</p>
          </div>
        </div>
        <Slider aria-label="Bag weight" thumbLabel="Weight" value={kg} onChange={(v) => setKg(v as number)} minValue={2} maxValue={12} step={0.2} showTooltip={false} />
      </div>
    </FxCard>
  );
}

/* 39 · Entry checklist. Squash & stretch: each tick squashes on landing and
   the label strikes through; the ring follows the list. */
const DOCS = ["Passport valid 6+ months", "eVisa approved", "Return ticket", "Hotel address", "Travel insurance"];
export function EntryChecklist() {
  const [done, setDone] = useState<number[]>([0, 1]);
  return (
    <FxCard label="Entry requirements checklist, Japan" className="flex flex-col p-5">
      <div className="flex items-center gap-4">
        <Ring pct={done.length / DOCS.length} size={64} width={7} stroke="stroke-chart-2">
          <p className="text-body-semibold text-text-primary tabular-nums">{done.length}/{DOCS.length}</p>
        </Ring>
        <div>
          <Eyebrow>Entering Japan</Eyebrow>
          <p className="mt-1 text-headline-semibold text-text-primary">{done.length === DOCS.length ? "You're ready to fly" : "Before you fly"}</p>
        </div>
      </div>
      <ul className="mt-4 grid gap-1" role="list">
        {DOCS.map((d, i) => {
          const on = done.includes(i);
          return (
            <li key={d}>
              <button
                type="button" role="checkbox" aria-checked={on} data-checked={on}
                onClick={() => setDone((x) => (on ? x.filter((v) => v !== i) : [...x, i]))}
                className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-start hover:bg-background-secondary-default", FOCUS)}
              >
                <span className={cx("fx-check-box grid size-5 shrink-0 place-items-center rounded-md border transition-colors duration-200", on ? "border-chart-2-active bg-chart-2" : "border-border-button-hover")}>
                  <svg viewBox="0 0 16 16" className="size-3" aria-hidden><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark text-text-white" /></svg>
                </span>
                <span className={cx("fx-strike text-body-2-medium", on ? "text-text-tertiary" : "text-text-primary")}>{d}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 40 · Currency. Follow-through: every digit column rolls on a spring with
   a small delay per column; the swap button turns a half on a spring. */
const RATES: Record<string, number> = { EUR: 1, JPY: 162.4, ISK: 149.2, MAD: 10.9, USD: 1.08 };
export function CurrencyConverter() {
  const [amt, setAmt] = useState(120);
  const [to, setTo] = useState("JPY");
  const [turns, setTurns] = useState(0);
  const out = Math.round(amt * (RATES[to] ?? 1));
  return (
    <FxCard label="Currency converter" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Mid-market · updated 2 min ago</Eyebrow>
        <button
          type="button" aria-label="Swap direction" onClick={() => setTurns((t) => t + 1)}
          className={cx("grid size-8 cursor-pointer place-items-center rounded-full border border-border-button-default text-foreground-icon-primary transition-transform duration-500 [transition-timing-function:var(--fx-spring)]", FOCUS)}
          style={{ transform: `rotate(${turns * 180}deg)` }}
        >
          <RiArrowUpDownLine className="size-4" aria-hidden />
        </button>
      </div>
      <div className="mt-3 rounded-2xl bg-background-secondary-default p-4">
        <p className="text-caption-1-medium text-text-tertiary">You spend · EUR</p>
        <p className="text-title-2-semibold text-text-primary tabular-nums">€{amt}</p>
        <Slider aria-label="Amount in euro" thumbLabel="Amount" value={amt} onChange={(v) => setAmt(v as number)} minValue={10} maxValue={500} step={10} showTooltip={false} className="mt-2" />
      </div>
      <div className="mt-2 rounded-2xl border border-border-button-default p-4">
        <p className="text-caption-1-medium text-text-tertiary">They receive · {to}</p>
        <p className="text-title-1-semibold text-text-primary" dir="ltr"><Odometer value={out.toLocaleString("en-US")} /></p>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Target currency">
        {Object.keys(RATES).filter((c) => c !== "EUR").map((c) => (
          <button key={c} type="button" role="radio" aria-checked={to === c} onClick={() => setTo(c)}
            className={cx("cursor-pointer rounded-full px-3 py-1 text-caption-1-semibold transition-colors duration-150", FOCUS, to === c ? "bg-text-primary text-background-primary-default" : "bg-background-secondary-default text-text-secondary hover:bg-background-secondary-hover")}>
            {c}
          </button>
        ))}
      </div>
    </FxCard>
  );
}

/* 41 · Cable car · 3:4. Follow-through: the gondola swings past rest and
   back. Turn up the wind and the swing grows — then the line closes. */
export function CableCarWind() {
  const [wind, setWind] = useState(30);
  const closed = wind >= 70;
  const windRef = useRef(wind);
  const swing = useRef<SVGGElement>(null);

  useEffect(() => {
    windRef.current = wind;
  }, [wind]);

  // The swing is integrated frame by frame from the live wind value. Changing
  // the slider moves the period and amplitude from where the cabin already is,
  // so nothing snaps or restarts the way a CSS duration change does.
  useEffect(() => {
    const el = swing.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    let phase = 0;
    let amp = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const w = windRef.current;
      const target = 2 + w / 6;
      const period = Math.max(0.8, 3.4 - w / 30);
      phase += (2 * Math.PI * dt) / period;
      amp += (target - amp) * Math.min(1, dt * 3);
      el.setAttribute("transform", `rotate(${(amp * Math.sin(phase)).toFixed(2)})`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <FxCard label="Cable car wind status" className="relative aspect-[3/4]">
      <Shot slug="cable-car" />
      <div className="fx-scrim-b absolute inset-0" />
      {/* The photo is a clean cable frame. The cabin is drawn here and hangs from
          the cable at x = 150, so it swings with the same pivot, wire and slider. */}
      <svg viewBox="0 0 300 400" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        <path d="M 0 80 L 300 300" fill="none" strokeWidth="1.2" className="stroke-text-white/80" />
        <g transform="translate(150 190)">
          <g ref={swing}>
            <line x1="0" y1="0" x2="0" y2="18" strokeWidth="1.5" className="stroke-text-white" />
            <rect x="-9" y="18" width="18" height="6" rx="2" className="fill-text-white/90" />
            <rect x="-30" y="24" width="60" height="40" rx="7" className="fill-chart-3" />
            <rect x="-24" y="30" width="48" height="14" rx="3" className="fill-text-white/80" />
            <rect x="-30" y="58" width="60" height="5" rx="2" className="fill-chart-3" />
          </g>
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <div>
            <Eyebrow className="text-text-white/70">Aiguille du Midi · 3,842 m</Eyebrow>
            <p className="mt-1 text-title-3-semibold text-text-white">{closed ? "Paused for wind" : "Running · every 10 min"}</p>
          </div>
          <Chip color={closed ? "rose" : wind > 45 ? "yellow" : "lime"} variant="caption">{wind} km/h</Chip>
        </div>
        <div className="fx-glass rounded-2xl p-3">
          <Slider aria-label="Wind speed" thumbLabel="Wind" value={wind} onChange={(v) => setWind(v as number)} minValue={0} maxValue={90} step={5} showTooltip={false} />
        </div>
      </div>
    </FxCard>
  );
}

/* 42 · Ring Road itinerary · split. Overlapping action: days slide in one
   after another while the route draws behind them. */
const DAYS = [
  { d: "Day 1", k: "Reykjavík → Vík", km: 187, note: "Seljalandsfoss, black sand" },
  { d: "Day 2", k: "Vík → Höfn", km: 272, note: "Jökulsárlón at golden hour" },
  { d: "Day 3", k: "Höfn → Egilsstaðir", km: 247, note: "East fjords, slow road" },
  { d: "Day 4", k: "Egilsstaðir → Mývatn", km: 165, note: "Hot baths, lava fields" },
];
export function RingRoadPlan() {
  return (
    <FxCard label="Iceland Ring Road itinerary" className="grid md:grid-cols-[1fr_1.1fr]">
      <div className="relative min-h-56">
        <Shot slug="iceland-road" />
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-title-2-semibold text-text-white">Ring Road, half loop</p>
          <p className="text-body-2-medium text-text-white/75">871 km · 4 days · 4×4 recommended</p>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <Eyebrow>Itinerary</Eyebrow>
          <RiRoadMapLine className="size-5 text-foreground-icon-tertiary" aria-hidden />
        </div>
        <ol className="fx-stagger relative mt-3 grid gap-3 ps-6" role="list">
          <span className="absolute inset-y-2 start-[7px] w-0.5 rounded-full bg-chart-5/30" aria-hidden />
          {DAYS.map((d, i) => (
            <li key={d.d} style={vars({ "--i": i })} className="relative">
              <span className="absolute -start-6 top-1 size-4 rounded-full border-[3px] border-chart-5 bg-background-primary-default" aria-hidden />
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-body-semibold text-text-primary">{d.k}</p>
                <span className="shrink-0 text-caption-1-medium text-text-tertiary tabular-nums">{d.km} km</span>
              </div>
              <p className="text-caption-1-medium text-text-tertiary">{d.d} · {d.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </FxCard>
  );
}

/* 43 · Group budget. Follow-through: the ring sweeps to spent, the bars
   overshoot; faces fan on hover so the "who" is part of the number. */
const SPLIT = [
  { who: AVATARS.ann, name: "Ann", paid: 640, tone: 1 },
  { who: AVATARS.john, name: "John", paid: 410, tone: 3 },
  { who: AVATARS.kianna, name: "Kianna", paid: 220, tone: 5 },
  { who: AVATARS.michael, name: "Michael", paid: 130, tone: 8 },
];
export function GroupBudget() {
  const total = SPLIT.reduce((s, p) => s + p.paid, 0);
  const share = total / SPLIT.length;
  const max = Math.max(...SPLIT.map((s) => s.paid));
  return (
    <FxCard label="Group trip budget" className="fx-fan-host flex flex-col p-5">
      <div className="flex items-center gap-4">
        <Ring pct={total / 2000} size={88} width={9} stroke="stroke-chart-1">
          <p className="text-body-semibold text-text-primary tabular-nums">{Math.round((total / 2000) * 100)}%</p>
        </Ring>
        <div className="min-w-0">
          <Eyebrow>Lisbon long weekend</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary tabular-nums">{price(total)} <span className="text-body-2-medium text-text-tertiary">of $2,000</span></p>
          <div className="mt-2"><Faces people={SPLIT.map((s) => s.who)} size="size-7" /></div>
        </div>
      </div>
      <ul className="mt-5 grid gap-2.5" role="list">
        {SPLIT.map((p, i) => {
          const diff = p.paid - share;
          return (
            <li key={p.name} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3">
              <span className="text-body-2-medium text-text-secondary">{p.name}</span>
              <span className="h-2 overflow-hidden rounded-full bg-background-tertiary-default">
                <span className="fx-bar block h-full rounded-full" style={{ width: `${(p.paid / max) * 100}%`, background: `var(--color-chart-${p.tone})`, ...vars({ "--i": i }) }} />
              </span>
              <span className={cx("w-20 text-end text-caption-1-semibold tabular-nums", diff >= 0 ? "text-status-lime-text" : "text-status-rose-text")}>
                {diff >= 0 ? "gets " : "owes "}{price(Math.abs(diff))}
              </span>
            </li>
          );
        })}
      </ul>
      <Button variant="secondary" className="mt-5">Settle up</Button>
    </FxCard>
  );
}

/* 44 · Night market · 4:3. Secondary action: neon signs flicker off-beat
   while the list of stalls stays perfectly still. */
const STALLS = [
  { k: "Pad kra pao", t: "Stall 14", p: "฿60", heat: 3 },
  { k: "Mango sticky rice", t: "Stall 3", p: "฿80", heat: 0 },
  { k: "Boat noodles", t: "Stall 22", p: "฿45", heat: 2 },
];
export function NightMarket() {
  return (
    <FxCard label="Bangkok night market guide" className="relative aspect-[4/5] sm:aspect-[4/3]">
      <Shot slug="tuk-tuk" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute start-5 top-5 flex gap-2" aria-hidden>
        <span className="tr-neon rounded-md border-2 border-chart-3 px-2 py-0.5 text-caption-1-bold uppercase tracking-widest text-chart-3 shadow-[0_0_14px_var(--color-chart-3)]" style={vars({ "--i": 0 })}>Open</span>
        <span className="tr-neon rounded-md border-2 border-chart-2 px-2 py-0.5 text-caption-1-bold uppercase tracking-widest text-chart-2 shadow-[0_0_14px_var(--color-chart-2)]" style={vars({ "--i": 1 })}>Late</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <Eyebrow className="text-text-white/70">Chinatown · Yaowarat Rd · 18:00–01:00</Eyebrow>
        <p className="mt-1 text-title-2-semibold text-text-white">Eat your way down Yaowarat</p>
        <ul className="mt-3 grid gap-1.5" role="list">
          {STALLS.map((s) => (
            <li key={s.k} className="fx-glass flex items-center gap-3 rounded-xl px-3 py-2">
              <RiRestaurant2Line className="size-4 shrink-0 text-text-white/80" aria-hidden />
              <span className="min-w-0 flex-1 truncate text-body-2-semibold text-text-white">{s.k}</span>
              <span className="flex" aria-label={`Spice ${s.heat} of 3`}>{Array.from({ length: 3 }, (_, i) => <RiFireLine key={i} className={cx("size-3.5", i < s.heat ? "text-chart-3" : "text-text-white/30")} aria-hidden />)}</span>
              <span className="text-caption-1-medium text-text-white/70">{s.t}</span>
              <span className="text-body-2-semibold text-text-white tabular-nums">{s.p}</span>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 45 · Trek · 4:5. Slow in / out: the elevation profile draws itself across
   the photo; a marker sits on today's camp. */
const PROFILE = [1200, 1650, 2100, 1900, 2600, 3100, 2850, 3420, 3200, 2400];
export function TrekProfile() {
  const w = 300;
  const h = 90;
  const max = 3600;
  const pts = PROFILE.map((v, i) => [(i / (PROFILE.length - 1)) * w, h - (v / max) * h] as const);
  const line = `M${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")}`;
  const camp = pts[5]!;
  return (
    <FxCard label="Trek elevation profile" className="relative aspect-[4/5]">
      <Shot slug="backpacker" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow className="text-text-white/70">Annapurna Circuit · Day 6</Eyebrow>
            <p className="mt-1 text-title-2-semibold text-text-white">To Thorong Phedi</p>
          </div>
          <RiCompass3Line className="size-7 text-text-white/80" aria-hidden />
        </div>
        <svg viewBox={`0 -10 ${w} ${h + 14}`} className="mt-3 h-24 w-full overflow-visible" preserveAspectRatio="none" aria-hidden>
          <path d={`${line} L${w},${h} L0,${h} Z`} className="fx-fade-late fill-text-white/15" />
          <path d={line} fill="none" strokeWidth="2.5" strokeLinejoin="round" pathLength={1} className="fx-draw stroke-chart-8" style={vars({ "--len": 1, "--to": 0 })} />
          <circle cx={camp[0]} cy={camp[1]} r="5" className="fx-fade-late fill-chart-8 stroke-text-white" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Stat label="Today" value="11.4" unit="km" onPhoto />
          <Stat label="Climb" value="+820" unit="m" onPhoto />
          <Stat label="Camp" value="4,450" unit="m" onPhoto />
        </div>
      </div>
    </FxCard>
  );
}

/* 46 · Price alert. Anticipation: the bell winds back before it rings; the
   sparkline draws, and the drop is the only colour. */
const WATCH = [312, 298, 305, 289, 276, 281, 264, 248, 252, 231];
export function PriceAlert() {
  const [on, setOn] = useState(true);
  const [ring, setRing] = useState(0);
  const w = 300;
  const h = 70;
  const max = Math.max(...WATCH);
  const min = Math.min(...WATCH);
  const line = `M${WATCH.map((v, i) => `${((i / (WATCH.length - 1)) * w).toFixed(1)},${(h - 6 - ((v - min) / (max - min)) * (h - 14)).toFixed(1)}`).join(" L")}`;
  return (
    <FxCard label="Fare price alert" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span key={ring} data-replay={ring ? "" : undefined} className="tr-bell grid size-10 place-items-center rounded-xl" style={tint(8, 34)}>
            <RiNotification3Line className="size-5 text-foreground-icon-primary" aria-hidden />
          </span>
          <div>
            <p className="text-body-semibold text-text-primary">LIS → KEF watch</p>
            <p className="text-caption-1-medium text-text-tertiary">Any dates in June</p>
          </div>
        </div>
        <Switch isSelected={on} onChange={(v) => { setOn(v); if (v) setRing((r) => r + 1); }} aria-label="Price alert" />
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <p className="text-display-4-semibold text-text-primary tabular-nums">{price(231)}</p>
        <Chip color="lime" variant="caption">−$81 since May 2</Chip>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="mt-3 h-20 w-full" aria-hidden>
        <path d={line} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="fx-draw stroke-chart-2" style={vars({ "--len": 1, "--to": 0 })} />
      </svg>
      <Button variant="secondary" leadingIcon={RiAlarmWarningLine} className="mt-3" onClick={() => setRing((r) => r + 1)} disabled={!on}>Test alert</Button>
    </FxCard>
  );
}

/* 47 · Empty · no trips. Arcs: a paper plane loops the loop and never
   lands — the empty state still feels like an invitation. */
export function EmptyTrips() {
  return (
    <FxCard label="No upcoming trips" className="flex flex-col items-center p-6 text-center">
      <div className="relative h-24 w-full max-w-56" aria-hidden>
        <svg viewBox="0 0 220 80" className="absolute inset-0 size-full">
          <path d="M 20 60 C 60 60, 70 10, 100 10 S 140 60, 100 60 S 60 10, 100 10 S 170 60, 200 60" fill="none" strokeWidth="1.5" strokeDasharray="2 5" className="stroke-border-button-hover" />
        </svg>
        <span className="tr-loop absolute start-0 top-0 -ms-3 -mt-3 grid size-6 place-items-center text-accent-500">
          <RiFlightTakeoffLine className="size-5" />
        </span>
      </div>
      <p className="mt-2 text-headline-semibold text-text-primary">No trips planned yet</p>
      <p className="mt-1 max-w-[30ch] text-body-2-regular text-text-secondary">Fares to Lisbon dropped 18% this week. Somewhere is waiting.</p>
      <div className="mt-5 flex gap-2">
        <Button variant="primary" size="small">Plan a trip</Button>
        <Button variant="ghost" size="small">Get inspired</Button>
      </div>
    </FxCard>
  );
}

/* 48 · Loading → offline. Staging: the skeleton shimmers at a steady pace,
   resolves into the saved ticket, and says plainly that it works offline. */
export function OfflineTicket() {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    setReady(false);
    const id = setTimeout(() => setReady(true), reduced ? 0 : 1800);
    return () => clearTimeout(id);
  }, [cycle, reduced]);
  return (
    <FxCard label="Offline ticket" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Chip color="soft" variant="caption"><RiWifiOffLine className="me-1 size-3.5" aria-hidden />Offline</Chip>
        <button type="button" aria-label="Reload" onClick={() => setCycle((c) => c + 1)} className={cx("grid size-8 cursor-pointer place-items-center rounded-lg text-foreground-icon-tertiary hover:bg-background-secondary-default", FOCUS)}>
          <RiRefreshLine className="size-4" aria-hidden />
        </button>
      </div>
      <div className="mt-4" aria-busy={!ready} aria-live="polite">
        {ready ? (
          <div className="fx-pop">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-status-lime-background text-status-lime-text"><RiCheckLine className="size-5" aria-hidden /></span>
              <div>
                <p className="text-body-semibold text-text-primary">Ticket saved on this phone</p>
                <p className="text-caption-1-medium text-text-tertiary">Works without signal · synced 07:12</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-background-secondary-default p-3">
              <Stat label="Train" value="ICE 27" />
              <Stat label="Coach" value="9" />
              <Stat label="Seat" value="65" />
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3">
              <span className="tr-skel size-10 rounded-xl" />
              <div className="grid flex-1 gap-1.5">
                <span className="tr-skel h-3.5 w-3/4 rounded-full" />
                <span className="tr-skel h-3 w-1/2 rounded-full" />
              </div>
            </div>
            <div className="tr-skel mt-4 h-[66px] rounded-2xl" />
            <span className="sr-only">Loading ticket</span>
          </div>
        )}
      </div>
    </FxCard>
  );
}
