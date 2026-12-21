"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiLeafLine } from "@/components/foundations/icons/remix/RiLeafLine";
import { RiNotification3Line } from "@/components/foundations/icons/remix/RiNotification3Line";
import { RiPlantLine } from "@/components/foundations/icons/remix/RiPlantLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiStarLine } from "@/components/foundations/icons/remix/RiStarLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Delta,
  Eyebrow,
  FOCUS,
  FxCard,
  Media,
  Mono,
  Odometer,
  Ring,
  Seg,
  Shot,
  Spark,
  money,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";
import { Img } from "@/components/foundations/image/img";

/* 58 — Portfolio hero · 21:9. Value rolls up, the line draws under it. */
export function PortfolioHero() {
  return (
    <FxCard label="Portfolio value" className="relative grid min-h-64 overflow-hidden md:grid-cols-[1fr_1.2fr]">
      {(play) => (
        <>
          <div className="relative flex flex-col justify-between gap-6 p-6">
            <div>
              <Eyebrow>Portfolio · all accounts</Eyebrow>
              <p className="mt-2 text-display-2-semibold text-text-primary">
                <CountUp to={184620} play={play} format={(v) => money(v)} />
              </p>
              <p className="text-body-medium text-text-secondary">
                <Delta value={12.8} /> this year · +$20,940
              </p>
            </div>
            <Spark id="fin-port" data={[120, 126, 122, 134, 141, 138, 150, 158, 155, 167, 176, 184]} fill="var(--color-chart-1)" className="h-24 w-full" />
          </div>
          <div className="relative min-h-48">
            <Shot slug="portfolio-desk" />
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 59 — Allocation donut. Segments sweep in; hovering a legend row lifts it. */
const ALLOC = [
  { k: "US stocks", v: 46, t: 1 },
  { k: "Intl stocks", v: 22, t: 2 },
  { k: "Bonds", v: 18, t: 3 },
  { k: "Cash", v: 8, t: 4 },
  { k: "Crypto", v: 6, t: 5 },
];
export function AllocationDonut() {
  const [hot, setHot] = useState<number | null>(null);
  const r = 46;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <FxCard label="Asset allocation" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary">Allocation</p>
      <div className="mt-4 flex items-center gap-5">
        <svg viewBox="0 0 120 120" className="size-32 shrink-0 -rotate-90" aria-hidden>
          {ALLOC.map((a, i) => {
            const len = (a.v / 100) * c;
            const off = acc;
            acc += len;
            return (
              <circle
                key={a.k}
                cx="60"
                cy="60"
                r={r}
                fill="none"
                strokeWidth={hot === i ? 18 : 14}
                strokeDasharray={`${len - 2} ${c}`}
                strokeDashoffset={-off}
                className="transition-[stroke-width] duration-300 ease-[var(--fx-spring)]"
                style={{ stroke: `var(--color-chart-${a.t})` }}
              />
            );
          })}
        </svg>
        <ul className="fx-stagger flex flex-1 flex-col gap-1.5" role="list">
          {ALLOC.map((a, i) => (
            <li key={a.k} style={vars({ "--i": i })} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)} className={cx("flex items-center gap-2 rounded-lg px-1.5 py-0.5 transition-colors", hot === i && "bg-background-secondary-default")}>
              <span className="size-2.5 rounded-full" style={{ background: `var(--color-chart-${a.t})` }} />
              <span className="flex-1 text-body-2-medium text-text-secondary">{a.k}</span>
              <span className="text-body-2-semibold text-text-primary tabular-nums">{a.v}%</span>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 60 — Candlesticks. Bodies rise from the baseline one after another. */
const CANDLES = [
  [40, 46, 37, 48], [46, 44, 42, 50], [44, 52, 43, 54], [52, 50, 47, 55], [50, 58, 49, 60],
  [58, 61, 56, 64], [61, 57, 54, 63], [57, 63, 56, 66], [63, 68, 61, 70], [68, 66, 62, 71],
  [66, 72, 65, 75], [72, 76, 70, 79],
];
export function Candles() {
  const max = 80;
  const min = 34;
  const y = (v: number) => 100 - ((v - min) / (max - min)) * 100;
  return (
    <FxCard label="AAPL candlestick chart" className="flex flex-col p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Mono label="AAPL" tone={6} className="size-10" />
          <div>
            <p className="text-body-semibold text-text-primary">Apple</p>
            <p className="text-caption-1-regular text-text-tertiary">Daily · 12 sessions</p>
          </div>
        </div>
        <div className="text-end">
          <p className="text-body-semibold text-text-primary tabular-nums">$231.76</p>
          <Delta value={2.4} className="text-caption-1-semibold" />
        </div>
      </div>
      <svg viewBox="0 0 240 100" className="mt-4 h-36 w-full" aria-hidden>
        {CANDLES.map(([o, cl, lo, hi], i) => {
          const up = cl >= o;
          const x = i * 20 + 10;
          return (
            <g key={i} className="fx-bar-y" style={vars({ "--i": i, transformOrigin: "center bottom", transformBox: "fill-box" })}>
              <line x1={x} x2={x} y1={y(hi)} y2={y(lo)} strokeWidth="1.5" style={{ stroke: up ? "var(--color-chart-1)" : "var(--color-chart-5)" }} />
              <rect x={x - 5} y={y(Math.max(o, cl))} width="10" height={Math.max(2, Math.abs(y(o) - y(cl)))} rx="1.5" style={{ fill: up ? "var(--color-chart-1)" : "var(--color-chart-5)" }} />
            </g>
          );
        })}
      </svg>
    </FxCard>
  );
}

/* 61 — Live ticker strip · wide. Prices drift; a change flashes (fin-tick). */
const TICK = [
  ["AAPL", 231.76, 1.2], ["MSFT", 428.1, 0.6], ["NVDA", 138.4, -1.8], ["TSLA", 344.2, 3.1], ["AMZN", 207.9, 0.4],
  ["GOOGL", 172.3, -0.3], ["META", 591.2, 1.4], ["BRK.B", 476.5, 0.1], ["V", 311.8, -0.6], ["JPM", 246.9, 0.9],
] as const;
export function TickerStrip() {
  const row = (aria: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pe-8" aria-hidden={aria || undefined} role="list">
      {TICK.map(([s, p, d]) => (
        <li key={s} className="flex items-baseline gap-2">
          <span className="text-body-semibold text-text-primary">{s}</span>
          <span className="text-body-2-regular text-text-secondary tabular-nums">{p.toFixed(2)}</span>
          <Delta value={d} className="text-caption-1-semibold" />
        </li>
      ))}
    </ul>
  );
  return (
    <FxCard label="Market ticker" className="relative overflow-hidden">
      <div className="relative h-32">
        <Shot slug="stock-ticker-light" />
        <div className="fin-veil-s absolute inset-0" />
        <div className="relative flex h-full flex-col justify-center p-5">
          <Eyebrow>Markets · open</Eyebrow>
          <p className="text-title-2-semibold text-text-primary">S&amp;P 500 · 6,042.11 <Delta value={0.8} className="text-body-semibold" /></p>
        </div>
      </div>
      <div className="flex overflow-hidden border-t border-separator-border py-3">
        <div className="fin-ticker flex">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </FxCard>
  );
}

/* 62 — Holding row with live price. The odometer rolls every few seconds. */
export function LiveHolding() {
  const reduced = usePrefersReducedMotion();
  const [p, setP] = useState(138.42);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setP((v) => Math.max(100, +(v + (Math.random() - 0.48) * 1.6).toFixed(2))), 2400);
    return () => clearInterval(t);
  }, [reduced]);
  const change = ((p - 135.1) / 135.1) * 100;
  return (
    <FxCard label="NVIDIA live price" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <Mono label="NV" tone={7} className="size-11" />
        <div className="flex-1">
          <p className="text-body-semibold text-text-primary">NVIDIA</p>
          <p className="text-caption-1-regular text-text-tertiary">12 shares · NASDAQ</p>
        </div>
        <span role="img" className="fx-pulse size-2 rounded-full bg-status-lime-text" aria-label="Live" />
      </div>
      <div className="flex items-baseline justify-between">
        <Odometer value={money(p, { cents: true })} className="text-display-4-semibold text-text-primary" />
        <Delta value={change} className="text-body-semibold" />
      </div>
      <p className="text-body-2-regular text-text-secondary">Position {money(p * 12, { cents: true })}</p>
    </FxCard>
  );
}

/* 63 — Watchlist. Star pops (squash & stretch); rows show a mini spark. */
const WATCH = [
  { s: "SHOP", n: "Shopify", p: 112.4, d: 2.1, data: [3, 4, 3, 5, 6, 5, 7] },
  { s: "NFLX", n: "Netflix", p: 912.1, d: -0.7, data: [7, 6, 7, 5, 6, 5, 4] },
  { s: "ABNB", n: "Airbnb", p: 134.7, d: 1.3, data: [4, 4, 5, 4, 6, 6, 7] },
];
export function Watchlist() {
  const [star, setStar] = useState<Record<string, boolean>>({ SHOP: true });
  return (
    <FxCard label="Watchlist" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Watchlist</p>
        <IconButton size="small" icon={RiAddLine} aria-label="Add symbol" />
      </div>
      <ul className="mt-2 flex flex-col divide-y divide-separator-border" role="list">
        {WATCH.map((w) => (
          <li key={w.s} className="flex items-center gap-3 py-3">
            <button type="button" aria-pressed={!!star[w.s]} aria-label={`Star ${w.n}`} onClick={() => setStar((s) => ({ ...s, [w.s]: !s[w.s] }))} className={cx("cursor-pointer rounded-md", FOCUS)}>
              {star[w.s] ? <RiStarFill key="on" className="fin-pop size-5 text-status-yellow-text" /> : <RiStarLine className="size-5 text-foreground-icon-tertiary" />}
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-body-semibold text-text-primary">{w.s}</p>
              <p className="truncate text-caption-1-regular text-text-tertiary">{w.n}</p>
            </div>
            <Spark data={w.data} width={64} height={28} stroke={w.d >= 0 ? "stroke-chart-1" : "stroke-chart-5"} className="h-7 w-16" />
            <div className="w-20 text-end">
              <p className="text-body-2-semibold text-text-primary tabular-nums">{w.p.toFixed(2)}</p>
              <Delta value={w.d} className="text-caption-1-semibold" />
            </div>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 64 — Compound growth. Years slider; stacked bars of contributions vs growth. */
export function CompoundGrowth() {
  const [years, setYears] = useState(20);
  const monthly = 500;
  const r = 0.07;
  const bars = Array.from({ length: 10 }, (_, i) => {
    const y = Math.round(((i + 1) / 10) * years);
    const paid = monthly * 12 * y;
    const total = monthly * 12 * ((Math.pow(1 + r, y) - 1) / r);
    return { y, paid, total };
  });
  const last = bars[bars.length - 1];
  const max = last.total;
  return (
    <FxCard label="Compound growth calculator" className="flex flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>$500/mo at 7%</Eyebrow>
          <p key={years} className="fin-tick text-display-4-semibold text-text-primary tabular-nums">{money(last.total)}</p>
        </div>
        <p className="text-end text-caption-1-regular text-text-tertiary">You put in<br /><span className="text-body-semibold text-text-primary">{money(last.paid)}</span></p>
      </div>
      <div className="flex h-36 items-end gap-1.5" aria-hidden>
        {bars.map((b, i) => (
          <div key={i} className="flex flex-1 flex-col justify-end overflow-hidden rounded-t-md transition-[height] duration-500 ease-[var(--fx-spring)]" style={{ height: `${(b.total / max) * 100}%` }}>
            <div className="bg-chart-1 transition-[height] duration-500" style={{ height: `${((b.total - b.paid) / b.total) * 100}%` }} />
            <div className="flex-1 bg-chart-3" />
          </div>
        ))}
      </div>
      <Slider aria-label="Years" thumbLabel="Years" minValue={5} maxValue={40} value={years} onChange={setYears} formatValue={(v) => `${v} yrs`} />
      <div className="flex gap-4 text-caption-1-medium text-text-secondary">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-chart-3" />Contributions</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-chart-1" />Growth</span>
      </div>
    </FxCard>
  );
}

/* 65 — Dividend calendar · photo. Next payouts with a count-down chip. */
export function DividendCalendar() {
  const PAY = [["KO", "Coca-Cola", "Dec 15", 24.3, 2], ["JNJ", "J&J", "Dec 10", 37.2, 3], ["O", "Realty Income", "Dec 13", 12.8, 7]] as const;
  return (
    <FxCard label="Upcoming dividends" className="flex flex-col">
      <Media slug="dividend-graph" ratio="16/7">
        <div className="fin-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3">
          <Eyebrow>Dividends · December</Eyebrow>
          <p className="text-title-1-semibold text-text-primary tabular-nums">$74.30 incoming</p>
        </div>
      </Media>
      <ul className="fx-stagger flex flex-col px-5 pb-4" role="list">
        {PAY.map(([s, n, d, v, t], i) => (
          <li key={s} className="flex items-center gap-3 py-2.5" style={vars({ "--i": i })}>
            <Mono label={s} tone={t} />
            <div className="flex-1">
              <p className="text-body-medium text-text-primary">{n}</p>
              <p className="text-caption-1-regular text-text-tertiary">Pays {d}</p>
            </div>
            <p className="text-body-semibold text-status-lime-text tabular-nums">+${v.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 66 — Risk profile. Seg picks the profile; the mix bar re-flows on a spring. */
const RISK = {
  calm: { stocks: 30, bonds: 60, cash: 10, ret: "4–5%" },
  balanced: { stocks: 60, bonds: 35, cash: 5, ret: "6–7%" },
  bold: { stocks: 90, bonds: 8, cash: 2, ret: "8–9%" },
} as const;
export function RiskProfile() {
  const [k, setK] = useState<keyof typeof RISK>("balanced");
  const r = RISK[k];
  return (
    <FxCard label="Risk profile" className="flex flex-col gap-4 p-5">
      <p className="text-headline-semibold text-text-primary">How much wobble can you take?</p>
      <Seg label="Risk" value={k} onChange={setK} options={[["calm", "Calm"], ["balanced", "Balanced"], ["bold", "Bold"]]} />
      <div className="flex h-10 overflow-hidden rounded-xl" aria-hidden>
        {([["stocks", 1], ["bonds", 3], ["cash", 4]] as const).map(([key, t]) => (
          <div key={key} className="grid place-items-center text-caption-1-semibold text-text-white transition-[flex-basis] duration-500 ease-[var(--fx-spring)]" style={{ flexBasis: `${r[key]}%`, background: `var(--color-chart-${t})` }}>
            {r[key] >= 10 ? `${r[key]}%` : ""}
          </div>
        ))}
      </div>
      <p className="text-body-2-regular text-text-secondary">
        Stocks · bonds · cash. Expected long-run return <span className="text-text-primary">{r.ret}</span> a year.
      </p>
    </FxCard>
  );
}

/* 67 — Auto-invest. Recurring buy with a next-run countdown ring. */
export function AutoInvest() {
  const [on, setOn] = useState(true);
  return (
    <FxCard label="Auto-invest" className="flex items-center gap-4 p-5">
      <Ring pct={on ? 4 / 7 : 0} size={88} width={8} stroke="stroke-chart-2">
        <p className="text-headline-semibold text-text-primary">{on ? "3d" : "—"}</p>
      </Ring>
      <div className="flex-1">
        <Eyebrow>Auto-invest</Eyebrow>
        <p className="mt-1 text-body-semibold text-text-primary">$250 into VTI every Friday</p>
        <p className="text-caption-1-regular text-text-tertiary">{on ? "Next buy in 3 days" : "Paused"}</p>
        <Button variant={on ? "secondary" : "primary"} size="xs" className="mt-3" onClick={() => setOn((v) => !v)}>
          {on ? "Pause" : "Resume"}
        </Button>
      </div>
    </FxCard>
  );
}

/* 68 — Gold · 1:1. A precious-metal tile with a gram calculator. */
export function GoldTile() {
  const [g, setG] = useState<"1" | "10" | "100">("10");
  return (
    <FxCard label="Buy gold" className="relative flex aspect-square flex-col justify-between overflow-hidden">
      <Shot slug="gold-bars" />
      <div className="fin-veil-t absolute inset-0" />
      <div className="relative p-5">
        <Eyebrow>Gold · per gram</Eyebrow>
        <p className="text-title-1-semibold text-text-primary">$86.12 <Delta value={0.6} className="text-body-semibold" /></p>
      </div>
      <div className="fx-glass-solid relative m-4 flex flex-col gap-3 rounded-2xl p-3">
        <Seg label="Grams" value={g} onChange={setG} options={[["1", "1 g"], ["10", "10 g"], ["100", "100 g"]]} />
        <div className="flex items-center justify-between">
          <Odometer value={money(86.12 * Number(g), { cents: true })} className="text-headline-semibold text-text-primary" />
          <Button variant="primary" size="xs">Buy</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 69 — Crypto · 4:5. A soft abstract cover with a 24h range bar. */
export function CryptoCover() {
  return (
    <FxCard label="Bitcoin" className="relative flex aspect-[4/5] flex-col justify-end overflow-hidden">
      <Shot slug="crypto-abstract" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="relative flex flex-col gap-3 p-5">
        <div className="flex items-center gap-2">
          <Mono label="₿" tone={4} />
          <p className="text-body-semibold text-text-primary">Bitcoin</p>
          <Chip color="orange" variant="caption" className="ms-auto">Volatile</Chip>
        </div>
        <p className="text-display-4-semibold text-text-primary tabular-nums">$97,412</p>
        <div>
          <div className="relative h-1.5 rounded-full bg-chart-track">
            <div className="absolute inset-y-0 start-[18%] end-[22%] rounded-full bg-chart-4" />
            <span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background-primary-default bg-text-primary" style={{ left: "64%" }} />
          </div>
          <p className="mt-1.5 flex justify-between text-caption-1-regular text-text-tertiary tabular-nums">
            <span>24h low 94,120</span>
            <span>high 98,880</span>
          </p>
        </div>
      </div>
    </FxCard>
  );
}

/* 70 — Retirement on track · 3:4 photo. Age slider moves the target line. */
export function RetirementTrack() {
  const [age, setAge] = useState(62);
  const pct = Math.min(1, 0.55 + (age - 55) * 0.045);
  return (
    <FxCard label="Retirement plan" className="flex flex-col">
      <Media slug="retirement-light" ratio="4/3">
        <div className="fin-veil-b absolute inset-0" />
        <p className="absolute inset-x-5 bottom-3 text-title-2-semibold text-text-primary">{pct >= 1 ? "On track for " : `${Math.round(pct * 100)}% to `}retiring at {age}</p>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <div className="h-2 overflow-hidden rounded-full bg-chart-track">
          <div className={cx("h-full rounded-full transition-[width,background-color] duration-700 ease-[var(--fx-spring)]", pct >= 1 ? "bg-chart-1" : "bg-chart-4")} style={{ width: `${pct * 100}%` }} />
        </div>
        <Slider aria-label="Retirement age" thumbLabel="Retirement age" minValue={55} maxValue={70} value={age} onChange={setAge} formatValue={(v) => `${v}`} />
      </div>
    </FxCard>
  );
}

/* 71 — Advisor booking · portrait. A face, three times, a confirm. */
export function AdvisorBooking() {
  const [slot, setSlot] = useState<string | null>(null);
  return (
    <FxCard label="Book an adviser" className="grid overflow-hidden md:grid-cols-[2fr_3fr]">
      <div className="relative min-h-56">
        <Shot slug="advisor-female" />
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div>
          <Eyebrow>Certified planner</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Dana Whitfield, CFP®</p>
          <p className="text-caption-1-regular text-text-tertiary">Retirement · tax · 4.9 ★ (212)</p>
        </div>
        <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Time">
          {["Tue 10:00", "Wed 14:30", "Thu 09:15"].map((t) => (
            <button key={t} type="button" role="radio" aria-checked={slot === t} onClick={() => setSlot(t)} className={cx("cursor-pointer rounded-xl border py-2 text-caption-1-semibold transition-[background-color,border-color,transform] duration-200 active:scale-95", slot === t ? "border-accent-500 bg-accent-50 text-accent-700" : "border-border-button-default text-text-secondary", FOCUS)}>
              {t}
            </button>
          ))}
        </div>
        <Button variant="primary" size="small" disabled={!slot} className="fx-cta" trailingIcon={RiArrowRightLine}>
          {slot ? `Book ${slot}` : "Pick a time"}
        </Button>
      </div>
    </FxCard>
  );
}

/* 72 — ESG impact. A leaf grows with the share of green holdings. */
export function EsgImpact() {
  return (
    <FxCard label="Sustainable investing" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-2xl bg-status-lime-background text-status-lime-text">
          <RiLeafLine className="fin-bob size-6" />
        </span>
        <div>
          <p className="text-body-semibold text-text-primary">72% of your portfolio is ESG-rated</p>
          <p className="text-caption-1-regular text-text-tertiary">≈ 3.1 t CO₂ avoided a year</p>
        </div>
      </div>
      <div className="grid grid-cols-10 gap-1" aria-hidden>
        {Array.from({ length: 30 }, (_, i) => (
          <span key={i} className={cx("fx-bar-y h-4 rounded-sm", i < 22 ? "bg-chart-1" : "bg-chart-track")} style={vars({ "--i": i % 10 })} />
        ))}
      </div>
    </FxCard>
  );
}

/* 73 — Price alert. Bell wiggles on hover; the target line sits on the chart. */
export function PriceAlert() {
  const [set, setSet] = useState(false);
  return (
    <FxCard label="Price alert for Tesla" className="flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <p className="text-body-semibold text-text-primary">TSLA · alert at $360</p>
        <span className="fx-wiggle">
          <IconButton size="small" icon={RiNotification3Line} aria-label="Alert" aria-pressed={set} onClick={() => setSet((v) => !v)} className={set ? "fin-pop text-accent-600" : undefined} />
        </span>
      </div>
      <div className="relative">
        <Spark data={[310, 318, 314, 326, 331, 328, 340, 337, 344]} stroke="stroke-chart-6" className="h-24 w-full" />
        <div className="absolute inset-x-0 top-[14%] border-t-2 border-dashed border-accent-400" aria-hidden />
        <span className="absolute end-0 top-[14%] -translate-y-full rounded bg-accent-500 px-1.5 text-caption-2-bold text-text-white">$360</span>
      </div>
      <p className="text-caption-1-regular text-text-tertiary">{set ? "We’ll ping you once, then mute." : "Now $344.20 · 4.6% away"}</p>
    </FxCard>
  );
}

/* 74 — Seed round · startup equity. Cap-table bars + funding photo. */
export function SeedRound() {
  return (
    <FxCard label="Seed round raised" className="relative flex min-h-72 flex-col justify-end overflow-hidden">
      <Shot slug="seed-funding" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="relative flex flex-col gap-3 p-5">
        <Chip color="purple" variant="caption" className="self-start">Private markets</Chip>
        <p className="text-title-2-semibold text-text-primary">Lumen Labs closed $4.2M seed</p>
        <div className="flex h-3 overflow-hidden rounded-full">
          {[[38, 1], [24, 2], [18, 3], [12, 5], [8, 7]].map(([w, t], i) => (
            <div key={i} className="fx-bar h-full" style={vars({ width: `${w}%`, background: `var(--color-chart-${t})`, "--i": i })} />
          ))}
        </div>
        <p className="text-caption-1-regular text-text-secondary">Founders · Lead VC · Angels · ESOP · You (0.4%)</p>
      </div>
    </FxCard>
  );
}

/* 75 — Investor club. Faces and a joined counter. */
export function InvestorClub() {
  const [joined, setJoined] = useState(false);
  return (
    <FxCard label="Investor club" className="fx-fan-host flex flex-col">
      <Media slug="investor-office" ratio="16/9" />
      <div className="flex flex-col gap-3 p-5">
        <p className="text-headline-semibold text-text-primary">Thursday market club</p>
        <div className="flex items-center gap-3">
          <span className="fx-fan flex">
            {[AVATARS.aspen, AVATARS.jaydon, AVATARS.maria, AVATARS.ann].map((s, i) => (
              <Img key={s} src={s} alt="" className={cx("size-8 rounded-full object-cover ring-2 ring-background-primary-default", i > 0 && "-ms-2.5")} style={vars({ "--i": i, "--arc": [0, 6, 6, 0][i], "--tilt": [-6, -2, 2, 6][i] })} />
            ))}
          </span>
          <p className="text-caption-1-medium text-text-tertiary tabular-nums">{joined ? "You + 1,284" : "1,284"} members</p>
        </div>
        <Button variant={joined ? "secondary" : "primary"} size="small" onClick={() => setJoined((v) => !v)}>{joined ? "Joined ✓" : "Join free"}</Button>
      </div>
    </FxCard>
  );
}

/* 76 — Round-up to invest. Spare change becomes a seedling (growth over time). */
export function SpareChangeSeed() {
  return (
    <FxCard label="Spare change invested" className="flex flex-col items-center gap-2 p-6 text-center">
      {(play) => (
        <>
          <span className="grid size-16 place-items-center rounded-full bg-status-lime-background text-status-lime-text">
            <RiPlantLine className="fx-stamp size-8" />
          </span>
          <p className="mt-2 text-display-4-semibold text-text-primary">
            <CountUp to={31240} play={play} format={(v) => money(v / 100, { cents: true })} />
          </p>
          <p className="text-body-2-regular text-text-secondary">from 214 round-ups since March</p>
          <Spark id="fin-seed" data={[1, 3, 4, 6, 9, 12, 14, 18, 23, 26, 31]} fill="var(--color-chart-1)" className="mt-2 h-14 w-full" />
        </>
      )}
    </FxCard>
  );
}
