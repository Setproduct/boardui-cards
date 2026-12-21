"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBankLine } from "@/components/foundations/icons/remix/RiBankLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiDownload2Line } from "@/components/foundations/icons/remix/RiDownload2Line";
import { RiEyeLine } from "@/components/foundations/icons/remix/RiEyeLine";
import { RiEyeOffLine } from "@/components/foundations/icons/remix/RiEyeOffLine";
import { RiFileCopyLine } from "@/components/foundations/icons/remix/RiFileCopyLine";
import { RiHandCoinLine } from "@/components/foundations/icons/remix/RiHandCoinLine";
import { RiSafe2Line } from "@/components/foundations/icons/remix/RiSafe2Line";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Delta,
  Eyebrow,
  Faces,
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
  vars,
} from "@/components/application/finance/fin-kit";

/* 01 — Balance hero · 16:9. The number rolls up once, the eye hides it. */
export function BalanceHero() {
  const [hidden, setHidden] = useState(false);
  return (
    <FxCard label="Total balance" className="relative aspect-[16/9] min-h-72">
      {(play) => (
        <>
          <Shot slug="balance-light" />
          <div className="fin-veil-s absolute inset-0" />
          <div className="relative flex h-full max-w-sm flex-col justify-between p-6">
            <div className="flex items-center gap-2">
              <Eyebrow>Total balance · 3 accounts</Eyebrow>
              <IconButton size="small" icon={hidden ? RiEyeOffLine : RiEyeLine} aria-label={hidden ? "Show balance" : "Hide balance"} onClick={() => setHidden((v) => !v)} />
            </div>
            <div>
              <p className="fin-private text-display-2-semibold text-text-primary" data-hidden={hidden}>
                <CountUp to={48210} play={play} format={(v) => money(v)} />
                <span className="text-title-2-medium text-text-tertiary">.64</span>
              </p>
              <p className="mt-1 text-body-medium text-text-secondary">
                <Delta value={6.4} /> since last month
              </p>
              <div className="mt-5 flex gap-2">
                <Button variant="primary" size="small" leadingIcon={RiAddLine}>Add money</Button>
                <Button variant="secondary" size="small">Move</Button>
              </div>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 02 — Accounts stack. Rows slide in one after another (overlapping action). */
const ACCOUNTS = [
  { name: "Everyday", meta: "Checking ·· 4821", value: 6240.12, tone: 6 },
  { name: "Rainy day", meta: "Savings · 4.6% APY", value: 18400, tone: 1 },
  { name: "Joint home", meta: "Shared with Livia", value: 9870.5, tone: 3 },
  { name: "Brokerage", meta: "Invest ·· 0092", value: 13700, tone: 5 },
];

export function AccountsStack() {
  const total = ACCOUNTS.reduce((s, a) => s + a.value, 0);
  return (
    <FxCard label="Accounts" className="flex flex-col">
      <Media slug="wallet-leather" ratio="16/7">
        <div className="fin-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3">
          <Eyebrow>All accounts</Eyebrow>
          <p className="text-title-1-semibold text-text-primary tabular-nums">{money(total, { cents: true })}</p>
        </div>
      </Media>
      <ul className="fx-stagger flex flex-col divide-y divide-separator-border px-5 pb-3" role="list">
        {ACCOUNTS.map((a, i) => (
          <li key={a.name} className="flex items-center gap-3 py-3" style={vars({ "--i": i })}>
            <Mono label={a.name.slice(0, 2)} tone={a.tone} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-semibold text-text-primary">{a.name}</p>
              <p className="truncate text-caption-1-regular text-text-tertiary">{a.meta}</p>
            </div>
            <p className="text-body-semibold text-text-primary tabular-nums">{money(a.value, { cents: true })}</p>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 03 — Net worth area. Range switch redraws the line from the left. */
const NET = {
  "1M": [212, 214, 213, 217, 216, 219, 221, 220, 224, 226],
  "1Y": [168, 172, 175, 171, 180, 186, 190, 188, 199, 207, 215, 226],
  All: [40, 52, 61, 70, 66, 88, 104, 120, 141, 163, 190, 226],
} as const;

export function NetWorth() {
  const [range, setRange] = useState<keyof typeof NET>("1Y");
  const data = [...NET[range]];
  const change = ((data[data.length - 1] - data[0]) / data[0]) * 100;
  return (
    <FxCard label="Net worth" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-body-medium text-text-secondary">Net worth</p>
          <p className="mt-1 text-display-4-semibold text-text-primary tabular-nums">$226,400</p>
          <p className="text-body-2-medium"><Delta value={change} /> <span className="text-text-tertiary">over {range === "All" ? "6 years" : range}</span></p>
        </div>
        <Seg label="Range" value={range} onChange={setRange} options={[["1M", "1M"], ["1Y", "1Y"], ["All", "All"]]} />
      </div>
      <div key={range} data-play="" className="mt-4">
        <Spark data={data} className="h-32 w-full" fill="var(--color-chart-7)" stroke="stroke-chart-7" id={`nw-${range}`} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-background-secondary-default p-3">
          <p className="text-caption-1-medium text-text-tertiary">Assets</p>
          <p className="text-headline-semibold text-text-primary tabular-nums">$312,900</p>
        </div>
        <div className="rounded-xl bg-background-secondary-default p-3">
          <p className="text-caption-1-medium text-text-tertiary">Debts</p>
          <p className="text-headline-semibold text-text-primary tabular-nums">−$86,500</p>
        </div>
      </div>
    </FxCard>
  );
}

/* 04 — Savings jar. Liquid rises on a spring, the surface keeps waving
   (follow-through), the coin squashes as it lands. */
export function SavingsJar() {
  const goal = 2000;
  const [saved, setSaved] = useState(1240);
  const [drop, setDrop] = useState(0);
  const pct = Math.min(1, saved / goal);
  return (
    <FxCard label="Savings jar" className="flex flex-col items-center p-5 text-center">
      <div className="self-stretch text-start">
        <Eyebrow>Jar · New bike</Eyebrow>
        <p className="mt-1 text-title-1-semibold text-text-primary tabular-nums">
          {money(saved)} <span className="text-body-medium text-text-tertiary">of {money(goal)}</span>
        </p>
      </div>
      <div className="relative mt-4 h-44 w-32">
        {drop ? (
          <span key={drop} className="fin-coin absolute start-1/2 top-0 z-10 -ms-3 size-6 rounded-full bg-chart-8 ring-2 ring-chart-8-active" aria-hidden />
        ) : null}
        <div key={`j${drop}`} className={cx("absolute inset-x-0 bottom-0 top-5 overflow-hidden rounded-b-[2.5rem] rounded-t-xl border-2 border-border-button-default bg-background-secondary-default", drop && "fin-jiggle")}>
          <div className="fin-liquid absolute inset-x-0 bottom-0 text-chart-1" style={{ height: `${pct * 100}%`, background: "currentColor" }}>
            <span className="fin-wave" aria-hidden />
          </div>
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-title-2-semibold text-text-primary tabular-nums">{Math.round(pct * 100)}%</span>
        </div>
        <div className="absolute inset-x-3 top-0 h-5 rounded-md bg-background-tertiary-default" />
      </div>
      <Button
        variant="primary"
        size="small"
        className="mt-4 w-full"
        leadingIcon={RiAddLine}
        onClick={() => {
          setDrop((d) => d + 1);
          setTimeout(() => setSaved((s) => Math.min(goal, s + 50)), 360);
        }}
      >
        Add $50
      </Button>
    </FxCard>
  );
}

/* 05 — Goal portrait · 3:4. The photo is the reason; the bar is the plan. */
export function GoalPortrait() {
  return (
    <FxCard label="Goal: Lisbon 2028" className="relative aspect-[3/4]">
      <Shot slug="retirement-light" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <Chip color="cyan" variant="caption">Goal · 62%</Chip>
        <p className="mt-2 text-title-1-semibold text-text-primary">A slower life in Lisbon</p>
        <p className="text-body-regular text-text-secondary">$400/mo keeps you on track for June 2028.</p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-chart-track">
          <div className="fx-bar h-full rounded-full bg-chart-1" style={{ width: "62%" }} />
        </div>
        <div className="mt-1.5 flex justify-between text-caption-1-medium text-text-tertiary tabular-nums">
          <span>$37,200</span>
          <span>$60,000</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 06 — Round-up piggy · 1:1. Tap and a coin falls in; the pig jiggles. */
export function PiggyRoundUp() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(23.4);
  return (
    <FxCard label="Round-ups" className="relative aspect-square">
      <Shot slug="piggy-modern" />
      <div className="fin-veil-t absolute inset-0" />
      {count ? <span key={count} className="fin-coin absolute start-1/2 top-[28%] -ms-4 size-8 rounded-full bg-chart-8 ring-4 ring-chart-8-active" aria-hidden /> : null}
      <div className="relative p-5">
        <Eyebrow>Round-ups this month</Eyebrow>
        <p className="text-display-4-semibold text-text-primary">
          <Odometer value={money(total, { cents: true })} />
        </p>
      </div>
      <div className="absolute inset-x-5 bottom-5">
        <Button
          variant="secondary"
          size="small"
          className="w-full"
          onClick={() => {
            setCount((c) => c + 1);
            setTimeout(() => setTotal((t) => +(t + 0.63).toFixed(2)), 340);
          }}
        >
          Round up $4.37 coffee
        </Button>
      </div>
    </FxCard>
  );
}

/* 07 — High-yield vault · 4:5. A rate as the hero, earnings as proof. */
export function VaultApy() {
  return (
    <FxCard label="High-yield savings" className="relative flex aspect-[4/5] flex-col justify-end">
      {(play) => (
        <>
          <Shot slug="vault-drawers" />
          <div className="fin-veil-b absolute inset-0" />
          <div className="relative p-5">
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-background-primary-default text-foreground-icon-primary shadow-sm">
              <RiSafe2Line className="size-5" aria-hidden />
            </span>
            <p className="mt-3 text-large-title-semibold leading-none text-text-primary">
              <CountUp to={46} play={play} format={(v) => (v / 10).toFixed(1)} />%
            </p>
            <p className="text-body-medium text-text-secondary">APY on every dollar, no minimum</p>
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-background-primary-default p-3 shadow-sm">
              <span className="text-caption-1-medium text-text-tertiary">Earned this year</span>
              <span className="text-headline-semibold text-status-lime-text tabular-nums">+$842.17</span>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 08 — Interest ticker. A live odometer: interest is literally accruing. */
export function InterestTicker() {
  const [cents, setCents] = useState(184213);
  useEffect(() => {
    const id = setInterval(() => setCents((c) => c + 1), 1600);
    return () => clearInterval(id);
  }, []);
  return (
    <FxCard label="Interest accruing" className="flex flex-col gap-3 p-5">
      <div className="flex items-center gap-2">
        <span className="relative flex size-2.5">
          <span className="fx-pulse absolute inset-0 rounded-full text-status-lime-text" />
          <span className="relative size-2.5 rounded-full bg-status-lime-text" />
        </span>
        <p className="text-body-medium text-text-secondary">Accruing right now</p>
      </div>
      <p className="text-display-3-semibold text-text-primary">
        <Odometer value={money(cents / 100, { cents: true })} />
      </p>
      <p className="text-caption-1-regular text-text-tertiary">+$0.01 every 1.6 seconds on $18,400 at 4.6% APY. Paid daily.</p>
    </FxCard>
  );
}

/* 09 — Multi-currency wallet. Pose to pose: the selected balance swaps in. */
const POCKETS = {
  USD: { amount: 6240.12, code: "US", rate: "1.00" },
  EUR: { amount: 3120.5, code: "EU", rate: "0.92" },
  GBP: { amount: 870.0, code: "GB", rate: "0.79" },
  JPY: { amount: 142000, code: "JP", rate: "149.3" },
} as const;

export function MultiCurrency() {
  const [cur, setCur] = useState<keyof typeof POCKETS>("EUR");
  const p = POCKETS[cur];
  return (
    <FxCard label="Currency pockets" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="text-body-medium text-text-secondary">Currency pockets</p>
        <Chip color="soft" variant="caption">4 of 40</Chip>
      </div>
      <div key={cur} className="fin-tick mt-4 flex items-center gap-3">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-background-tertiary-default text-body-bold text-text-primary">{p.code}</span>
        <div>
          <p className="text-display-4-semibold text-text-primary tabular-nums">{money(p.amount, { currency: cur, cents: cur !== "JPY" })}</p>
          <p className="text-caption-1-regular text-text-tertiary">1 USD = {p.rate} {cur}</p>
        </div>
      </div>
      <div className="mt-5">
        <Seg label="Currency" value={cur} onChange={setCur} options={(Object.keys(POCKETS) as (keyof typeof POCKETS)[]).map((k) => [k, k] as const)} />
      </div>
    </FxCard>
  );
}

/* 10 — Kids allowance · 4:5. Chores tick off and the payout grows. */
const CHORES = [
  { label: "Feed Biscuit", pay: 1 },
  { label: "Tidy room", pay: 2 },
  { label: "Read 20 pages", pay: 1.5 },
];

export function KidsAllowance() {
  const [done, setDone] = useState<boolean[]>([true, false, false]);
  const earned = 5 + CHORES.reduce((s, c, i) => s + (done[i] ? c.pay : 0), 0);
  return (
    <FxCard label="Allowance" className="flex flex-col">
      <Media slug="kids-piggy" ratio="4/3">
        <div className="absolute start-4 top-4 rounded-full bg-background-primary-default px-3 py-1 text-caption-1-semibold text-text-primary shadow-sm">Mia · age 9</div>
      </Media>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between">
          <p className="text-body-medium text-text-secondary">Friday payout</p>
          <p key={earned} className="fin-pop text-title-1-semibold text-text-primary tabular-nums">{money(earned, { cents: true })}</p>
        </div>
        <ul className="flex flex-col gap-1.5" role="list">
          {CHORES.map((c, i) => (
            <li key={c.label}>
              <button
                type="button"
                aria-pressed={done[i]}
                onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}
                className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-xl bg-background-secondary-default px-3 py-2 text-start", FOCUS)}
                data-checked={done[i]}
              >
                <span className={cx("fx-check-box inline-flex size-5 items-center justify-center rounded-md border", done[i] ? "border-accent-500 bg-accent-500 text-text-white" : "border-border-checkbox-default")}>
                  <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" className="fx-check-mark" />
                  </svg>
                </span>
                <span className={cx("fx-strike flex-1 text-body-medium", done[i] ? "text-text-tertiary" : "text-text-primary")}>{c.label}</span>
                <span className="text-caption-1-semibold text-text-secondary tabular-nums">+${c.pay}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 11 — Family space · 16:9. Faces fan out on hover (arcs). */
export function FamilySpace() {
  const pots = [
    { label: "Groceries", used: 0.72, tone: 7 },
    { label: "Holiday", used: 0.41, tone: 4 },
    { label: "School", used: 0.9, tone: 3 },
  ];
  return (
    <FxCard label="Family space" className="fx-fan-host relative grid min-h-72 md:grid-cols-2">
      <div className="relative min-h-48">
        <Shot slug="family-finance" />
      </div>
      <div className="flex flex-col justify-between gap-4 p-5">
        <div>
          <div className="flex items-center justify-between">
            <Eyebrow>Family space</Eyebrow>
            <Faces people={[AVATARS.livia, AVATARS.michael, AVATARS.kianna]} size="size-7" />
          </div>
          <p className="mt-2 text-title-2-semibold text-text-primary">$2,340 left for November</p>
        </div>
        <ul className="flex flex-col gap-3" role="list">
          {pots.map((p, i) => (
            <li key={p.label}>
              <div className="flex justify-between text-body-2-medium">
                <span className="text-text-primary">{p.label}</span>
                <span className="text-text-tertiary tabular-nums">{Math.round(p.used * 100)}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-chart-track">
                <div className="fx-bar h-full rounded-full" style={vars({ width: `${p.used * 100}%`, background: `var(--color-chart-${p.tone})`, "--i": i })} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 12 — Emergency fund. Months of runway, not dollars: that is the question. */
export function EmergencyFund() {
  return (
    <FxCard label="Emergency fund" className="grid grid-cols-[1fr_auto] items-center gap-4 p-5">
      <div>
        <Eyebrow>Emergency fund</Eyebrow>
        <p className="mt-2 text-title-1-semibold text-text-primary">4.2 months covered</p>
        <p className="mt-1 text-body-regular text-text-secondary">Six months is the target. Another $5,280 gets you there.</p>
        <Button variant="secondary" size="small" className="mt-4" trailingIcon={RiArrowRightLine}>Set up autosave</Button>
      </div>
      <Ring pct={4.2 / 6} size={128} stroke="stroke-chart-7">
        <p className="text-title-1-semibold text-text-primary tabular-nums">4.2</p>
        <p className="text-caption-2-medium text-text-tertiary">of 6 mo</p>
      </Ring>
    </FxCard>
  );
}

/* 13 — Payday countdown. Anticipation: the dots fill toward the day. */
export function Payday() {
  const days = 14;
  const left = 3;
  return (
    <FxCard label="Payday in 3 days" className="flex flex-col gap-4 p-5">
      <div className="flex items-start gap-4">
        <div className="flex w-14 flex-col items-center overflow-hidden rounded-2xl border border-border-button-default">
          <span className="w-full bg-accent-500 py-0.5 text-center text-caption-2-bold uppercase text-text-white">Dec</span>
          <span className="py-1 text-title-1-semibold text-text-primary">05</span>
        </div>
        <div>
          <p className="text-title-3-semibold text-text-primary">Payday in {left} days</p>
          <p className="text-body-regular text-text-secondary">Northwind Ltd · expected $4,820.00</p>
        </div>
      </div>
      <div className="flex gap-1" aria-hidden>
        {Array.from({ length: days }, (_, i) => (
          <span key={i} className={cx("fx-bar-y h-6 flex-1 rounded-full", i < days - left ? "bg-accent-500" : "bg-chart-track")} style={vars({ "--i": i })} />
        ))}
      </div>
      <p className="text-caption-1-regular text-text-tertiary">Get paid up to 2 days early with direct deposit.</p>
    </FxCard>
  );
}

/* 14 — Round-up feed. Each spare-change chip trails its row (follow-through). */
export function RoundUpFeed() {
  const rows = [
    { m: "Blue Bottle", v: 4.37, r: 0.63, t: 2 },
    { m: "Lyft", v: 12.8, r: 0.2, t: 9 },
    { m: "Whole Foods", v: 46.15, r: 0.85, t: 7 },
    { m: "Spotify", v: 10.99, r: 0.01, t: 5 },
  ];
  return (
    <FxCard label="Spare change" className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-body-medium text-text-secondary">Spare change</p>
        <p className="text-body-semibold text-status-lime-text tabular-nums">+$1.69 saved</p>
      </div>
      <ul className="fx-stagger mt-3 flex flex-col gap-2" role="list">
        {rows.map((r, i) => (
          <li key={r.m} className="flex items-center gap-3" style={vars({ "--i": i })}>
            <Mono label={r.m[0]} tone={r.t} />
            <span className="flex-1 text-body-medium text-text-primary">{r.m}</span>
            <span className="text-body-2-medium text-text-tertiary tabular-nums">{money(r.v, { cents: true })}</span>
            <Chip color="lime" variant="caption" className="tabular-nums">+{r.r.toFixed(2)}</Chip>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 15 — Account details. Copy confirms with a squash, not a toast. */
export function AccountDetails() {
  const [copied, setCopied] = useState<string | null>(null);
  const rows = [
    ["Account holder", "Alex Morgan"],
    ["Routing", "021 000 021"],
    ["Account", "8830 2291 4821"],
    ["SWIFT", "NWBKUS33"],
  ];
  return (
    <FxCard label="Account details" className="flex flex-col">
      <Media slug="fountain-pen" ratio="3/1" />
      <dl className="flex flex-col divide-y divide-separator-border px-5 py-2">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-body-2-medium text-text-tertiary">{k}</dt>
            <dd className="flex items-center gap-1.5">
              <span className="text-body-semibold text-text-primary tabular-nums" dir="ltr">{v}</span>
              <button
                type="button"
                aria-label={`Copy ${k}`}
                onClick={() => {
                  navigator.clipboard?.writeText(v).catch(() => {});
                  setCopied(k);
                  setTimeout(() => setCopied(null), 1400);
                }}
                className={cx("inline-flex size-7 cursor-pointer items-center justify-center rounded-lg text-foreground-icon-tertiary hover:bg-background-secondary-hover", FOCUS)}
              >
                {copied === k ? <RiCheckLine className="fin-pop size-4 text-status-lime-text" aria-hidden /> : <RiFileCopyLine className="size-4" aria-hidden />}
              </button>
            </dd>
          </div>
        ))}
      </dl>
    </FxCard>
  );
}

/* 16 — Statements. A month grid; downloading fills the tile, then ticks. */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function Statements() {
  const [state, setState] = useState<Record<number, "loading" | "done">>({});
  return (
    <FxCard label="Statements" className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Statements · 2026</p>
        <span className="text-caption-1-medium text-text-tertiary">PDF</span>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {MONTHS.map((m, i) => {
          const s = state[i];
          const future = i > 10;
          return (
            <button
              key={m}
              type="button"
              disabled={future}
              onClick={() => {
                setState((st) => ({ ...st, [i]: "loading" }));
                setTimeout(() => setState((st) => ({ ...st, [i]: "done" })), 900);
              }}
              className={cx(
                "relative flex h-14 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-border-button-default text-body-2-medium text-text-primary transition-transform duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:text-text-disabled",
                FOCUS,
              )}
            >
              {s === "loading" ? <span className="fx-bar absolute inset-0 bg-background-tertiary-default" style={{ animationDuration: "900ms" }} aria-hidden /> : null}
              <span className="relative">{m}</span>
              <span className="relative text-foreground-icon-tertiary">
                {s === "done" ? <RiCheckLine className="fin-pop size-3.5 text-status-lime-text" aria-hidden /> : <RiDownload2Line className="size-3.5" aria-hidden />}
              </span>
            </button>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 17 — Balance calendar. Each day pops in out of order (staggered timing). */
export function BalanceCalendar() {
  const level = (d: number) => Math.max(0, Math.min(4, Math.round(2 + Math.sin(d / 2.3) * 1.6 + ((d * 7) % 3) * 0.3 - (d > 24 ? 1 : 0))));
  return (
    <FxCard label="Daily balance" className="p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-headline-semibold text-text-primary">November balance</p>
        <p className="text-caption-1-medium text-text-tertiary">low → high</p>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className="text-center text-caption-2-medium text-text-tertiary">{d}</span>
        ))}
        {Array.from({ length: 30 }, (_, d) => (
          <span
            key={d}
            className="animate-cell-pop flex aspect-square items-center justify-center rounded-md text-caption-2-medium text-text-primary"
            style={{
              animationDelay: `${((d * 37) % 30) * 22}ms`,
              background: `color-mix(in srgb, var(--color-chart-1) ${12 + level(d) * 20}%, var(--color-background-secondary-default))`,
            }}
          >
            {d + 1}
          </span>
        ))}
      </div>
    </FxCard>
  );
}

/* 18 — Cash flow balance · photo + tug. In and out pull against each other. */
export function CashflowScale() {
  const inflow = 6420;
  const outflow = 4980;
  const pct = (inflow / (inflow + outflow)) * 100;
  return (
    <FxCard label="Cash flow" className="flex flex-col">
      <Media slug="scale-balance" ratio="16/9">
        <div className="fin-veil-b absolute inset-0" />
        <p className="absolute inset-x-5 bottom-3 text-title-2-semibold text-text-primary">You kept $1,440 in November</p>
      </Media>
      <div className="p-5">
        <div className="flex h-3 overflow-hidden rounded-full">
          <div className="fx-bar bg-chart-7" style={{ width: `${pct}%` }} />
          <div className="fx-bar flex-1 bg-chart-3 !origin-right" />
        </div>
        <div className="mt-3 flex justify-between">
          <div>
            <p className="text-caption-1-medium text-text-tertiary">Money in</p>
            <p className="text-headline-semibold text-text-primary tabular-nums">{money(inflow)}</p>
          </div>
          <div className="text-end">
            <p className="text-caption-1-medium text-text-tertiary">Money out</p>
            <p className="text-headline-semibold text-text-primary tabular-nums">{money(outflow)}</p>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 19 — Open an account · ad. Anticipation on the CTA arrow.

   `aspect-[3/4]` used to pin the height at 351px in a 1440 grid column while
   the four-step column needs 480px, so step three, the CTA and the FDIC line
   were clipped away by `.fx-card { overflow: hidden }`. A minimum height keeps
   the portrait proportion on a wide column and lets the box grow when the
   content needs it. */
export function OpenAccount() {
  const steps = ["Your name and email", "Verify with a selfie", "Fund with any card"];
  return (
    <FxCard label="Open an account" className="relative flex min-h-[31rem] flex-col">
      <Shot slug="notebook-budget" />
      <div className="fin-veil-t absolute inset-0" />
      <div className="relative p-6">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent-500 text-text-white">
          <RiBankLine className="size-5" aria-hidden />
        </span>
        <p className="mt-4 text-display-4-semibold text-text-primary">Open an account in four minutes.</p>
      </div>
      <div className="relative mt-auto flex flex-col gap-3 p-6">
        <ol className="fx-stagger flex flex-col gap-1.5" role="list">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-2 rounded-xl bg-background-primary-default/90 px-3 py-2 shadow-sm" style={vars({ "--i": i })}>
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-background-tertiary-default text-caption-2-bold text-text-secondary">{i + 1}</span>
              <span className="text-body-2-medium text-text-primary">{s}</span>
            </li>
          ))}
        </ol>
        <Button variant="primary" size="medium" className="fx-cta w-full" trailingIcon={RiArrowRightLine}>
          Get started
        </Button>
        <p className="flex items-center justify-center gap-1 text-caption-1-medium text-text-secondary">
          <RiHandCoinLine className="size-3.5" aria-hidden /> FDIC insured up to $250,000
        </p>
      </div>
    </FxCard>
  );
}
