"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { RiAlertLine } from "@/components/foundations/icons/remix/RiAlertLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBankLine } from "@/components/foundations/icons/remix/RiBankLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiFileList3Line } from "@/components/foundations/icons/remix/RiFileList3Line";
import { RiFingerprintLine } from "@/components/foundations/icons/remix/RiFingerprintLine";
import { RiInboxLine } from "@/components/foundations/icons/remix/RiInboxLine";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiShieldCheckLine } from "@/components/foundations/icons/remix/RiShieldCheckLine";
import { RiSmartphoneLine } from "@/components/foundations/icons/remix/RiSmartphoneLine";
import { RiUmbrellaLine } from "@/components/foundations/icons/remix/RiUmbrellaLine";
import { RiWifiOffLine } from "@/components/foundations/icons/remix/RiWifiOffLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Switch } from "@/components/base/switch/switch";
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
  Mono,
  Seg,
  Shot,
  Spark,
  money,
  vars,
} from "@/components/application/finance/fin-kit";
import { Img } from "@/components/foundations/image/img";

/* 96 — Business account hero · 21:9. Revenue this month over the team photo. */
export function BusinessHero() {
  return (
    <FxCard label="Business account" className="relative flex min-h-64 items-end overflow-hidden">
      {(play) => (
        <>
          <Shot slug="business-meeting" />
          <div className="fin-veil-s absolute inset-0" />
          <div className="relative flex w-full max-w-md flex-col gap-4 p-6">
            <Eyebrow>Northwind Studio LLC · Business</Eyebrow>
            <p className="text-display-2-semibold text-text-primary">
              <CountUp to={86240} play={play} format={(v) => money(v)} />
            </p>
            <p className="text-body-medium text-text-secondary">Revenue in November · 41 paid invoices</p>
            <Spark id="fin-biz" data={[40, 46, 44, 52, 58, 55, 63, 70, 68, 78, 86]} fill="var(--color-chart-2)" stroke="stroke-chart-2" className="h-14 w-full" />
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 97 — Payroll run · hold to approve. Faces of the team being paid. */
export function PayrollRun() {
  const [done, setDone] = useState(false);
  return (
    <FxCard label="Payroll run" className="fx-fan-host flex flex-col">
      <Media slug="payroll-team" ratio="16/9">
        {done ? <span className="fx-stamp absolute end-5 top-5 rotate-[-10deg] rounded-lg border-2 border-status-lime-text bg-background-primary-default/80 px-3 py-1 text-title-3-bold uppercase text-status-lime-text" data-replay="">Approved</span> : null}
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-body-semibold text-text-primary">December payroll</p>
            <p className="text-caption-1-regular text-text-tertiary">14 people · pays Dec 15</p>
          </div>
          <Faces people={[AVATARS.jaydon, AVATARS.maria, AVATARS.john, AVATARS.ann]} size="size-7" />
        </div>
        <p className="text-title-1-semibold text-text-primary tabular-nums">$112,480.00</p>
        <HoldButton onDone={() => setDone(true)} className="w-full">{done ? "Approved ✓" : "Hold to approve"}</HoldButton>
      </div>
    </FxCard>
  );
}

/* 98 — Expense approvals queue. Approve slides the row out to the right. */
const CLAIMS = [
  { id: 1, who: AVATARS.kianna, n: "Kianna", what: "Client dinner", v: 186.4 },
  { id: 2, who: AVATARS.michael, n: "Michael", what: "Train to Boston", v: 92 },
  { id: 3, who: AVATARS.aspen, n: "Aspen", what: "Figma seats", v: 225 },
];
export function ExpenseQueue() {
  const [gone, setGone] = useState<Record<number, "ok" | "no">>({});
  const left = CLAIMS.filter((c) => !gone[c.id]);
  return (
    <FxCard label="Expense approvals" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">To approve</p>
        <Chip color={left.length ? "orange" : "lime"} variant="caption">{left.length ? `${left.length} waiting` : "All clear"}</Chip>
      </div>
      <ul className="mt-3 flex flex-col gap-2" role="list">
        {CLAIMS.map((c) => (
          <li
            key={c.id}
            className={cx(
              "flex items-center gap-3 rounded-2xl bg-background-secondary-default p-2.5 transition-[translate,opacity] duration-300 ease-[var(--fx-out)]",
              gone[c.id] === "ok" && "pointer-events-none translate-x-8 opacity-0",
              gone[c.id] === "no" && "pointer-events-none -translate-x-8 opacity-0",
            )}
          >
            <Img src={c.who} alt="" className="size-9 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-2-semibold text-text-primary">{c.what}</p>
              <p className="text-caption-1-regular text-text-tertiary">{c.n} · {money(c.v, { cents: true })}</p>
            </div>
            <button type="button" aria-label={`Reject ${c.what}`} onClick={() => setGone((g) => ({ ...g, [c.id]: "no" }))} className={cx("grid size-8 cursor-pointer place-items-center rounded-full text-status-rose-text hover:bg-status-rose-background", FOCUS)}><RiCloseLine className="size-4" /></button>
            <button type="button" aria-label={`Approve ${c.what}`} onClick={() => setGone((g) => ({ ...g, [c.id]: "ok" }))} className={cx("grid size-8 cursor-pointer place-items-center rounded-full bg-status-lime-background text-status-lime-text", FOCUS)}><RiCheckLine className="size-4" /></button>
          </li>
        ))}
      </ul>
      {!left.length ? (
        <Button variant="ghost" size="xs" className="mt-2 self-start" leadingIcon={RiRefreshLine} onClick={() => setGone({})}>Reset demo</Button>
      ) : null}
    </FxCard>
  );
}

/* 99 — Runway. Months of cash left, as a horizon line. */
export function Runway() {
  const [burn, setBurn] = useState<"lean" | "now" | "hire">("now");
  const B = { lean: 48, now: 62, hire: 84 } as const;
  const months = Math.round(1240 / B[burn]);
  return (
    <FxCard label="Startup runway" className="flex flex-col">
      <Media slug="startup-office" ratio="16/7">
        <div className="fin-veil-b absolute inset-0" />
        <p key={burn} className="fin-tick absolute inset-x-5 bottom-3 text-display-4-semibold text-text-primary">{months} months runway</p>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <Seg label="Burn" value={burn} onChange={setBurn} options={[["lean", "Lean"], ["now", "Current"], ["hire", "+3 hires"]]} />
        <div className="grid grid-cols-24 gap-0.5" style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }} aria-hidden>
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className={cx("h-6 rounded-sm transition-colors duration-300", i < months ? (months - i <= 4 ? "bg-chart-4" : "bg-chart-2") : "bg-chart-track")} style={{ transitionDelay: `${i * 15}ms` }} />
          ))}
        </div>
        <p className="text-caption-1-regular text-text-tertiary">$1.24M in the bank · burning ${B[burn]}k a month</p>
      </div>
    </FxCard>
  );
}

