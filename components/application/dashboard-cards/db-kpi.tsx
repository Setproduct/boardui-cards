"use client";

import { useState } from "react";
import { RiArrowDownLine } from "@/components/foundations/icons/remix/RiArrowDownLine";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiArrowUpLine } from "@/components/foundations/icons/remix/RiArrowUpLine";
import { RiFlashlightLine } from "@/components/foundations/icons/remix/RiFlashlightLine";
import { RiHeartPulseLine } from "@/components/foundations/icons/remix/RiHeartPulseLine";
import { RiLineChartLine } from "@/components/foundations/icons/remix/RiLineChartLine";
import { RiMoneyDollarCircleLine } from "@/components/foundations/icons/remix/RiMoneyDollarCircleLine";
import { RiPulseLine } from "@/components/foundations/icons/remix/RiPulseLine";
import { RiShoppingCartLine } from "@/components/foundations/icons/remix/RiShoppingCartLine";
import { RiTargetLine } from "@/components/foundations/icons/remix/RiTargetLine";
import { RiTimerLine } from "@/components/foundations/icons/remix/RiTimerLine";
import { RiUserLine } from "@/components/foundations/icons/remix/RiUserLine";
import { RiUserUnfollowLine } from "@/components/foundations/icons/remix/RiUserUnfollowLine";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Delta,
  Eyebrow,
  FOCUS,
  FxCard,
  Gauge,
  Head,
  Live,
  Media,
  Odometer,
  Ring,
  Seg,
  Shot,
  Spark,
  chart,
  int,
  linePath,
  money,
  series,
  tint,
  useTick,
  vars,
} from "@/components/application/dashboard-cards/db-kit";

/* 01 · Revenue hero · 21:9. Slow in / out: the headline rolls up while the
   line draws under it on the same ease, so number and shape arrive together. */
