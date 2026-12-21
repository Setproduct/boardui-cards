"use client";

import { useRef, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiEyeLine } from "@/components/foundations/icons/remix/RiEyeLine";
import { RiEyeOffLine } from "@/components/foundations/icons/remix/RiEyeOffLine";
import { RiFlashlightLine } from "@/components/foundations/icons/remix/RiFlashlightLine";
import { RiGlobalLine } from "@/components/foundations/icons/remix/RiGlobalLine";
import { RiLockLine } from "@/components/foundations/icons/remix/RiLockLine";
import { RiLockUnlockLine } from "@/components/foundations/icons/remix/RiLockUnlockLine";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiShoppingBag3Line } from "@/components/foundations/icons/remix/RiShoppingBag3Line";
import { RiSnowflakeLine } from "@/components/foundations/icons/remix/RiSnowflakeLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { Switch } from "@/components/base/switch/switch";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  Media,
  Mono,
  Plastic,
  Ring,
  Seg,
  Shot,
  money,
  vars,
} from "@/components/application/finance/fin-kit";

/* 39 — Card hero · 16:9. The plastic floats over the photo (slow in / out bob). */
export function CardHero() {
  return (
    <FxCard label="Platinum card" className="relative grid min-h-72 overflow-hidden md:grid-cols-2">
      <Shot slug="card-platinum" />
      <div className="fin-veil-s absolute inset-0" />
      <div className="relative flex flex-col justify-between gap-6 p-6">
        <div>
          <Chip color="soft" variant="caption">Invite only</Chip>
          <p className="mt-3 text-title-1-semibold text-balance text-text-primary">Platinum. 3% back on travel, no FX fee.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="primary" size="small" className="fx-cta" trailingIcon={RiArrowRightLine}>Apply in 4 min</Button>
          <Button variant="ghost" size="small">Compare</Button>
        </div>
      </div>
      <div className="relative hidden place-items-center p-6 md:grid">
        <Plastic className="fin-bob w-64" a="var(--color-accent-300)" b="var(--color-accent-700)" last4="0007" brand="PLATINUM" />
      </div>
    </FxCard>
  );
}

/* 40 — Flip to reveal details. Front shows the plastic; back shows the numbers. */
export function CardFlipDetails() {
  const [flip, setFlip] = useState(false);
  return (
    <FxCard label="Virtual card details" lift={false} className="!overflow-visible !border-0 !bg-transparent">
      <div className="fx-flip aspect-[1.586]" data-flipped={flip}>
        <div className="fx-flip-inner">
          <div className="fx-flip-face">
            <Plastic className="h-full" a="var(--color-chart-2)" b="var(--color-chart-5)" last4="3390" name="Online shopping" brand="VIRTUAL" />
          </div>
          <div className="fx-flip-face fx-flip-back flex flex-col justify-between rounded-2xl bg-background-tertiary-default p-4">
            <div>
              <Eyebrow>Card number</Eyebrow>
              <p className="mt-1 font-mono text-body-semibold tracking-widest text-text-primary" dir="ltr">4929 1102 7731 3390</p>
            </div>
            <div className="flex gap-6">
              <div>
                <Eyebrow>Expires</Eyebrow>
                <p className="font-mono text-body-semibold text-text-primary">09/29</p>
              </div>
              <div>
                <Eyebrow>CVC</Eyebrow>
                <p className="font-mono text-body-semibold text-text-primary">418</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Button variant="secondary" size="small" className="mt-3 w-full" leadingIcon={flip ? RiEyeOffLine : RiEyeLine} onClick={() => setFlip((v) => !v)}>
        {flip ? "Hide details" : "Show details"}
      </Button>
    </FxCard>
  );
}

