"use client";

import { useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCupLine } from "@/components/foundations/icons/remix/RiCupLine";
import { RiRestaurantLine } from "@/components/foundations/icons/remix/RiRestaurantLine";
import { RiShoppingCartLine } from "@/components/foundations/icons/remix/RiShoppingCartLine";
import { RiTaxiLine } from "@/components/foundations/icons/remix/RiTaxiLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  Media,
  Mono,
  Ring,
  Seg,
  Shot,
  money,
  vars,
} from "@/components/application/finance/fin-kit";

/* 77 — Monthly budget hero · 16:9. One ring per category, staggered sweep. */
const CATS = [
  { k: "Groceries", used: 412, cap: 550, t: 1 },
  { k: "Eating out", used: 286, cap: 250, t: 5 },
  { k: "Transport", used: 98, cap: 180, t: 2 },
  { k: "Fun", used: 140, cap: 200, t: 4 },
];
export function BudgetHero() {
  const left = CATS.reduce((s, c) => s + (c.cap - c.used), 0);
  return (
    <FxCard label="November budget" className="relative grid min-h-72 overflow-hidden md:grid-cols-[1.1fr_1fr]">
      {(play) => (
        <>
          <div className="relative min-h-48">
            <Shot slug="notebook-budget" />
          </div>
          <div className="flex flex-col justify-between gap-5 p-6">
            <div>
              <Eyebrow>November · 12 days left</Eyebrow>
              <p className="mt-2 text-display-3-semibold text-text-primary">
                <CountUp to={left} play={play} format={(v) => money(v)} />
              </p>
              <p className="text-body-medium text-text-secondary">left to spend · about $26 a day</p>
            </div>
            <ul className="grid grid-cols-4 gap-2" role="list">
              {CATS.map((c) => (
                <li key={c.k} className="flex flex-col items-center gap-1.5 text-center">
                  <Ring pct={c.used / c.cap} size={60} width={7} stroke={c.used > c.cap ? "stroke-chart-5" : `stroke-chart-${c.t}`}>
                    <span className="text-caption-2-semibold text-text-primary">{Math.round((c.used / c.cap) * 100)}%</span>
                  </Ring>
                  <span className="text-caption-2-medium text-text-tertiary">{c.k}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 78 — Category bars with over-budget flag. Overshoot uses a hatched tail. */
export function CategoryBars() {
  return (
    <FxCard label="Spending by category" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary">By category</p>
      <ul className="mt-4 flex flex-col gap-4" role="list">
        {CATS.map((c, i) => {
          const over = c.used > c.cap;
          return (
            <li key={c.k}>
              <div className="flex justify-between text-body-2-medium">
                <span className="text-text-primary">{c.k}</span>
                <span className={cx("tabular-nums", over ? "text-status-rose-text" : "text-text-tertiary")}>
                  {money(c.used)} / {money(c.cap)}
                </span>
              </div>
              <div className="relative mt-1.5 h-2 rounded-full bg-chart-track">
                <div className="fx-bar absolute inset-y-0 start-0 rounded-full" style={vars({ width: `${Math.min(100, (c.used / c.cap) * 100)}%`, background: `var(--color-chart-${over ? 5 : c.t})`, "--i": i })} />
              </div>
              {over ? <p className="mt-1 text-caption-1-medium text-status-rose-text">{money(c.used - c.cap)} over — trim next week?</p> : null}
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 79 — Daily allowance dial. Today's safe-to-spend with a coffee cup that fills. */
export function SafeToSpend() {
  const [spent, setSpent] = useState(9);
  const daily = 26;
  const pct = Math.min(1, spent / daily);
  return (
    <FxCard label="Safe to spend today" className="flex flex-col items-center gap-4 p-5 text-center">
      <Eyebrow>Safe to spend today</Eyebrow>
      <Ring pct={pct} size={140} width={12} stroke={pct >= 1 ? "stroke-chart-5" : "stroke-chart-1"}>
        <p className="text-title-1-semibold text-text-primary tabular-nums">{money(Math.max(0, daily - spent))}</p>
        <p className="text-caption-1-regular text-text-tertiary">of {money(daily)}</p>
      </Ring>
      <div className="flex gap-1.5">
        {[4.5, 12, 18].map((v) => (
          <Button key={v} variant="secondary" size="xs" onClick={() => setSpent((s) => s + v)}>+{money(v, { cents: v % 1 !== 0 })}</Button>
        ))}
        <Button variant="ghost" size="xs" onClick={() => setSpent(0)}>Reset</Button>
      </div>
    </FxCard>
  );
}

/* 80 — Coffee habit · 1:1. The cost of the habit over a year, in one glance. */
export function CoffeeHabit() {
  const [cups, setCups] = useState(5);
  return (
    <FxCard label="Coffee habit" className="relative flex aspect-square flex-col justify-between overflow-hidden">
      <Shot slug="coffee-budget" />
      <div className="fin-veil-t absolute inset-0" />
      <div className="relative p-5">
        <Eyebrow>The latte line</Eyebrow>
        <p key={cups} className="fin-tick mt-1 text-title-1-semibold text-text-primary tabular-nums">{money(cups * 5.2 * 52)}/yr</p>
      </div>
      <div className="fx-glass-solid relative m-4 flex flex-col gap-2 rounded-2xl p-3">
        <div className="flex items-center justify-between">
          <p className="text-body-2-medium text-text-secondary">Cups a week</p>
          <div className="flex gap-0.5" aria-hidden>
            {Array.from({ length: 10 }, (_, i) => (
              <RiCupLine key={i} className={cx("size-4 transition-[color,transform] duration-200", i < cups ? "scale-100 text-accent-600" : "scale-75 text-foreground-icon-quaternary")} />
            ))}
          </div>
        </div>
        <Slider aria-label="Cups a week" thumbLabel="Cups a week" minValue={0} maxValue={10} value={cups} onChange={setCups} showTooltip={false} />
      </div>
    </FxCard>
  );
}

/* 81 — Subscriptions audit · 9:16. Cancel strikes through and the total drops. */
const SUBS = [
  { n: "Netflix", v: 15.49, t: 5 },
  { n: "Spotify", v: 11.99, t: 1 },
  { n: "iCloud+", v: 2.99, t: 2 },
  { n: "Peloton", v: 44, t: 4 },
  { n: "Duolingo", v: 6.99, t: 7 },
];
export function SubscriptionAudit() {
  const [off, setOff] = useState<Record<string, boolean>>({ Peloton: true });
  const total = SUBS.reduce((s, x) => s + (off[x.n] ? 0 : x.v), 0);
  return (
    <FxCard label="Subscriptions" className="relative flex aspect-[9/16] max-h-[36rem] flex-col overflow-hidden">
      <div className="relative h-2/5 shrink-0">
        <Shot slug="subscription-phone" />
        <div className="fin-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-2">
          <Eyebrow>Subscriptions</Eyebrow>
          <p key={total} className="fin-tick text-title-1-semibold text-text-primary tabular-nums">{money(total, { cents: true })}/mo</p>
        </div>
      </div>
      <ul className="flex flex-1 flex-col justify-evenly px-5 pb-4" role="list">
        {SUBS.map((s) => (
          <li key={s.n} className="fx-check flex items-center gap-3" data-checked={!!off[s.n]}>
            <Mono label={s.n[0]} tone={s.t} className="size-8" />
            <span className={cx("fx-strike flex-1 text-body-medium", off[s.n] ? "text-text-tertiary" : "text-text-primary")}>{s.n}</span>
            <span className="text-body-2-semibold text-text-secondary tabular-nums">${s.v}</span>
            <button type="button" onClick={() => setOff((o) => ({ ...o, [s.n]: !o[s.n] }))} className={cx("cursor-pointer rounded-lg px-2 py-1 text-caption-1-semibold", off[s.n] ? "text-accent-600" : "text-status-rose-text", FOCUS)}>
              {off[s.n] ? "Undo" : "Cancel"}
            </button>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 82 — Spending heat calendar. Days pop in; colour = how much. */
const SPEND_DAYS = [12, 48, 6, 0, 82, 140, 34, 22, 9, 64, 0, 18, 210, 55, 7, 30, 44, 0, 96, 120, 15, 28, 8, 61, 0, 39, 77, 160, 20, 11];
export function SpendCalendar() {
  const [sel, setSel] = useState<number | null>(12);
  const tone = (v: number) => (v === 0 ? 0 : v < 25 ? 15 : v < 60 ? 35 : v < 120 ? 60 : 85);
  return (
    <FxCard label="November spending calendar" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-headline-semibold text-text-primary">November</p>
        <p className="text-caption-1-medium text-text-tertiary">{sel !== null ? `Nov ${sel + 1} · ${money(SPEND_DAYS[sel])}` : "Pick a day"}</p>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {SPEND_DAYS.map((v, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Nov ${i + 1}: ${money(v)}`}
            aria-pressed={sel === i}
            onClick={() => setSel(i)}
            className={cx("animate-cell-pop aspect-square cursor-pointer rounded-md transition-transform duration-200 hover:scale-110", sel === i && "ring-2 ring-text-primary ring-offset-1 ring-offset-background-primary-default", FOCUS)}
            style={{ animationDelay: `${i * 18}ms`, background: v === 0 ? "var(--color-chart-track)" : `color-mix(in srgb, var(--color-chart-4) ${tone(v)}%, var(--color-background-secondary-default))` }}
          />
        ))}
      </div>
      <p className="mt-3 text-caption-1-regular text-text-tertiary">5 no-spend days. Your record is 7.</p>
    </FxCard>
  );
}

/* 83 — Groceries vs last month · photo. Two bars, one verdict. */
export function GroceryCompare() {
  return (
    <FxCard label="Groceries compared with last month" className="flex flex-col">
      <Media slug="groceries" ratio="16/9" />
      <div className="flex flex-col gap-3 p-5">
        <p className="text-body-semibold text-text-primary">Groceries are down 14%</p>
        {[["October", 482, 3], ["November", 412, 1]].map(([k, v, t], i) => (
          <div key={k as string} className="grid grid-cols-[5rem_1fr_3.5rem] items-center gap-3">
            <span className="text-caption-1-medium text-text-tertiary">{k}</span>
            <div className="h-3 overflow-hidden rounded-full bg-chart-track">
              <div className="fx-bar h-full rounded-full" style={vars({ width: `${((v as number) / 500) * 100}%`, background: `var(--color-chart-${t})`, "--i": i })} />
            </div>
            <span className="text-end text-body-2-semibold text-text-primary tabular-nums">${v}</span>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 84 — Envelope budgeting. Drag-free: tap an envelope to move $50 into it. */
export function Envelopes() {
  const [pool, setPool] = useState(400);
  const [env, setEnv] = useState([
    { k: "Holiday gifts", v: 150, goal: 400, t: 5 },
    { k: "Car service", v: 220, goal: 300, t: 2 },
    { k: "Ski trip", v: 600, goal: 1200, t: 6 },
  ]);
  const [bump, setBump] = useState(-1);
  const fund = (i: number) => {
    if (pool < 50) return;
    setPool((p) => p - 50);
    setEnv((e) => e.map((x, j) => (j === i ? { ...x, v: Math.min(x.goal, x.v + 50) } : x)));
    setBump(i);
  };
  return (
    <FxCard label="Envelopes" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Envelopes</p>
        <Chip color="soft" variant="caption">{money(pool)} to assign</Chip>
      </div>
      <ul className="grid grid-cols-3 gap-2" role="list">
        {env.map((e, i) => (
          <li key={e.k}>
            <button type="button" onClick={() => fund(i)} disabled={pool < 50} className={cx("flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border-button-default text-start disabled:cursor-not-allowed", FOCUS)}>
              <div className="relative h-20 bg-background-secondary-default">
                <div key={bump === i ? e.v : undefined} className={cx("fin-liquid absolute inset-x-0 bottom-0", bump === i && "fin-jiggle")} style={{ height: `${(e.v / e.goal) * 100}%`, background: `color-mix(in srgb, var(--color-chart-${e.t}) 55%, transparent)` }} />
              </div>
              <div className="p-2">
                <p className="truncate text-caption-1-semibold text-text-primary">{e.k}</p>
                <p className="text-caption-2-regular text-text-tertiary tabular-nums">{money(e.v)}/{money(e.goal)}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
      <p className="text-caption-1-regular text-text-tertiary">Tap an envelope to move $50 in.</p>
    </FxCard>
  );
}

/* 85 — Bill splitter for housemates. Who owes whom, net. */
export function HousemateLedger() {
  const rows = [
    ["Livia owes you", 64.2, true],
    ["You owe Michael", 18.5, false],
    ["Kianna owes you", 22, true],
  ] as const;
  return (
    <FxCard label="Housemate balances" className="flex flex-col gap-3 p-5">
      <Eyebrow>Flat 4B · settle up</Eyebrow>
      <p className="text-title-2-semibold text-status-lime-text tabular-nums">You’re owed $67.70</p>
      <ul className="fx-stagger flex flex-col gap-1.5" role="list">
        {rows.map(([k, v, inbound], i) => (
          <li key={k} className="flex items-center justify-between rounded-xl bg-background-secondary-default px-3 py-2" style={vars({ "--i": i })}>
            <span className="text-body-2-medium text-text-primary">{k}</span>
            <span className={cx("text-body-2-semibold tabular-nums", inbound ? "text-status-lime-text" : "text-status-rose-text")}>{inbound ? "+" : "−"}${v.toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <Button variant="secondary" size="small">Send reminders</Button>
    </FxCard>
  );
}

/* 86 — Weekly pace line. Actual vs ideal, the gap is shaded. */
export function WeeklyPace() {
  const ideal = [0, 14, 28, 43, 57, 71, 86, 100];
  const actual = [0, 22, 31, 52, 60, 79, 88];
  const pt = (arr: number[]) => arr.map((v, i) => `${(i / 7) * 300},${100 - v * 0.9}`).join(" L");
  return (
    <FxCard label="Spending pace this month" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-headline-semibold text-text-primary">Pace</p>
        <Chip color="orange" variant="caption">2 days ahead</Chip>
      </div>
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-4 h-32 w-full" aria-hidden>
        <path d={`M${pt(ideal)}`} fill="none" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" className="stroke-separator-border" />
        <path d={`M${pt(actual)}`} fill="none" strokeWidth="2.5" strokeLinecap="round" pathLength={1} className="fx-draw stroke-chart-4" style={vars({ "--len": 1, "--to": 0 })} />
      </svg>
      <p className="mt-2 text-caption-1-regular text-text-tertiary">Dashed line is an even spend across the month.</p>
    </FxCard>
  );
}

/* 87 — Merchant top list · rank chips. */
const TOP = [["Whole Foods", 412, 3, RiShoppingCartLine], ["Uber", 186, 2, RiTaxiLine], ["Sweetgreen", 142, 1, RiRestaurantLine], ["Blue Bottle", 96, 7, RiCupLine]] as const;
export function TopMerchants() {
  return (
    <FxCard label="Top merchants" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary">Where it went</p>
      <ol className="fx-stagger mt-3 flex flex-col gap-2" role="list">
        {TOP.map(([n, v, t, Icon], i) => (
          <li key={n} className="flex items-center gap-3" style={vars({ "--i": i })}>
            <span className="w-4 text-caption-1-bold text-text-tertiary">{i + 1}</span>
            <span className="grid size-9 place-items-center rounded-xl" style={{ background: `color-mix(in srgb, var(--color-chart-${t}) 24%, var(--color-background-primary-default))` }}>
              <Icon className="size-4.5 text-text-primary" />
            </span>
            <span className="flex-1 text-body-medium text-text-primary">{n}</span>
            <span className="text-body-semibold text-text-primary tabular-nums">${v}</span>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 88 — Trip budget · 21:9. Expenses in local currency, converted live. */
export function TripBudget() {
  const [cur, setCur] = useState<"USD" | "EUR">("EUR");
  const rate = cur === "EUR" ? 1 : 1.087;
  return (
    <FxCard label="Trip budget: Lisbon" className="relative grid min-h-60 overflow-hidden md:grid-cols-[1.2fr_1fr]">
      <div className="relative min-h-44">
        <Shot slug="expense-travel" />
      </div>
      <div className="flex flex-col justify-between gap-4 p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Eyebrow>Lisbon · 6 days</Eyebrow>
            <p key={cur} className="fin-tick mt-1 text-title-1-semibold text-text-primary tabular-nums">{money(1140 * rate, { currency: cur })}</p>
            <p className="text-caption-1-regular text-text-tertiary">of {money(1600 * rate, { currency: cur })}</p>
          </div>
          <Seg label="Currency" value={cur} onChange={setCur} options={[["EUR", "€"], ["USD", "$"]]} />
        </div>
        <div className="flex h-2.5 overflow-hidden rounded-full bg-chart-track">
          {[[34, 2], [22, 4], [10, 6], [5, 7]].map(([w, t], i) => (
            <div key={i} className="fx-bar h-full" style={vars({ width: `${w}%`, background: `var(--color-chart-${t})`, "--i": i })} />
          ))}
        </div>
        <p className="text-caption-1-medium text-text-secondary">Stay · food · trams · gifts</p>
      </div>
    </FxCard>
  );
}

/* 89 — Savings challenge · 52-week grid. Ticked weeks pop. */
export function WeekChallenge() {
  const [done, setDone] = useState(23);
  return (
    <FxCard label="52-week savings challenge" className="flex flex-col gap-4 p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-headline-semibold text-text-primary">52-week challenge</p>
        <p className="text-body-2-semibold text-text-primary tabular-nums">{money((done * (done + 1)) / 2)}</p>
      </div>
      <div className="grid grid-cols-13 gap-1" style={{ gridTemplateColumns: "repeat(13, minmax(0, 1fr))" }}>
        {Array.from({ length: 52 }, (_, i) => (
          <span key={i} className={cx("aspect-square rounded-[4px] transition-colors duration-300", i < done ? "bg-chart-1" : "bg-chart-track", i === done - 1 && "fin-pop")} />
        ))}
      </div>
      <Button variant="secondary" size="small" leadingIcon={RiAddLine} onClick={() => setDone((d) => Math.min(52, d + 1))} disabled={done >= 52}>
        Save week {Math.min(52, done + 1)} · ${Math.min(52, done + 1)}
      </Button>
    </FxCard>
  );
}

/* 90 — Income vs spend bars, 6 months. Bars rise in pairs (overlapping). */
const SIX = [["Jun", 5.2, 4.1], ["Jul", 5.2, 4.8], ["Aug", 5.4, 3.9], ["Sep", 5.4, 4.4], ["Oct", 5.6, 5.9], ["Nov", 5.6, 4.2]] as const;
export function IncomeVsSpend() {
  return (
    <FxCard label="Income versus spending" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">In vs out</p>
        <div className="flex gap-3 text-caption-1-medium text-text-secondary">
          <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-chart-1" />In</span>
          <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-chart-4" />Out</span>
        </div>
      </div>
      <div className="mt-4 flex h-40 items-end justify-between gap-3">
        {SIX.map(([m, a, b], i) => (
          <div key={m} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex h-32 w-full items-end justify-center gap-1">
              <div className="fx-bar-y w-1/2 max-w-3 rounded-t-sm bg-chart-1" style={vars({ height: `${(a / 6) * 100}%`, "--i": i * 2 })} />
              <div className={cx("fx-bar-y w-1/2 max-w-3 rounded-t-sm", b > a ? "bg-chart-5" : "bg-chart-4")} style={vars({ height: `${(b / 6) * 100}%`, "--i": i * 2 + 1 })} />
            </div>
            <span className="text-caption-2-medium text-text-tertiary">{m}</span>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 91 — Receipt stack · photo. Scan a receipt; it files itself. */
export function ReceiptScan() {
  const [n, setN] = useState(14);
  return (
    <FxCard label="Receipts" className="relative flex min-h-80 flex-col justify-end overflow-hidden">
      <Shot slug="receipt-stack" />
      <div className="fin-veil-b absolute inset-0" />
      <span className="fin-scan pointer-events-none absolute inset-x-6 h-0.5 rounded-full bg-accent-400 shadow-[0_0_14px_var(--color-accent-400)]" aria-hidden />
      <div className="relative flex items-end justify-between gap-3 p-5">
        <div>
          <Eyebrow>Receipts filed</Eyebrow>
          <p key={n} className="fin-tick text-title-1-semibold text-text-primary tabular-nums">{n} this month</p>
        </div>
        <Button variant="primary" size="small" onClick={() => setN((v) => v + 1)}>Scan</Button>
      </div>
    </FxCard>
  );
}

/* 92 — Smart nudge. A single insight card with a stamp. */
export function SmartNudge() {
  return (
    <FxCard label="Spending insight" className="flex flex-col gap-3 bg-accent-50 p-5">
      <span className="fx-stamp self-start rounded-full bg-background-primary-default px-2.5 py-1 text-caption-1-semibold text-accent-700">Insight</span>
      <p className="text-title-3-semibold text-balance text-text-primary">You spend 3× more on Fridays. Most of it after 9 pm.</p>
      <p className="text-body-2-regular text-text-secondary">A $40 Friday cap would save about $1,100 a year.</p>
      <Button variant="ghost" size="xs" className="fx-cta self-start" trailingIcon={RiArrowRightLine}>Set a Friday cap</Button>
    </FxCard>
  );
}

/* 93 — Calculator desk · 3:4. Net-pay calculator after tax. */
export function NetPay() {
  const [gross, setGross] = useState(95000);
  const tax = gross * 0.24;
  const ret = gross * 0.06;
  const net = gross - tax - ret;
  return (
    <FxCard label="Take-home pay calculator" className="flex flex-col">
      <Media slug="calculator-desk" ratio="16/9">
        <div className="fin-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3">
          <Eyebrow>Take-home</Eyebrow>
          <p className="text-display-4-semibold text-text-primary tabular-nums">{money(net / 12)}<span className="text-body-medium text-text-tertiary">/mo</span></p>
        </div>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <Slider aria-label="Salary" thumbLabel="Salary" label="Salary" minValue={30000} maxValue={250000} step={1000} value={gross} onChange={setGross} formatValue={(v) => money(v, { compact: true })} />
        <div className="flex h-2.5 overflow-hidden rounded-full">
          <div className="bg-chart-1 transition-[flex-basis] duration-500" style={{ flexBasis: `${(net / gross) * 100}%` }} />
          <div className="bg-chart-5 transition-[flex-basis] duration-500" style={{ flexBasis: `${(tax / gross) * 100}%` }} />
          <div className="bg-chart-3 transition-[flex-basis] duration-500" style={{ flexBasis: `${(ret / gross) * 100}%` }} />
        </div>
        <p className="text-caption-1-medium text-text-secondary">Yours · tax {money(tax, { compact: true })} · 401(k) {money(ret, { compact: true })}</p>
      </div>
    </FxCard>
  );
}

/* 94 — Scale of balance · 1:1. Needs vs wants vs savings, 50/30/20. */
export function FiftyThirtyTwenty() {
  const parts = [["Needs", 54, 50, 2], ["Wants", 31, 30, 4], ["Savings", 15, 20, 1]] as const;
  return (
    <FxCard label="50/30/20 check" className="relative flex aspect-square flex-col justify-end overflow-hidden">
      <Shot slug="scale-balance" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="relative flex flex-col gap-3 p-5">
        <p className="text-title-3-semibold text-text-primary">50 / 30 / 20 check</p>
        {parts.map(([k, v, goal, t], i) => (
          <div key={k}>
            <div className="flex justify-between text-caption-1-medium">
              <span className="text-text-primary">{k}</span>
              <span className="text-text-tertiary tabular-nums">{v}% · goal {goal}%</span>
            </div>
            <div className="relative mt-1 h-1.5 rounded-full bg-chart-track">
              <div className="fx-bar absolute inset-y-0 start-0 rounded-full" style={vars({ width: `${v * 1.6}%`, background: `var(--color-chart-${t})`, "--i": i })} />
              <span className="absolute -top-1 h-3.5 w-0.5 rounded bg-text-primary" style={{ insetInlineStart: `${goal * 1.6}%` }} aria-hidden />
            </div>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 95 — Month in review · story. Big numbers, stacked, staggered. */
export function MonthInReview() {
  return (
    <FxCard label="October in review" className="flex flex-col gap-4 bg-background-secondary-default p-6">
      {(play) => (
        <>
          <Eyebrow>October, wrapped</Eyebrow>
          <ul className="fx-stagger flex flex-col gap-4" role="list">
            {[
              ["Saved", 1240, "text-status-lime-text"],
              ["Spent", 4620, "text-text-primary"],
              ["Coffee", 96, "text-text-primary"],
            ].map(([k, v, c], i) => (
              <li key={k as string} className="flex items-baseline justify-between border-b border-separator-border pb-3" style={vars({ "--i": i })}>
                <span className="text-body-medium text-text-secondary">{k}</span>
                <span className={cx("text-display-4-semibold", c as string)}>
                  <CountUp to={v as number} play={play} format={(n) => money(n)} />
                </span>
              </li>
            ))}
          </ul>
          <p className="text-body-2-regular text-text-secondary">Your best savings month since March.</p>
        </>
      )}
    </FxCard>
  );
}