/* 100 — Invoice aging. Buckets rise; the 60+ bucket is the one to chase. */
export function InvoiceAging() {
  const B = [["Current", 42, 1], ["1–30", 18, 2], ["31–60", 9, 4], ["60+", 6, 5]] as const;
  return (
    <FxCard label="Receivables aging" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-headline-semibold text-text-primary">Receivables</p>
        <p className="text-body-2-semibold text-text-primary tabular-nums">$75k open</p>
      </div>
      <div className="mt-4 flex h-36 items-end gap-3">
        {B.map(([k, v, t], i) => (
          <div key={k} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="text-caption-1-semibold text-text-primary">${v}k</span>
            <div className="fx-bar-y w-full rounded-t-lg" style={vars({ height: `${(v / 42) * 100}px`, background: `var(--color-chart-${t})`, "--i": i })} />
            <span className="text-caption-2-medium text-text-tertiary">{k}</span>
          </div>
        ))}
      </div>
      <Button variant="secondary" size="small" className="mt-4">Chase 60+ days</Button>
    </FxCard>
  );
}

/* 101 — Tax set-aside. A jar that fills with each payment. */
export function TaxPot() {
  return (
    <FxCard label="Tax pot" className="grid grid-cols-[auto_1fr] items-center gap-5 p-5">
      <div className="relative h-32 w-20 overflow-hidden rounded-b-3xl rounded-t-lg border-2 border-border-button-default text-chart-3">
        <div className="fin-liquid absolute inset-x-0 bottom-0 bg-current opacity-60" style={{ height: "68%" }}>
          <span className="fin-wave text-chart-3" aria-hidden />
        </div>
      </div>
      <div>
        <Eyebrow>Tax pot · Q4</Eyebrow>
        <p className="mt-1 text-title-2-semibold text-text-primary">$8,420 of $12,400</p>
        <p className="mt-1 text-caption-1-regular text-text-tertiary">22% of every incoming payment is set aside automatically.</p>
      </div>
    </FxCard>
  );
}