/* 41 — Freeze card. Frost climbs over the plastic from the top (staging). */
export function FreezeCard() {
  const [frozen, setFrozen] = useState(false);
  return (
    <FxCard label="Freeze card" className="flex flex-col gap-4 p-5">
      <div className="relative" data-frozen={frozen}>
        <Plastic a="var(--color-chart-6)" b="var(--color-chart-1)" last4="4821" />
        <div className="fin-frost pointer-events-none absolute inset-0 grid place-items-center rounded-2xl" aria-hidden>
          <RiSnowflakeLine className="size-10 text-status-blue-text" />
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-body-semibold text-text-primary">{frozen ? "Card frozen" : "Card active"}</p>
          <p className="text-caption-1-regular text-text-tertiary">{frozen ? "Subscriptions still go through" : "Lost it? Freeze, don't cancel"}</p>
        </div>
        <Switch isSelected={frozen} onChange={setFrozen} aria-label="Freeze card" />
      </div>
    </FxCard>
  );
}

/* 42 — Wallet pocket. Cards peek out; hover lifts one (overlapping action). */
const POCKET = [
  { a: "var(--color-chart-3)", b: "var(--color-chart-4)", l: "1204", n: "Travel" },
  { a: "var(--color-accent-400)", b: "var(--color-accent-800)", l: "4821", n: "Everyday" },
  { a: "var(--color-chart-7)", b: "var(--color-chart-2)", l: "7730", n: "Business" },
];
export function WalletPocket() {
  return (
    <FxCard label="Wallet with three cards" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary">Wallet</p>
      <div className="fin-pocket relative mt-4 h-96 overflow-hidden">
        {/* Top 30 = hover lift (22px) + 8px, so a lifted top card stays inside the pocket's clip.
            Step 72 = chip bottom (43px) + lift (22px) + 7px, so a lifted card never reaches the chip above. */}
        {POCKET.map((c, i) => (
          <Plastic key={c.l} a={c.a} b={c.b} last4={c.l} name={c.n} className="absolute inset-x-2" style={{ top: 30 + i * 72 }} />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-32 items-end justify-center rounded-2xl border border-border-button-default bg-background-primary-default pb-3 shadow-[0_-8px_20px_-12px_rgb(0_0_0/0.25)]">
          <p className="text-caption-1-regular text-text-tertiary">Hover a card to pull it out</p>
        </div>
      </div>
    </FxCard>
  );
}

/* 43 — Card stack fan · 1:1. Three plastics fan on hover (arcs). */
export function CardFan() {
  return (
    <FxCard label="Choose your card colour" className="relative grid aspect-square place-items-center overflow-hidden">
      <Shot slug="card-gradient" className="opacity-60" />
      <div className="fin-fan relative h-40 w-56">
        {[["var(--color-chart-5)", "var(--color-chart-3)"], ["var(--color-chart-1)", "var(--color-chart-6)"], ["var(--color-accent-400)", "var(--color-accent-800)"]].map(([a, b], i) => (
          <Plastic key={i} a={a} b={b} className="absolute inset-x-0 top-4" style={vars({ "--i": i })} />
        ))}
      </div>
      <div className="fx-glass-solid absolute inset-x-4 bottom-4 rounded-2xl p-3 text-center">
        <p className="text-body-semibold text-text-primary">Three finishes, one account</p>
      </div>
    </FxCard>
  );
}

/* 44 — Spending limit. Slider sets the cap; the gauge follows on a spring. */
export function SpendLimit() {
  const [limit, setLimit] = useState(1500);
  const used = 640;
  return (
    <FxCard label="Monthly card limit" className="flex flex-col">
      <Media slug="card-limit" ratio="16/7" />
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-baseline justify-between">
          <p className="text-body-medium text-text-secondary">Monthly limit</p>
          <p className="text-title-2-semibold text-text-primary tabular-nums">{money(limit)}</p>
        </div>
        <div className="relative h-2 rounded-full bg-chart-track">
          <div className="absolute inset-y-0 start-0 rounded-full bg-chart-1 transition-[width] duration-500 ease-[var(--fx-spring)]" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} />
        </div>
        <Slider aria-label="Monthly limit" thumbLabel="Monthly limit" minValue={500} maxValue={5000} step={100} value={limit} onChange={setLimit} showTooltip={false} />
        <p className="text-caption-1-regular text-text-tertiary">{money(used)} spent · {money(Math.max(0, limit - used))} left</p>
      </div>
    </FxCard>
  );
}

/* 45 — Card controls list. Toggles with one-line consequences. */
export function CardControls() {
  const [s, setS] = useState({ online: true, abroad: false, atm: true, contactless: true });
  const rows = [
    ["online", "Online payments", RiShoppingBag3Line],
    ["abroad", "Payments abroad", RiGlobalLine],
    ["atm", "ATM withdrawals", RiFlashlightLine],
    ["contactless", "Contactless", RiRefreshLine],
  ] as const;
  return (
    <FxCard label="Card controls" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary">Controls</p>
      <ul className="mt-2 flex flex-col divide-y divide-separator-border" role="list">
        {rows.map(([k, label, Icon]) => (
          <li key={k} className="flex items-center gap-3 py-3">
            <span className={cx("grid size-9 place-items-center rounded-xl transition-colors", s[k] ? "bg-accent-50 text-accent-600" : "bg-background-secondary-default text-foreground-icon-tertiary")}>
              <Icon className="size-4.5" />
            </span>
            <p className="flex-1 text-body-medium text-text-primary">{label}</p>
            <Switch isSelected={s[k]} onChange={(v) => setS((p) => ({ ...p, [k]: v }))} aria-label={label} />
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 46 — Cashback reward · 4:5. Coins arc off the card (arcs, follow-through). */
export function CashbackArc() {
  const [n, setN] = useState(0);
  return (
    <FxCard label="Cashback earned" className="relative flex aspect-[4/5] flex-col justify-end overflow-hidden">
      {(play) => (
        <>
          <Shot slug="card-cashback" />
          <div className="fin-veil-b absolute inset-0" />
          <div key={n} className="pointer-events-none absolute bottom-40 start-1/2" aria-hidden>
            {[-40, -10, 20, 48].map((dx, i) => (
              <span key={i} className="fin-arc grid size-7 place-items-center rounded-full bg-status-yellow-background text-caption-1-bold text-status-yellow-text shadow" style={vars({ "--dx": `${dx}px`, "--i": i })}>$</span>
            ))}
          </div>
          <div className="relative flex flex-col gap-2 p-5">
            <Eyebrow>Cashback this month</Eyebrow>
            <p className="text-display-3-semibold text-text-primary">
              <CountUp to={86.42 * 100} play={play} format={(v) => money(v / 100, { cents: true })} />
            </p>
            <Button variant="secondary" size="small" className="self-start" onClick={() => setN((v) => v + 1)}>Redeem to savings</Button>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 47 — Category multipliers. Bars grow to their multiplier (follow-through). */
const MULT = [["Dining", 4, 4], ["Groceries", 3, 7], ["Travel", 3, 1], ["Everything", 1, 9]] as const;
export function RewardMultipliers() {
  return (
    <FxCard label="Points multipliers" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary">Points per dollar</p>
      <ul className="mt-4 flex flex-col gap-3" role="list">
        {MULT.map(([k, x, t], i) => (
          <li key={k} className="grid grid-cols-[6rem_1fr_2rem] items-center gap-3">
            <span className="text-body-2-medium text-text-secondary">{k}</span>
            <div className="h-6 overflow-hidden rounded-md bg-chart-track">
              <div className="fx-bar h-full rounded-md" style={vars({ width: `${(x / 4) * 100}%`, background: `var(--color-chart-${t})`, "--i": i })} />
            </div>
            <span className="text-end text-body-semibold text-text-primary">{x}×</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 48 — Credit score gauge. The needle swings to the score on a spring. */
export function CreditScoreGauge() {
  const [score, setScore] = useState(612);
  const angle = ((score - 300) / 550) * 180 - 90;
  return (
    <FxCard label={`Credit score ${score}`} className="flex flex-col items-center p-5 text-center">
      {(play) => (
        <>
          <Eyebrow>Credit score</Eyebrow>
          <svg viewBox="0 0 200 112" className="mt-3 w-full max-w-60" aria-hidden>
            {[[0, 5], [1, 4], [2, 7], [3, 1]].map(([i, t]) => {
              const a0 = Math.PI + (i * Math.PI) / 4 + 0.03;
              const a1 = Math.PI + ((i + 1) * Math.PI) / 4 - 0.03;
              return <path key={i} d={`M${100 + 84 * Math.cos(a0)} ${100 + 84 * Math.sin(a0)} A84 84 0 0 1 ${100 + 84 * Math.cos(a1)} ${100 + 84 * Math.sin(a1)}`} fill="none" strokeWidth="14" strokeLinecap="round" style={{ stroke: `var(--color-chart-${t})` }} />;
            })}
            <g className="fin-needle" style={{ transform: `rotate(${play ? angle : -90}deg)`, transformOrigin: "100px 100px" }}>
              <line x1="100" y1="100" x2="100" y2="34" strokeWidth="4" strokeLinecap="round" className="stroke-foreground-icon-primary" />
            </g>
            <circle cx="100" cy="100" r="7" className="fill-foreground-icon-primary" />
          </svg>
          <p className="text-display-3-semibold text-text-primary tabular-nums">{score}</p>
          <p className="text-body-2-medium text-text-secondary">{score >= 740 ? "Excellent" : score >= 670 ? "Good" : "Fair"} · updated today</p>
          <Button variant="ghost" size="xs" className="mt-2" onClick={() => setScore((s) => (s === 612 ? 768 : 612))}>Simulate on-time payments</Button>
        </>
      )}
    </FxCard>
  );
}

/* 49 — Score climb · photo 3:4. The story of the last year as a line. */
export function ScoreJourney() {
  return (
    <FxCard label="Credit score up 84 points" className="relative flex aspect-[3/4] flex-col justify-end">
      <Shot slug="credit-score-up" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="relative p-5">
        <Chip color="lime" variant="caption">+84 in 12 months</Chip>
        <p className="mt-2 text-title-1-semibold text-text-primary">From 640 to 724.</p>
        <p className="text-body-2-regular text-text-secondary">Paying in full 12 months running did most of it.</p>
        <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="mt-3 h-14 w-full" aria-hidden>
          <path d="M0 52 L40 50 L80 44 L120 46 L160 34 L200 28 L240 18 L300 8" fill="none" strokeWidth="3" strokeLinecap="round" pathLength={1} className="fx-draw stroke-chart-1" style={vars({ "--len": 1, "--to": 0 })} />
        </svg>
      </div>
    </FxCard>
  );
}

/* 50 — Utilisation donut. Keep it under 30%: the ring says it before the text. */
export function Utilisation() {
  return (
    <FxCard label="Credit utilisation 22%" className="grid grid-cols-[auto_1fr] items-center gap-5 p-5">
      <Ring pct={0.22} size={112} width={14} stroke="stroke-chart-7">
        <p className="text-title-2-semibold text-text-primary">22%</p>
      </Ring>
      <div>
        <Eyebrow>Utilisation</Eyebrow>
        <p className="mt-1 text-body-semibold text-text-primary">$2,200 of $10,000</p>
        <p className="mt-1 text-caption-1-regular text-text-tertiary">Under 30% keeps your score healthy.</p>
      </div>
    </FxCard>
  );
}

/* 51 — Statement due. A calendar tear-off with the minimum vs full choice. */
export function StatementDue() {
  const [full, setFull] = useState<"full" | "min">("full");
  return (
    <FxCard label="Card statement due" className="flex flex-col gap-4 p-5">
      <div className="flex items-start gap-4">
        <div className="w-16 overflow-hidden rounded-xl border border-border-button-default text-center">
          <p className="bg-status-rose-background py-0.5 text-caption-2-bold uppercase text-status-rose-text">Dec</p>
          <p className="py-1.5 text-title-1-semibold text-text-primary">14</p>
        </div>
        <div>
          <p className="text-body-semibold text-text-primary">Statement balance</p>
          <p className="text-title-1-semibold text-text-primary tabular-nums">$1,846.20</p>
        </div>
      </div>
      <Seg label="Amount" value={full} onChange={setFull} options={[["full", "Pay in full"], ["min", "Minimum $35"]]} />
      <p key={full} className={cx("fin-tick rounded-xl px-3 py-2 text-body-2-medium", full === "full" ? "bg-status-lime-background text-status-lime-text" : "bg-status-orange-background text-status-orange-text")}>
        {full === "full" ? "No interest. Nice." : "≈ $41 interest next month at 26.9% APR"}
      </p>
    </FxCard>
  );
}

/* 52 — Pay over time. Pick a plan; monthly figure rolls. */
const PLANS = { "3": 0, "6": 4.9, "12": 9.9 } as const;
export function PayOverTime() {
  const [m, setM] = useState<keyof typeof PLANS>("6");
  const price = 1299;
  const monthly = (price * (1 + PLANS[m] / 100)) / Number(m);
  return (
    <FxCard label="Split a purchase into instalments" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <Mono label="MB" tone={6} className="size-11" />
        <div className="flex-1">
          <p className="text-body-semibold text-text-primary">MacBook Air</p>
          <p className="text-caption-1-regular text-text-tertiary">Apple Store · Nov 28</p>
        </div>
        <p className="text-body-semibold text-text-primary tabular-nums">$1,299</p>
      </div>
      <Seg label="Months" value={m} onChange={setM} options={[["3", "3 mo"], ["6", "6 mo"], ["12", "12 mo"]]} />
      <div key={m} className="fin-tick flex items-baseline justify-between">
        <p className="text-display-4-semibold text-text-primary tabular-nums">{money(monthly, { cents: true })}<span className="text-body-medium text-text-tertiary">/mo</span></p>
        <p className="text-caption-1-medium text-text-tertiary">{PLANS[m] ? `${PLANS[m]}% fee` : "No fee"}</p>
      </div>
    </FxCard>
  );
}

/* 53 — New virtual card. Each tap deals a fresh card in from the deck (pose to pose). */
export function NewVirtualCard() {
  const [cards, setCards] = useState([{ id: 0, n: "Netflix", t: 3 }]);
  const names = ["Amazon", "Free trial", "Gym", "Travel", "Ads"];
  // id must never repeat: keys derived from list length collide once slice() caps the stack at 3.
  const nextId = useRef(1);
  const add = () =>
    setCards((c) => {
      const id = nextId.current++;
      return [{ id, n: names[(id - 1) % names.length], t: ((id * 2) % 7) + 1 }, ...c].slice(0, 3);
    });
  return (
    <FxCard label="Virtual cards" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Virtual cards</p>
        <IconButton size="small" icon={RiAddLine} aria-label="New virtual card" onClick={add} />
      </div>
      <div className="relative h-52">
        {cards.map((c, i) => (
          <Plastic
            key={c.id}
            a={`var(--color-chart-${c.t})`}
            b="var(--color-accent-900)"
            last4={String(1000 + c.id * 377).slice(-4)}
            name={c.n}
            brand="VIRTUAL"
            className={cx("absolute inset-x-0 transition-transform duration-500 ease-[var(--fx-spring)]", i === 0 && c.id > 0 && "fin-deal")}
            style={{ top: i * 14, transform: `scale(${1 - i * 0.05})`, zIndex: 10 - i }}
          />
        ))}
      </div>
      <p className="text-caption-1-regular text-text-tertiary">One card per merchant. Kill it and the charges stop.</p>
    </FxCard>
  );
}

/* 54 — Travel card · 21:9. A wide banner with three facts. */
export function TravelCardBanner() {
  return (
    <FxCard label="Travel card" className="relative flex min-h-56 items-center overflow-hidden">
      <Shot slug="card-travel" />
      <div className="fin-veil-s absolute inset-0" />
      <div className="relative flex max-w-lg flex-col gap-4 p-6">
        <p className="text-title-1-semibold text-text-primary">Spend in 150 currencies like a local.</p>
        <dl className="fx-stagger grid grid-cols-3 gap-4">
          {[["0%", "FX markup"], ["2", "free ATM/mo"], ["Lounge", "after $5k"]].map(([v, k], i) => (
            <div key={k} style={vars({ "--i": i })}>
              <dd className="text-title-2-semibold text-text-primary">{v}</dd>
              <dt className="text-caption-1-regular text-text-tertiary">{k}</dt>
            </div>
          ))}
        </dl>
      </div>
    </FxCard>
  );
}

/* 55 — Metal card ad · 4:5. Close-up, one sentence, one button. */
export function MetalCardAd() {
  return (
    <FxCard label="Metal card" className="relative flex aspect-[4/5] flex-col justify-between">
      <Shot slug="card-metal-close" />
      <div className="fin-veil-t absolute inset-0" />
      <div className="relative p-5">
        <Eyebrow>Metal · 18 g of stainless steel</Eyebrow>
        <p className="mt-2 text-title-1-semibold text-balance text-text-primary">It sounds different when it hits the table.</p>
      </div>
      <div className="relative p-5">
        <Button variant="primary" size="small" className="fx-cta" trailingIcon={RiArrowRightLine}>Upgrade for $12/mo</Button>
      </div>
    </FxCard>
  );
}

/* 56 — Loan calculator. Two sliders, a monthly figure that rolls. */
export function LoanCalculator() {
  const [amt, setAmt] = useState(24000);
  const [yrs, setYrs] = useState(5);
  const r = 0.069 / 12;
  const n = yrs * 12;
  const pay = (amt * r) / (1 - Math.pow(1 + r, -n));
  return (
    <FxCard label="Car loan calculator" className="flex flex-col">
      <Media slug="car-loan" ratio="16/8">
        <div className="fin-veil-b absolute inset-0" />
        <p className="absolute inset-x-5 bottom-3 text-display-4-semibold text-text-primary tabular-nums">{money(pay)}<span className="text-body-medium text-text-tertiary">/mo</span></p>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        {(
          [
            ["Amount", amt, setAmt, 5000, 60000, 1000, money(amt)],
            ["Term", yrs, setYrs, 1, 7, 1, `${yrs} years`],
          ] as const
        ).map(([label, v, set, min, max, step, shown]) => (
          <div key={label} className="flex flex-col gap-1">
            <p className="flex justify-between text-body-2-medium">
              <span className="text-text-secondary">{label}</span>
              <span className="text-text-primary tabular-nums">{shown}</span>
            </p>
            <Slider aria-label={label} thumbLabel={label} minValue={min} maxValue={max} step={step} value={v} onChange={set} showTooltip={false} />
          </div>
        ))}
        <p className="text-caption-1-regular text-text-tertiary">6.9% APR fixed · total interest {money(pay * n - amt)}</p>
      </div>
    </FxCard>
  );
}

/* 57 — Mortgage progress · photo. Keys and an equity ring. */
export function MortgageEquity() {
  const [locked, setLocked] = useState(true);
  return (
    <FxCard label="Mortgage equity" className="grid overflow-hidden md:grid-cols-2">
      <div className="relative min-h-52">
        <Shot slug="keys-mortgage" />
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between">
          <Eyebrow>12 Elm St · mortgage</Eyebrow>
          <IconButton size="small" icon={locked ? RiLockLine : RiLockUnlockLine} aria-label={locked ? "Rate locked" : "Rate unlocked"} onClick={() => setLocked((v) => !v)} />
        </div>
        <div className="flex items-center gap-4">
          <Ring pct={0.38} size={96} width={10} stroke="stroke-chart-3">
            <p className="text-headline-semibold text-text-primary">38%</p>
          </Ring>
          <div>
            <p className="text-body-semibold text-text-primary">$171k of $450k owned</p>
            <p className="text-caption-1-regular text-text-tertiary">{locked ? "5.1% fixed to 2031" : "Variable · reviews in March"}</p>
          </div>
        </div>
        <Button variant="secondary" size="small">Overpay this month</Button>
      </div>
    </FxCard>
  );
}