export function RevenueHero() {
  const data = series(32, 4, 40, 9, 1.6);
  const { d, area } = linePath(data, 600, 160);
  return (
    <FxCard label="Revenue overview" className="relative aspect-[21/9] min-h-[18rem]">
      {(play) => (
        <>
          <div className="db-photo-dim absolute inset-0"><Shot slug="hero-office" /></div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-background-primary-default)_0%,color-mix(in_srgb,var(--color-background-primary-default)_70%,transparent)_42%,transparent_75%)]" />
          <div className="relative flex h-full flex-col justify-between p-6 pb-20 sm:p-8 sm:pb-24">
            <div className="flex items-center gap-2">
              <Chip variant="caption" color="lime"><Live className="me-1.5 text-status-lime-text" />Live</Chip>
              <span className="text-caption-1-medium text-text-secondary">Updated 12s ago</span>
            </div>
            <div className="max-w-md">
              <Eyebrow>Net revenue · Q4</Eyebrow>
              <p className="mt-1 text-display-3-bold text-text-primary sm:text-display-2-bold">
                <CountUp to={4826190} play={play} duration={1400} format={(v) => money(v)} />
              </p>
              <p className="mt-1 flex items-center gap-2 text-body-medium text-text-secondary">
                <Delta value={18.4} /> vs Q3 · ahead of plan by {money(312000, { compact: true })}
              </p>
            </div>
            <svg viewBox="0 0 600 160" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 w-full" aria-hidden>
              <defs>
                <linearGradient id="db-hero-a" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor={chart(1)} stopOpacity="0.35" />
                  <stop offset="1" stopColor={chart(1)} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={area} fill="url(#db-hero-a)" className="fx-fade-late" />
              <path d={d} fill="none" strokeWidth="3" pathLength={1} className="fx-draw stroke-chart-1" style={vars({ "--len": 1, "--to": 0 })} />
            </svg>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 02 · KPI strip · 4-up. Staging: four sparklines draw one after another,
   left to right, so the eye reads the row in order. */
export function KpiStrip() {
  const items = [
    { label: "Visitors", value: 182400, delta: 12.1, tone: 1, seed: 3, fmt: (v: number) => int(v) },
    { label: "Orders", value: 8312, delta: 6.4, tone: 2, seed: 8, fmt: (v: number) => int(v) },
    { label: "Avg. order", value: 86, delta: -2.3, tone: 3, seed: 12, fmt: (v: number) => money(v) },
    { label: "Refunds", value: 1.8, delta: -0.4, tone: 5, seed: 21, fmt: (v: number) => `${(v / 10).toFixed(1)}%` },
  ];
  return (
    <FxCard label="Key metrics" className="grid grid-cols-2 lg:grid-cols-4">
      {(play) =>
        items.map((it, i) => (
          <div key={it.label} className={cx("flex flex-col gap-2 p-5", i > 0 && "lg:border-s lg:border-separator-border", i % 2 === 1 && "border-s border-separator-border", i > 1 && "border-t border-separator-border lg:border-t-0")}>
            <p className="text-caption-1-medium text-text-tertiary">{it.label}</p>
            <p className="text-title-2-semibold text-text-primary">
              <CountUp to={it.label === "Refunds" ? 18 : it.value} play={play} format={it.fmt} />
            </p>
            <Delta value={it.delta} className="text-caption-1-semibold" />
            <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="h-10 w-full" aria-hidden>
              <path
                d={linePath(series(18, it.seed, 50, 12, it.delta > 0 ? 0.8 : -0.6), 200, 40, 4).d}
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                pathLength={1}
                stroke={chart(it.tone)}
                className="fx-draw"
                style={{ ...vars({ "--len": 1, "--to": 0 }), animationDelay: `${200 + i * 220}ms` }}
              />
            </svg>
          </div>
        ))
      }
    </FxCard>
  );
}

/* 03 · Big number · 1:1. Squash & stretch: each new period lands the
   figure with a squash, the way a ball settles. */
export function BigNumber() {
  const periods = { d: [1284, 9.2], w: [8960, 4.1], m: [38214, 12.7] } as const;
  const [p, setP] = useState<keyof typeof periods>("w");
  const [v, delta] = periods[p];
  return (
    <FxCard label="New signups" className="flex aspect-square flex-col justify-between p-6">
      <div className="flex items-center justify-between gap-2">
        <Eyebrow>New signups</Eyebrow>
        <Seg label="Period" value={p} onChange={setP} options={[["d", "D"], ["w", "W"], ["m", "M"]]} />
      </div>
      <div>
        <p key={p} className="db-land text-display-1-bold tracking-tight text-text-primary tabular-nums">{int(v)}</p>
        <p className="mt-2 flex items-center gap-2 text-body-medium text-text-secondary">
          <span className="inline-flex items-center gap-1 rounded-full bg-status-lime-background px-2 py-0.5 text-caption-1-semibold text-status-lime-text">
            <RiArrowUpLine className="size-3.5" aria-hidden />{delta}%
          </span>
          vs previous
        </p>
      </div>
      <div className="flex items-end gap-1" aria-hidden>
        {series(24, p.charCodeAt(0), 40, 18, 0.6).map((h, i) => (
          <span key={`${p}-${i}`} className="fx-bar-y flex-1 rounded-t-sm bg-accent-200 last:bg-accent-500" style={{ ...vars({ "--i": i }), height: `${Math.min(64, h)}px` }} />
        ))}
      </div>
    </FxCard>
  );
}

/* 04 · MRR odometer · 3:2. Follow-through: each digit column rolls on a
   spring and lands a beat after the one to its left. */
export function MrrOdometer() {
  const plans = { all: 284120, pro: 196400, team: 87720 } as const;
  const [plan, setPlan] = useState<keyof typeof plans>("all");
  return (
    <FxCard label="Monthly recurring revenue" className="flex aspect-[3/2] flex-col justify-between gap-4 p-6">
      <Head title="MRR" sub="Monthly recurring revenue" icon={RiMoneyDollarCircleLine} tone={2} />
      <p className="text-display-2-bold text-text-primary">
        $<Odometer value={plans[plan].toLocaleString("en-US")} />
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Seg label="Plan" value={plan} onChange={setPlan} options={[["all", "All"], ["pro", "Pro"], ["team", "Team"]]} />
        <span className="text-caption-1-medium text-text-tertiary">ARR {money(plans[plan] * 12, { compact: true })}</span>
      </div>
    </FxCard>
  );
}

/* 05 · NPS gauge · 4:3. Anticipation: the needle dips below zero before it
   sweeps — and overshoots its score before settling (follow-through). */
export function NpsGauge() {
  return (
    <FxCard label="Net promoter score" className="flex flex-col gap-2 p-6">
      <Head title="Net promoter score" sub="1,204 responses · 30 days" icon={RiHeartPulseLine} tone={4} />
      <div className="mx-auto mt-auto w-full max-w-[15rem]">
        <Gauge value={62} min={-100} max={100} bands={[{ to: 0.5, tone: 5 }, { to: 0.75, tone: 4 }, { to: 1, tone: 1 }]} />
        <p className="mt-1 text-center text-title-1-bold text-text-primary tabular-nums">+62</p>
      </div>
      <div className="mt-3 flex justify-between gap-2 text-caption-1-medium text-text-tertiary">
        <span>Detractors 11%</span><span>Passives 16%</span><span className="text-text-primary">Promoters 73%</span>
      </div>
    </FxCard>
  );
}

/* 06 · Quarterly goal ring · 1:1. Slow in / out: the ring sweeps on an
   in-out curve; the percentage inside rolls up in step. */
export function GoalRing() {
  return (
    <FxCard label="Quarterly goal" className="flex aspect-square flex-col items-center justify-center gap-4 p-6 text-center">
      {(play) => (
        <>
          <Ring pct={0.78} size={168} width={14} stroke="stroke-accent-500">
            <p className="text-display-4-bold text-text-primary"><CountUp to={78} play={play} duration={1400} />%</p>
            <p className="text-caption-1-medium text-text-tertiary">of $2.4M</p>
          </Ring>
          <div>
            <p className="text-body-semibold text-text-primary">Q4 bookings goal</p>
            <p className="text-caption-1-medium text-text-tertiary">23 days left · $528K to go</p>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 07 · Period compare. Follow-through: the two bars overshoot their length
   and settle; the gap between them is the story. */
export function ComparePeriods() {
  const rows = [
    { label: "Sessions", a: 82, b: 64 },
    { label: "Conversion", a: 46, b: 51 },
    { label: "Revenue", a: 91, b: 70 },
  ];
  return (
    <FxCard label="This month vs last" className="flex flex-col gap-5 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-body-semibold text-text-primary">This month vs last</h3>
        <div className="flex gap-3 text-caption-1-medium text-text-tertiary">
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-chart-1" />Dec</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-chart-track" />Nov</span>
        </div>
      </div>
      {rows.map((r, i) => (
        <div key={r.label} className="grid gap-1.5">
          <div className="flex justify-between text-caption-1-medium">
            <span className="text-text-secondary">{r.label}</span>
            <Delta value={((r.a - r.b) / r.b) * 100} />
          </div>
          <span className="block h-2.5 rounded-full bg-background-secondary-default">
            <span className="fx-bar block h-full rounded-full bg-chart-1" style={{ ...vars({ "--i": i * 2 }), width: `${r.a}%` }} />
          </span>
          <span className="block h-1.5 rounded-full bg-background-secondary-default">
            <span className="fx-bar block h-full rounded-full bg-chart-track" style={{ ...vars({ "--i": i * 2 + 1 }), width: `${r.b}%` }} />
          </span>
        </div>
      ))}
    </FxCard>
  );
}

/* 08 · Uptime · 90 days. Overlapping action: day cells fade in on a stagger,
   so the strip reads as time passing rather than a flat bar. */
export function UptimeBars() {
  const bad = new Set([12, 13, 47, 71]);
  const warn = new Set([30, 58, 59, 84]);
  return (
    <FxCard label="Service uptime" className="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-3">
        <Head title="API uptime" sub="Last 90 days" icon={RiPulseLine} tone={1} />
        <p className="text-title-2-semibold text-text-primary tabular-nums">99.982%</p>
      </div>
      <div className="flex h-10 gap-[2px]" role="img" aria-label="90 days of uptime, 4 incidents">
        {Array.from({ length: 90 }, (_, i) => (
          <span
            key={i}
            className={cx("db-cell flex-1 rounded-[2px]", bad.has(i) ? "bg-status-rose-text" : warn.has(i) ? "bg-status-orange-text" : "bg-chart-1")}
            style={vars({ "--i": i, "--step": "8ms" })}
          />
        ))}
      </div>
      <div className="flex justify-between text-caption-1-medium text-text-tertiary"><span>90 days ago</span><span>4 incidents · 38 min down</span><span>Today</span></div>
    </FxCard>
  );
}

/* 09 · Active users · live. Secondary action: the dot pulses while the
   counter, the primary action, ticks on its own beat. */
export function ActiveUsersLive() {
  const t = useTick(1800);
  const base = 2841 + Math.round(Math.sin(t * 1.7) * 38 + t * 3);
  const bars = Array.from({ length: 30 }, (_, i) => 30 + Math.abs(Math.sin((i + t) * 0.6)) * 60);
  return (
    <FxCard label="Active users right now" className="flex flex-col gap-3 p-6">
      <div className="flex items-center gap-2 text-caption-1-semibold text-status-lime-text">
        <Live /> Right now
      </div>
      <p className="text-display-3-bold text-text-primary"><Odometer value={base.toLocaleString("en-US")} /></p>
      <p className="text-caption-1-medium text-text-tertiary">active users on site</p>
      <div className="mt-2 flex h-14 items-end gap-[3px]" aria-hidden>
        {bars.map((h, i) => (
          <span key={i} className="flex-1 rounded-t-sm bg-chart-2 transition-[height] duration-700 ease-out" style={{ height: `${h}%`, opacity: 0.35 + (i / bars.length) * 0.65 }} />
        ))}
      </div>
      <div className="flex justify-between text-caption-2-medium text-text-tertiary"><span>30 min ago</span><span>now</span></div>
    </FxCard>
  );
}

/* 10 · Conversion · 4:5 photo-topped. Staging: the photo sets the mood,
   one number below does the talking. */
export function ConversionTile() {
  return (
    <FxCard label="Checkout conversion" className="flex aspect-[4/5] flex-col">
      {(play) => (
        <>
          <Media slug="abstract-glass" className="min-h-0 flex-1">
            <span className="fx-glass-solid absolute start-4 top-4 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Checkout</span>
          </Media>
          <div className="flex items-end justify-between gap-3 p-5">
            <div>
              <Eyebrow>Conversion rate</Eyebrow>
              <p className="text-display-4-bold text-text-primary"><CountUp to={482} play={play} format={(v) => `${(v / 100).toFixed(2)}%`} /></p>
            </div>
            <Delta value={0.6} suffix=" pp" className="text-body-semibold" />
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 11 · Churn mini. Timing: a small card does one quick thing — the arrow
   drops once, fast, and stays. */
export function ChurnMini() {
  return (
    <FxCard label="Customer churn" className="flex items-center gap-4 p-5">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl" style={tint(5)}><RiUserUnfollowLine className="size-6" aria-hidden /></span>
      <div className="min-w-0 flex-1">
        <p className="text-caption-1-medium text-text-tertiary">Monthly churn</p>
        <p className="text-title-1-bold text-text-primary tabular-nums">2.14%</p>
      </div>
      <span className="db-land inline-flex items-center gap-0.5 rounded-lg bg-status-lime-background px-2 py-1 text-caption-1-semibold text-status-lime-text">
        <RiArrowDownLine className="size-3.5" aria-hidden />0.31
      </span>
    </FxCard>
  );
}

/* 12 · Metric switcher. Squash & stretch: switching metric drops the new
   value in with a squash; the chart redraws behind it. */
export function MetricSwitcher() {
  const m = {
    rev: { label: "Revenue", v: "$128.4K", d: 8.2, tone: 1, seed: 2 },
    ord: { label: "Orders", v: "1,942", d: 3.1, tone: 3, seed: 9 },
    aov: { label: "AOV", v: "$66.12", d: -1.4, tone: 5, seed: 17 },
  } as const;
  const [k, setK] = useState<keyof typeof m>("rev");
  const cur = m[k];
  const { d, area } = linePath(series(20, cur.seed, 50, 14, cur.d > 0 ? 1 : -0.8), 400, 120);
  return (
    <FxCard label="Metric switcher" className="flex flex-col gap-4 p-6">
      <Seg label="Metric" value={k} onChange={setK} options={[["rev", "Revenue"], ["ord", "Orders"], ["aov", "AOV"]]} className="self-start" />
      <div className="flex items-baseline gap-3">
        <p key={k} className="db-land text-display-4-bold text-text-primary tabular-nums">{cur.v}</p>
        <Delta value={cur.d} className="text-body-semibold" />
      </div>
      <svg key={`c-${k}`} viewBox="0 0 400 120" preserveAspectRatio="none" className="h-28 w-full" data-play="" aria-hidden>
        <path d={area} fill={chart(cur.tone)} opacity="0.12" />
        <path d={d} fill="none" strokeWidth="2.5" pathLength={1} stroke={chart(cur.tone)} className="fx-draw" style={vars({ "--len": 1, "--to": 0 })} />
      </svg>
    </FxCard>
  );
}

/* 13 · Fundraising thermometer · 3:4. Slow in / out: the liquid rises on an
   in-out ease; the wave on its surface keeps moving (secondary action). */
export function Thermometer() {
  const pct = 64;
  return (
    <FxCard label="Annual target" className="flex aspect-[3/4] gap-5 p-6">
      {(play) => (
        <>
          <div className="relative w-16 shrink-0 overflow-hidden rounded-full bg-background-secondary-default">
            <div className="db-liquid absolute inset-0" style={vars({ "--empty": `${100 - pct}%` })}>
              <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="db-wave absolute -top-3 h-4 w-[200%]" aria-hidden>
                <path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 V20 H0 Z" className="fill-accent-500" />
              </svg>
              <div className="h-full bg-accent-500" />
            </div>
            {[25, 50, 75].map((t) => <span key={t} className="absolute inset-x-3 h-px bg-text-white/50" style={{ bottom: `${t}%` }} aria-hidden />)}
          </div>
          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <Head title="Annual target" sub="FY 2026" icon={RiTargetLine} tone={3} />
            </div>
            <div className="grid gap-4">
              {[["Target", "$12.0M"], ["Booked", "$7.68M"], ["Remaining", "$4.32M"]].map(([a, b]) => (
                <div key={a}><p className="text-caption-1-medium text-text-tertiary">{a}</p><p className="text-headline-semibold text-text-primary tabular-nums">{b}</p></div>
              ))}
            </div>
            <p className="text-display-4-bold text-accent-600"><CountUp to={pct} play={play} duration={1600} />%</p>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 14 · Spark grid · 2×3. Overlapping action: six small charts draw on a
   staggered start so they read as a family, not one block. */
export function SparkGrid() {
  const items = [
    ["Sessions", "48.2K", 4.2],
    ["Bounce", "38%", -2.1],
    ["Pages/visit", "3.4", 0.8],
    ["Avg. time", "2m 41s", 6.3],
    ["New users", "61%", 1.2],
    ["Returning", "39%", -1.2],
  ] as const;
  return (
    <FxCard label="Traffic at a glance" className="grid grid-cols-2 gap-px bg-separator-border sm:grid-cols-3">
      {items.map(([l, v, d], i) => (
        <div key={l} className="flex flex-col gap-1 bg-background-primary-default p-4">
          <p className="text-caption-1-medium text-text-tertiary">{l}</p>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-headline-semibold text-text-primary">{v}</p>
            <Delta value={d} className="text-caption-2-semibold" />
          </div>
          <svg viewBox="0 0 120 32" preserveAspectRatio="none" className="h-8 w-full" aria-hidden>
            <path d={linePath(series(14, i * 7 + 3, 50, 16, d * 0.3), 120, 32, 3).d} fill="none" strokeWidth="2" pathLength={1} stroke={chart(d > 0 ? 1 : 5)} className="fx-draw" style={{ ...vars({ "--len": 1, "--to": 0 }), animationDelay: `${200 + i * 110}ms` }} />
          </svg>
        </div>
      ))}
    </FxCard>
  );
}

/* 15 · Top movers. Staging: the up-movers enter first, the down-movers
   after, so the two groups never compete for the eye. */
export function TopMovers() {
  const rows = [
    ["Pro annual", 34.2],
    ["Gift cards", 21.8],
    ["Starter kit", 12.4],
    ["Team seats", -8.9],
    ["Add-on storage", -14.1],
  ] as const;
  return (
    <FxCard label="Top movers" className="flex flex-col gap-3 p-6">
      <Head title="Top movers" sub="Week over week" icon={RiLineChartLine} tone={2} />
      <ul className="fx-stagger grid gap-1">
        {rows.map(([n, d], i) => (
          <li key={n} className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-background-secondary-default" style={vars({ "--i": d > 0 ? i : i + 2 })}>
            <span className={cx("grid size-7 place-items-center rounded-lg", d > 0 ? "bg-status-lime-background text-status-lime-text" : "bg-status-rose-background text-status-rose-text")}>
              {d > 0 ? <RiArrowUpLine className="size-4" aria-hidden /> : <RiArrowDownLine className="size-4" aria-hidden />}
            </span>
            <span className="min-w-0 flex-1 truncate text-body-medium text-text-primary">{n}</span>
            <Delta value={d} className="text-body-2-semibold" />
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 16 · Pacing. Anticipation: the "today" marker arrives first, then the
   fill runs up to (and past) it — you see the target before the result. */
export function Pacing() {
  const done = 71;
  const today = 62;
  return (
    <FxCard label="Monthly pacing" className="flex flex-col gap-4 p-6">
      <div className="flex items-start justify-between gap-3">
        <Head title="December pacing" sub="Bookings vs calendar" icon={RiTimerLine} tone={4} />
        <Chip variant="caption" color="lime">Ahead +9%</Chip>
      </div>
      <div className="relative pt-6">
        <span className="fx-pop absolute top-0 -translate-x-1/2 rounded-md bg-text-primary px-1.5 py-0.5 text-caption-2-semibold text-background-primary-default rtl:translate-x-1/2" style={{ insetInlineStart: `${today}%` }}>Day 19</span>
        <span className="block h-4 overflow-hidden rounded-full bg-background-secondary-default">
          <span className="fx-bar block h-full rounded-full bg-[linear-gradient(90deg,var(--color-accent-300),var(--color-accent-500))]" style={{ ...vars({ "--i": 4 }), width: `${done}%` }} />
        </span>
        <span className="absolute top-5 h-6 w-0.5 rounded-full bg-text-primary" style={{ insetInlineStart: `${today}%` }} aria-hidden />
      </div>
      <div className="grid grid-cols-3 gap-3 text-caption-1-medium">
        <div><p className="text-text-tertiary">Booked</p><p className="text-body-semibold text-text-primary">$1.42M</p></div>
        <div><p className="text-text-tertiary">Expected by now</p><p className="text-body-semibold text-text-primary">$1.24M</p></div>
        <div><p className="text-text-tertiary">Target</p><p className="text-body-semibold text-text-primary">$2.00M</p></div>
      </div>
    </FxCard>
  );
}

/* 17 · LTV : CAC beam. Follow-through: the beam tips toward the heavier
   side, overshoots and rocks back to rest. */
export function LtvCac() {
  return (
    <FxCard label="LTV to CAC ratio" className="flex flex-col gap-3 p-6">
      <Head title="Unit economics" sub="LTV : CAC" icon={RiFlashlightLine} tone={3} />
      <svg viewBox="0 0 300 130" className="w-full" aria-hidden>
        <path d="M150 70 L135 120 H165 Z" className="fill-background-tertiary-default" />
        <g className="db-beam" style={vars({ "--deg": "-9deg" })}>
          <rect x="20" y="64" width="260" height="8" rx="4" className="fill-text-primary" />
          <rect x="22" y="18" width="70" height="46" rx="10" fill={chart(1)} />
          <text x="57" y="46" textAnchor="middle" className="fill-text-white text-caption-1-bold">LTV</text>
          <rect x="226" y="42" width="52" height="22" rx="8" fill={chart(5)} />
          <text x="252" y="57" textAnchor="middle" className="fill-text-white text-caption-2-bold">CAC</text>
        </g>
      </svg>
      <div className="flex items-end justify-between">
        <p className="text-display-4-bold text-text-primary">4.2<span className="text-title-3-semibold text-text-tertiary">×</span></p>
        <p className="text-end text-caption-1-medium text-text-tertiary">LTV $1,890<br />CAC $450</p>
      </div>
    </FxCard>
  );
}

/* 18 · Health score. Exaggeration: the grade stamps in at 2× and settles —
   a single loud moment on an otherwise quiet card. */
export function HealthScore() {
  const parts = [
    ["Adoption", 86, 1],
    ["Support", 72, 2],
    ["Billing", 94, 3],
    ["Sentiment", 64, 4],
  ] as const;
  return (
    <FxCard label="Account health" className="flex flex-col gap-5 p-6">
      <div className="flex items-center gap-4">
        <div className="relative grid size-20 shrink-0 place-items-center rounded-3xl bg-status-lime-background">
          <span className="fx-stamp text-display-4-bold text-status-lime-text" style={{ transform: "rotate(0)" }}>A–</span>
        </div>
        <div>
          <p className="text-headline-semibold text-text-primary">Account health</p>
          <p className="text-caption-1-medium text-text-tertiary">Northwind Traders · 214 seats</p>
          <a href="#" className={cx("fx-cta mt-1 inline-flex items-center gap-1 rounded-md text-caption-1-semibold text-accent-600", FOCUS)}>
            Open account <RiArrowRightUpLine className="fx-cta-arrow size-3.5" aria-hidden />
          </a>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {parts.map(([l, v, tone], i) => (
          <div key={l} className="grid gap-1.5 rounded-2xl bg-background-secondary-default p-3">
            <div className="flex justify-between text-caption-1-medium"><span className="text-text-secondary">{l}</span><span className="text-text-primary tabular-nums">{v}</span></div>
            <span className="block h-1.5 overflow-hidden rounded-full bg-chart-track">
              <span className="fx-bar block h-full rounded-full" style={{ ...vars({ "--i": i }), width: `${v}%`, background: chart(tone) }} />
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-caption-1-medium text-text-tertiary">
        <RiUserLine className="size-4" aria-hidden /> CSM: Livia Saris
        <RiShoppingCartLine className="ms-auto size-4" aria-hidden /> Renews Mar 2027
      </div>
    </FxCard>
  );
}