/* 102 — Audit trail · photo. Timeline of who changed what. */
export function AuditTrail() {
  const EV = [
    ["Maria", "approved payroll", "2m"],
    ["John", "changed card limit to $5k", "1h"],
    ["You", "added Aspen as viewer", "Yesterday"],
  ];
  return (
    <FxCard label="Audit log" className="flex flex-col">
      <Media slug="audit-docs" ratio="16/7" />
      <ol className="fx-stagger relative flex flex-col gap-4 p-5 ps-9" role="list">
        <span className="absolute bottom-6 start-[1.4rem] top-6 w-px bg-separator-border" aria-hidden />
        {EV.map(([w, a, t], i) => (
          <li key={i} className="relative" style={vars({ "--i": i })}>
            <span className="absolute -start-[1.05rem] top-1.5 size-2.5 rounded-full border-2 border-background-primary-default bg-accent-500" aria-hidden />
            <p className="text-body-2-regular text-text-secondary"><span className="text-text-primary">{w}</span> {a}</p>
            <p className="text-caption-1-regular text-text-tertiary">{t}</p>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 103 — Insurance bundle · 4:5 photo. Toggle coverages, premium rolls. */
export function InsuranceBundle() {
  const [s, setS] = useState({ home: true, travel: false, gadget: true });
  const P = { home: 18, travel: 7, gadget: 5 } as const;
  const total = (Object.keys(P) as (keyof typeof P)[]).reduce((a, k) => a + (s[k] ? P[k] : 0), 0);
  return (
    <FxCard label="Insurance bundle" className="flex flex-col">
      <Media slug="insurance-umbrella" ratio="4/3">
        <div className="fin-veil-b absolute inset-0" />
        <p key={total} className="fin-tick absolute inset-x-5 bottom-3 text-title-1-semibold text-text-primary tabular-nums">${total}/mo</p>
      </Media>
      <ul className="flex flex-col divide-y divide-separator-border px-5 pb-2" role="list">
        {(Object.keys(P) as (keyof typeof P)[]).map((k) => (
          <li key={k} className="flex items-center justify-between py-3">
            <span className="flex items-center gap-2 text-body-medium capitalize text-text-primary">
              <RiUmbrellaLine className="size-4 text-foreground-icon-tertiary" />
              {k} <span className="text-caption-1-regular text-text-tertiary">${P[k]}</span>
            </span>
            <Switch isSelected={s[k]} onChange={(v) => setS((p) => ({ ...p, [k]: v }))} aria-label={`${k} cover`} />
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 104 — Claim tracker. Steps light up one after another. */
export function ClaimTracker() {
  const steps = ["Filed", "Photos reviewed", "Approved", "Paid"];
  const at = 2;
  return (
    <FxCard label="Insurance claim status" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-body-semibold text-text-primary">Cracked phone screen</p>
          <p className="text-caption-1-regular text-text-tertiary">Claim #C-88120</p>
        </div>
        <p className="text-title-3-semibold text-text-primary">$240</p>
      </div>
      <ol className="flex flex-col" role="list">
        {steps.map((st, i) => (
          <li key={st} className="flex gap-3" aria-current={i === at ? "step" : undefined}>
            <div className="flex flex-col items-center">
              <span className={cx("fx-stamp grid size-6 place-items-center rounded-full", i <= at ? "bg-accent-500 text-text-white" : "border-2 border-border-button-default")} style={{ animationDelay: `${300 + i * 180}ms` }}>
                {i <= at ? <RiCheckLine className="size-3.5" /> : null}
              </span>
              {i < steps.length - 1 ? <span className={cx("my-0.5 w-0.5 flex-1 min-h-4", i < at ? "bg-accent-500" : "bg-separator-border")} /> : null}
            </div>
            <p className={cx("pb-3 text-body-2-medium", i <= at ? "text-text-primary" : "text-text-tertiary")}>{st}</p>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 105 — Fraud alert · photo. Was this you? Two big answers. */
export function FraudAlert() {
  const [ans, setAns] = useState<"yes" | "no" | null>(null);
  return (
    <FxCard label="Suspicious transaction" className="flex flex-col">
      <Media slug="fraud-alert" ratio="16/8">
        <div className="fin-veil-b absolute inset-0" />
        <Chip color="rose" variant="caption" className="absolute start-4 top-4"><RiAlertLine className="me-1 size-3.5" />Unusual</Chip>
      </Media>
      <div className="flex flex-col gap-3 p-5">
        <p className="text-title-3-semibold text-text-primary">Was this you?</p>
        <p className="text-body-2-regular text-text-secondary">$742.00 at ELECTRO-WORLD · Lagos · 03:12</p>
        {ans ? (
          <p key={ans} className={cx("fin-tick rounded-xl px-3 py-2 text-body-2-medium", ans === "yes" ? "bg-status-lime-background text-status-lime-text" : "bg-status-rose-background text-status-rose-text")}>
            {ans === "yes" ? "Thanks — we’ve marked it safe." : "Card frozen. A new one ships today."}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="danger" size="small" onClick={() => setAns("no")}>No, freeze</Button>
            <Button variant="secondary" size="small" onClick={() => setAns("yes")}>Yes, it was me</Button>
          </div>
        )}
      </div>
    </FxCard>
  );
}

/* 106 — Biometric sign-in · 1:1. Fingerprint fills on hold (anticipation). */
export function BiometricSignIn() {
  const [ok, setOk] = useState(false);
  return (
    <FxCard label="Confirm with fingerprint" className="relative flex aspect-square flex-col items-center justify-end overflow-hidden">
      <Shot slug="biometric-fingerprint" className="opacity-70" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="relative flex flex-col items-center gap-3 p-5 text-center">
        <HoldButton
          onDone={() => setOk(true)}
          ariaLabel={ok ? "Transfer confirmed" : "Hold to confirm $2,000 transfer"}
          className="size-20 rounded-full !p-0"
          fillClassName={ok ? "bg-status-lime-text" : "bg-accent-500"}
        >
          {ok ? <RiCheckLine className="fin-pop size-9" /> : <RiFingerprintLine className="size-9" />}
        </HoldButton>
        <p className="text-body-semibold text-text-primary">{ok ? "Transfer confirmed" : "Hold to confirm $2,000"}</p>
        {ok ? <Button variant="ghost" size="xs" onClick={() => setOk(false)}>Reset</Button> : null}
      </div>
    </FxCard>
  );
}

/* 107 — Security checklist. A score that rises as you tick items. */
export function SecurityChecklist() {
  const ITEMS = ["Two-factor on", "Strong passcode", "Trusted device only", "Login alerts"];
  const [done, setDone] = useState([true, true, false, false]);
  const n = done.filter(Boolean).length;
  return (
    <FxCard label="Security checklist" className="flex flex-col gap-3 p-5">
      <div className="flex items-center gap-3">
        <span className={cx("grid size-11 place-items-center rounded-2xl transition-colors", n === 4 ? "bg-status-lime-background text-status-lime-text" : "bg-status-orange-background text-status-orange-text")}>
          <RiShieldCheckLine key={n} className="fin-pop size-6" />
        </span>
        <div>
          <p className="text-body-semibold text-text-primary">Security {n}/4</p>
          <p className="text-caption-1-regular text-text-tertiary">{n === 4 ? "Locked down." : "Two quick wins left."}</p>
        </div>
      </div>
      <ul className="flex flex-col gap-1.5" role="list">
        {ITEMS.map((t, i) => (
          <li key={t}>
            <button type="button" aria-pressed={done[i]} data-checked={done[i]} onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))} className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 text-start hover:bg-background-secondary-default", FOCUS)}>
              <span className={cx("fx-check-box inline-flex size-5 items-center justify-center rounded-full border", done[i] ? "border-status-lime-text bg-status-lime-text text-text-white" : "border-border-checkbox-default")}>
                <svg viewBox="0 0 16 16" className="size-3" aria-hidden><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" className="fx-check-mark" /></svg>
              </span>
              <span className="text-body-2-medium text-text-primary">{t}</span>
            </button>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 108 — Shield · 3:4 ad. Your money is protected, one sentence. */
export function ShieldAd() {
  return (
    <FxCard label="Deposit protection" className="relative flex aspect-[3/4] flex-col justify-end overflow-hidden">
      <Shot slug="shield-secure" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="relative flex flex-col gap-2 p-5">
        <Eyebrow>FDIC insured</Eyebrow>
        <p className="text-title-1-semibold text-balance text-text-primary">Up to $250,000 protected. Per depositor, per bank.</p>
        <Button variant="ghost" size="xs" className="fx-cta mt-1 self-start" trailingIcon={RiArrowRightLine}>How it works</Button>
      </div>
    </FxCard>
  );
}

/* 109 — Trusted devices. Sign out of one; it slides away. */
export function TrustedDevices() {
  const [list, setList] = useState([
    { id: 1, n: "iPhone 17 Pro", m: "This device · New York" },
    { id: 2, n: "MacBook Air", m: "Safari · 2h ago" },
    { id: 3, n: "Pixel 9", m: "Lisbon · 12 days ago" },
  ]);
  return (
    <FxCard label="Trusted devices" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary">Signed in</p>
      <ul className="mt-2 flex flex-col divide-y divide-separator-border" role="list">
        {list.map((d, i) => (
          <li key={d.id} className="flex items-center gap-3 py-3">
            <span className="grid size-9 place-items-center rounded-xl bg-background-secondary-default"><RiSmartphoneLine className="size-4.5 text-foreground-icon-secondary" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-body-medium text-text-primary">{d.n}</p>
              <p className="truncate text-caption-1-regular text-text-tertiary">{d.m}</p>
            </div>
            {i === 0 ? <Chip color="lime" variant="caption">You</Chip> : <Button variant="ghost" size="xs" onClick={() => setList((l) => l.filter((x) => x.id !== d.id))}>Sign out</Button>}
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 110 — Link a bank. Pick a bank, the connection draws (staging). */
export function LinkBank() {
  const BANKS = [["Chase", 6], ["Wells Fargo", 5], ["Citi", 2], ["Capital One", 4]] as const;
  const [pick, setPick] = useState<string | null>(null);
  return (
    <FxCard label="Link an external bank" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-center gap-3 py-2">
        <span className="grid size-12 place-items-center rounded-2xl bg-accent-500 text-text-white"><RiBankLine className="size-6" /></span>
        <svg viewBox="0 0 80 8" className="h-2 w-20" aria-hidden>
          <line x1="0" y1="4" x2="80" y2="4" strokeWidth="3" strokeDasharray="4 5" strokeLinecap="round" className={cx("transition-colors duration-300", pick ? "stroke-accent-500" : "stroke-separator-border")} />
        </svg>
        <span key={pick} className={cx("grid size-12 place-items-center rounded-2xl border-2 border-dashed border-border-button-default", pick && "fin-pop border-solid")}>
          {pick ? <Mono label={pick.slice(0, 2)} tone={BANKS.find(([b]) => b === pick)?.[1] ?? 1} className="size-10" /> : null}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Bank">
        {BANKS.map(([b]) => (
          <button key={b} type="button" role="radio" aria-checked={pick === b} onClick={() => setPick(b)} className={cx("cursor-pointer rounded-xl border px-3 py-2 text-start text-body-2-medium transition-colors", pick === b ? "border-accent-500 bg-accent-50 text-accent-700" : "border-border-button-default text-text-primary", FOCUS)}>
            {b}
          </button>
        ))}
      </div>
      <Button variant="primary" size="small" disabled={!pick}>{pick ? `Continue to ${pick}` : "Choose your bank"}</Button>
    </FxCard>
  );
}

/* 111 — Empty state: no transactions yet. Coin bobs over an empty tray. */
export function EmptyTransactions() {
  return (
    <FxCard label="No transactions yet" className="flex flex-col items-center gap-3 p-8 text-center">
      <div className="relative grid size-24 place-items-center">
        <span className="fin-bob grid size-12 place-items-center rounded-full bg-status-yellow-background text-title-3-bold text-status-yellow-text">$</span>
        <RiInboxLine className="absolute bottom-0 size-10 text-foreground-icon-quaternary" />
      </div>
      <p className="text-headline-semibold text-text-primary">Nothing here yet</p>
      <p className="max-w-60 text-body-2-regular text-text-secondary">Your first payment will show up the second it clears.</p>
      <Button variant="secondary" size="small">Add money</Button>
    </FxCard>
  );
}

/* 112 — Loading skeleton with real heights, shimmer. */
export function BalanceSkeleton() {
  return (
    <FxCard label="Loading balance" className="flex flex-col gap-4 p-5" >
      <div aria-busy="true" aria-live="polite" className="flex flex-col gap-4">
        <span className="sr-only">Loading</span>
        <div className="bui-skeleton bg-background-tertiary-default h-3 w-24 rounded-full" />
        <div className="bui-skeleton bg-background-tertiary-default h-9 w-44 rounded-lg" />
        <div className="bui-skeleton bg-background-tertiary-default h-20 w-full rounded-xl" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="bui-skeleton bg-background-tertiary-default size-9 rounded-xl" />
            <div className="flex flex-1 flex-col gap-1.5">
              <div className="bui-skeleton bg-background-tertiary-default h-3 w-2/3 rounded-full" />
              <div className="bui-skeleton bg-background-tertiary-default h-2.5 w-1/3 rounded-full" />
            </div>
            <div className="bui-skeleton bg-background-tertiary-default h-3 w-14 rounded-full" />
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 113 — Offline / sync error. Shows the last known number, never a blank. */
export function OfflineBalance() {
  const [busy, setBusy] = useState(false);
  return (
    <FxCard label="Offline balance" className="flex flex-col gap-3 p-5">
      <div className="flex items-center gap-2 rounded-xl bg-status-orange-background px-3 py-2 text-body-2-medium text-status-orange-text">
        <RiWifiOffLine className="size-4" /> Offline · showing 10:42 balance
      </div>
      <p className="text-display-4-semibold text-text-secondary tabular-nums">$6,240.12</p>
      <p className="text-caption-1-regular text-text-tertiary">Pending payments will sync when you reconnect. Nothing is lost.</p>
      <Button
        variant="secondary"
        size="small"
        leadingIcon={RiRefreshLine}
        className={busy ? "[&_svg]:animate-spin" : undefined}
        onClick={() => {
          setBusy(true);
          setTimeout(() => setBusy(false), 1400);
        }}
      >
        {busy ? "Trying…" : "Try again"}
      </Button>
    </FxCard>
  );
}

/* 114 — Statement ready · document. The last card closes the loop. */
export function StatementReady() {
  return (
    <FxCard label="Year-end statement ready" className="relative flex min-h-72 flex-col justify-end overflow-hidden">
      <Shot slug="fountain-pen" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="relative flex flex-col gap-3 p-5">
        <span className="grid size-10 place-items-center rounded-xl bg-background-primary-default shadow-sm"><RiFileList3Line className="size-5 text-foreground-icon-primary" /></span>
        <p className="text-title-2-semibold text-text-primary">Your 2026 tax pack is ready</p>
        <p className="text-body-2-regular text-text-secondary">1099-INT, 1099-DIV and a one-page summary for your accountant.</p>
        <div className="flex gap-2">
          <Button variant="primary" size="small">Download PDF</Button>
          <Button variant="ghost" size="small">Share with accountant</Button>
        </div>
      </div>
    </FxCard>
  );
}
