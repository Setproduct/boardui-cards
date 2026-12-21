"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { RiArrowLeftRightLine } from "@/components/foundations/icons/remix/RiArrowLeftRightLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiDeleteBack2Line } from "@/components/foundations/icons/remix/RiDeleteBack2Line";
import { RiFileCopyLine } from "@/components/foundations/icons/remix/RiFileCopyLine";
import { RiGiftLine } from "@/components/foundations/icons/remix/RiGiftLine";
import { RiMapPin2Fill } from "@/components/foundations/icons/remix/RiMapPin2Fill";
import { RiPlaneLine } from "@/components/foundations/icons/remix/RiPlaneLine";
import { RiQrScan2Line } from "@/components/foundations/icons/remix/RiQrScan2Line";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiSendPlaneFill } from "@/components/foundations/icons/remix/RiSendPlaneFill";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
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
  Odometer,
  Seg,
  Shot,
  money,
  vars,
} from "@/components/application/finance/fin-kit";
import { Img } from "@/components/foundations/image/img";

/* 20 — Transaction feed. Grouped by day; rows slide in (overlapping action). */
const FEED = [
  { day: "Today", rows: [
    { m: "Blue Bottle", c: "Coffee", v: -6.4, t: 7 },
    { m: "Salary · Northwind", c: "Income", v: 4200, t: 1 },
    { m: "Uber", c: "Transport", v: -18.2, t: 5 },
  ] },
  { day: "Yesterday", rows: [
    { m: "Whole Foods", c: "Groceries", v: -84.15, t: 3 },
    { m: "Livia Saris", c: "Dinner split", v: 32, t: 6 },
  ] },
];

export function TransactionFeed() {
  let i = 0;
  return (
    <FxCard label="Recent transactions" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Activity</p>
        <Button variant="ghost" size="xs" trailingIcon={RiArrowRightSLine}>All</Button>
      </div>
      {FEED.map((g) => (
        <div key={g.day} className="mt-3">
          <Eyebrow>{g.day}</Eyebrow>
          <ul className="fx-stagger mt-1 flex flex-col" role="list">
            {g.rows.map((r) => (
              <li key={r.m} className="flex items-center gap-3 py-2" style={vars({ "--i": i++ })}>
                <Mono label={r.m.slice(0, 1)} tone={r.t} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-body-medium text-text-primary">{r.m}</p>
                  <p className="text-caption-1-regular text-text-tertiary">{r.c}</p>
                </div>
                <p className={cx("text-body-semibold tabular-nums", r.v > 0 ? "text-status-lime-text" : "text-text-primary")}>
                  {r.v > 0 ? "+" : "−"}
                  {money(Math.abs(r.v), { cents: true })}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </FxCard>
  );
}

/* 21 — Receipt · tall. The paper prints in steps (timing), with a torn edge. */
export function ReceiptPrint() {
  const lines = [["Flat white", 4.5], ["Almond croissant", 3.9], ["Oat milk", 0.6]] as const;
  const total = lines.reduce((s, [, v]) => s + v, 0);
  return (
    <FxCard label="Receipt from Ritual Coffee" className="relative flex min-h-[30rem] flex-col justify-end overflow-hidden p-5">
      <Shot slug="receipt-cafe" />
      <div className="fin-veil-t absolute inset-0" />
      <div className="fin-print fin-zigzag relative mx-auto w-full max-w-64 bg-background-primary-default px-5 pb-7 pt-5 shadow-lg">
        <p className="text-center text-caption-1-bold uppercase tracking-widest text-text-primary">Ritual Coffee</p>
        <p className="text-center text-caption-2-regular text-text-tertiary">Dec 2 · 08:14 · ·· 4821</p>
        <dl className="mt-4 flex flex-col gap-1.5 border-t border-dashed border-separator-border pt-3 font-mono text-caption-1-regular text-text-secondary">
          {lines.map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <dt>{k}</dt>
              <dd className="tabular-nums">{v.toFixed(2)}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 flex justify-between border-t border-dashed border-separator-border pt-3 text-body-bold text-text-primary">
          <span>Total</span>
          <span className="tabular-nums">{money(total, { cents: true })}</span>
        </div>
        <p className="mt-3 text-center text-caption-2-medium text-status-lime-text">+ 9 points · 2% back</p>
      </div>
    </FxCard>
  );
}

/* 22 — Swipe to send. Pointer-driven thumb; release springs back unless it hit the end. */
export function SwipeToSend() {
  const track = useRef<HTMLDivElement>(null);
  const start = useRef(0);
  const [x, setX] = useState(0);
  const [drag, setDrag] = useState(false);
  const [sent, setSent] = useState(false);
  const max = () => (track.current ? track.current.clientWidth - 52 : 200);
  const down = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (sent) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = e.clientX - x;
    setDrag(true);
  };
  const move = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    setX(Math.max(0, Math.min(max(), e.clientX - start.current)));
  };
  const up = () => {
    setDrag(false);
    if (x >= max() - 6) {
      setX(max());
      setSent(true);
    } else setX(0);
  };
  const reset = () => {
    setSent(false);
    setX(0);
  };
  return (
    <FxCard label="Send money to Aspen" className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <Img src={AVATARS.aspen} alt="" className="size-11 rounded-full object-cover" />
        <div className="flex-1">
          <p className="text-body-semibold text-text-primary">Aspen Lubin</p>
          <p className="text-caption-1-regular text-text-tertiary">@aspen · Concert tickets</p>
        </div>
        {sent ? <IconButton size="small" icon={RiRefreshLine} aria-label="Reset" onClick={reset} /> : null}
      </div>
      <p className="mt-5 text-center text-display-3-semibold text-text-primary tabular-nums">$128.00</p>
      <div ref={track} className="relative mt-5 h-[3.25rem] overflow-hidden rounded-full bg-background-secondary-default p-1">
        <div className="absolute inset-y-0 start-0 rounded-full bg-accent-100" style={{ width: x + 52 }} aria-hidden />
        <p className={cx("pointer-events-none absolute inset-0 grid place-items-center text-body-medium transition-opacity", x > 30 && !sent ? "opacity-0" : "opacity-100", sent ? "text-accent-700" : "text-text-tertiary")}>
          {sent ? "Sent · arrives instantly" : "Swipe to send"}
        </p>
        <button
          type="button"
          aria-label={sent ? "Sent" : "Send $128 to Aspen"}
          data-dragging={drag}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !sent) {
              e.preventDefault();
              setX(max());
              setSent(true);
            }
          }}
          className={cx("fin-thumb relative grid size-11 touch-none cursor-grab place-items-center rounded-full bg-accent-500 text-text-white shadow-md active:cursor-grabbing", FOCUS)}
          style={{ transform: `translateX(${x}px)` }}
        >
          {sent ? <RiCheckLine className="fin-pop size-5" /> : <RiArrowRightLine className="size-5" />}
        </button>
      </div>
    </FxCard>
  );
}

/* 23 — Split the bill · 4:5. Change the head count and the share rolls. */
export function SplitBill() {
  const [n, setN] = useState<"2" | "3" | "4">("4");
  const share = 186.4 / Number(n);
  const people = [AVATARS.livia, AVATARS.michael, AVATARS.kianna, AVATARS.john].slice(0, Number(n));
  return (
    <FxCard label="Split the bill" className="fx-fan-host flex flex-col">
      <Media slug="split-bill" ratio="4/3">
        <div className="fin-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3 flex items-end justify-between">
          <div>
            <Eyebrow>Osteria Mozza</Eyebrow>
            <p className="text-title-2-semibold text-text-primary tabular-nums">$186.40</p>
          </div>
          <Faces people={people} size="size-8" />
        </div>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <Seg label="People" value={n} onChange={setN} options={[["2", "2 people"], ["3", "3 people"], ["4", "4 people"]]} />
        <div className="flex items-baseline justify-between">
          <p className="text-body-medium text-text-secondary">Each pays</p>
          <Odometer value={money(share, { cents: true })} className="text-title-1-semibold text-text-primary" />
        </div>
        <Button variant="primary" size="small" leadingIcon={RiSendPlaneFill}>Request from {Number(n) - 1}</Button>
      </div>
    </FxCard>
  );
}

/* 24 — Exchange. The swap arrow rotates on a spring; the pair trades places. */
export function ExchangeSwap() {
  const [flip, setFlip] = useState(false);
  const pair = flip ? (["EUR", 920, "USD", 1000] as const) : (["USD", 1000, "EUR", 920] as const);
  return (
    <FxCard label="Currency exchange" className="flex flex-col gap-2 p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Exchange</p>
        <Chip color="lime" variant="caption">No fee to $5k</Chip>
      </div>
      <div className="relative mt-2 flex flex-col gap-1.5">
        {[0, 1].map((side) => (
          <div key={`${side}-${pair[side * 2]}`} className="fin-tick flex items-center justify-between rounded-2xl bg-background-secondary-default px-4 py-3.5">
            <div>
              <p className="text-caption-1-medium text-text-tertiary">{side ? "You get" : "You send"}</p>
              <p className="text-title-2-semibold text-text-primary tabular-nums">{money(pair[side * 2 + 1] as number, { currency: pair[side * 2] as string, cents: true })}</p>
            </div>
            <span className="rounded-full bg-background-primary-default px-3 py-1 text-body-2-semibold text-text-primary">{pair[side * 2]}</span>
          </div>
        ))}
        <button
          type="button"
          aria-label="Swap currencies"
          data-flipped={flip}
          onClick={() => setFlip((v) => !v)}
          className={cx("fin-swap absolute start-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-4 border-background-primary-default bg-accent-500 text-text-white", FOCUS)}
        >
          <RiArrowLeftRightLine className="size-4 rotate-90" />
        </button>
      </div>
      <p className="text-caption-1-regular text-text-tertiary">1 USD = 0.9200 EUR · rate locked for 30s</p>
    </FxCard>
  );
}

/* 25 — QR pay · 1:1. A scan line sweeps (secondary action) over the photo. */
export function QrPay() {
  return (
    <FxCard label="Scan to pay" className="relative aspect-square">
      <Shot slug="qr-payment" />
      <div className="absolute inset-[18%] rounded-3xl border-2 border-dashed border-background-primary-default">
        <span className="fin-scan absolute inset-x-3 h-0.5 rounded-full bg-accent-400 shadow-[0_0_12px_var(--color-accent-400)]" aria-hidden />
      </div>
      <div className="fx-glass-solid absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl p-3">
        <span className="grid size-9 place-items-center rounded-xl bg-accent-500 text-text-white"><RiQrScan2Line className="size-5" /></span>
        <div className="flex-1">
          <p className="text-body-semibold text-text-primary">Point at any QR</p>
          <p className="text-caption-1-regular text-text-tertiary">Works at 2M+ shops</p>
        </div>
      </div>
    </FxCard>
  );
}

/* 26 — Tap to pay. Contactless rings breathe out of phase until the tap lands. */
export function TapToPay() {
  const [paid, setPaid] = useState(false);
  return (
    <FxCard label="Tap to pay" className="flex flex-col items-center p-6 text-center">
      <Eyebrow>Hold near reader</Eyebrow>
      <button
        type="button"
        onClick={() => setPaid((v) => !v)}
        aria-label={paid ? "Paid. Tap to reset" : "Simulate tap"}
        className={cx("relative my-6 grid size-28 cursor-pointer place-items-center rounded-full", FOCUS, paid ? "text-status-lime-text" : "text-accent-400")}
      >
        {!paid ? (
          <span className="fin-nfc absolute inset-0" aria-hidden>
            {[0, 1, 2].map((i) => <span key={i} style={vars({ "--i": i })} />)}
          </span>
        ) : null}
        <span className={cx("relative grid size-20 place-items-center rounded-full", paid ? "fin-pop bg-status-lime-background" : "bg-accent-50")}>
          {paid ? <RiCheckLine className="size-9" /> : <Plastic />}
        </span>
      </button>
      <p className="text-title-2-semibold text-text-primary tabular-nums">$24.90</p>
      <p className="mt-1 text-body-2-regular text-text-secondary">{paid ? "Paid at Sweetgreen" : "Sweetgreen · Union Sq"}</p>
    </FxCard>
  );
}
function Plastic() {
  return <span className="block h-7 w-11 rounded-md bg-gradient-to-br from-accent-400 to-accent-700" aria-hidden />;
}

/* 27 — Phone pay · 9:16. A full-height story card, the amount on frosted glass. */
export function PhonePay() {
  return (
    <FxCard label="Pay with your phone" className="relative aspect-[9/16] max-h-[36rem]">
      <Shot slug="phone-pay" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3">
        <Chip color="soft" variant="caption" className="self-start">Wallet · ready</Chip>
        <p className="text-title-1-semibold text-text-primary text-balance">Leave the card at home.</p>
        <p className="text-body-regular text-text-secondary">Double-press, glance, pay. Every tap is tokenised.</p>
        <Button variant="primary" size="small" className="fx-cta" trailingIcon={RiArrowRightLine}>Add to Wallet</Button>
      </div>
    </FxCard>
  );
}

/* 28 — Transfer tracker · 21:9 strip. A plane rides the route to its step. */
const LEGS = ["Sent", "Converted", "In transit", "Delivered"];
export function TransferTracker() {
  const [step, setStep] = useState(2);
  const pct = (step / (LEGS.length - 1)) * 100;
  return (
    <FxCard label="International transfer tracker" className="relative grid min-h-60 overflow-hidden md:grid-cols-[2fr_3fr]">
      <div className="relative min-h-40">
        <Shot slug="transfer-flight" />
      </div>
      <div className="flex flex-col justify-between gap-5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow>To Lisbon · €2,400.00</Eyebrow>
            <p className="mt-1 text-title-2-semibold text-text-primary">{step === 3 ? "Delivered to Marta" : "Arrives by 4 pm today"}</p>
          </div>
          <Button variant="secondary" size="xs" onClick={() => setStep((s) => (s + 1) % LEGS.length)}>Next step</Button>
        </div>
        <div>
          {/* The four labels are equal columns, so their centres sit at 12.5 / 37.5 /
              62.5 / 87.5% of the row, while a step knob walks 0 / 33.3 / 66.7 / 100%.
              Those two ladders only agree if the rail is inset by half a column on
              each side: then its ends are under the first and last label, and the
              knob lands on a label centre instead of 14px off it. The old `mx-2`
              was a fixed 8px that matched nothing — the labels had no inset at all,
              which is why the plane drifted a little further from its word at every
              step. `insetInlineStart` and the RTL-mirrored nudge keep the walk going
              the way the labels read. */}
          <div className="relative mx-[12.5%] h-1 rounded-full bg-chart-track">
            <div className="absolute inset-y-0 start-0 rounded-full bg-accent-500 transition-[width] duration-700 ease-[var(--fx-in-out)]" style={{ width: `${pct}%` }} />
            <span className="absolute top-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent-500 text-text-white shadow-md transition-[inset-inline-start] duration-700 ease-[var(--fx-in-out)] rtl:translate-x-1/2" style={{ insetInlineStart: `${pct}%` }} aria-hidden>
              <RiPlaneLine className="size-4 rotate-45 rtl:-scale-x-100" />
            </span>
          </div>
          {/* `caption-2` rather than `caption-1`: at 320 the four cells are 61px wide
              and «Converted» sets 61.4px in caption-1, so the words touched — 5.1px
              between «Converted» and «In transit», and «Converted» was already wider
              than its own column. The smaller step of the same scale buys 9.2px and
              keeps every glyph inside its cell, with every centre still on its knob. */}
          <ol className="mt-5 grid grid-cols-4 text-center text-caption-2-medium">
            {LEGS.map((l, i) => (
              <li key={l} className={cx(i <= step ? "text-text-primary" : "text-text-tertiary")} aria-current={i === step ? "step" : undefined}>
                {l}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </FxCard>
  );
}

/* 29 — Request money keypad. Each key press pops the digit (squash & stretch). */
export function RequestKeypad() {
  const [v, setV] = useState("42");
  const press = (k: string) => setV((s) => (k === "del" ? s.slice(0, -1) : s.length >= 5 ? s : s === "0" ? k : s + k));
  return (
    <FxCard label="Request money" className="flex flex-col p-5">
      <div className="flex items-center gap-2">
        <Img src={AVATARS.michael} alt="" className="size-7 rounded-full object-cover" />
        <p className="text-body-2-medium text-text-secondary">Request from Michael</p>
      </div>
      <p className="my-4 text-center text-display-2-semibold text-text-primary tabular-nums" aria-live="polite">
        ${v || "0"}
      </p>
      <div className="grid grid-cols-3 gap-1.5">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map((k) =>
          k ? (
            <button
              key={k}
              type="button"
              aria-label={k === "del" ? "Delete" : k}
              onClick={() => press(k)}
              className={cx("grid h-11 cursor-pointer place-items-center rounded-xl text-title-3-medium text-text-primary transition-[transform,background-color] duration-150 hover:bg-background-secondary-default active:scale-90", FOCUS)}
            >
              {k === "del" ? <RiDeleteBack2Line className="size-5" /> : k}
            </button>
          ) : (
            <span key="blank" />
          ),
        )}
      </div>
      <Button variant="primary" size="small" className="mt-3" disabled={!Number(v)}>Request</Button>
    </FxCard>
  );
}

/* 30 — Scheduled payments strip. A week rail; the selected day lifts. */
const WEEK = [
  { d: "Mon", n: 2, items: [] as string[] },
  { d: "Tue", n: 3, items: ["Rent · $2,100"] },
  { d: "Wed", n: 4, items: [] },
  { d: "Thu", n: 5, items: ["Gym · $49", "Spotify · $11.99"] },
  { d: "Fri", n: 6, items: ["Payday +$4,200"] },
  { d: "Sat", n: 7, items: [] },
  { d: "Sun", n: 8, items: ["Car loan · $389"] },
];
export function ScheduledWeek() {
  const [sel, setSel] = useState(3);
  return (
    <FxCard label="Scheduled payments this week" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary">Coming up</p>
      <div className="mt-4 grid grid-cols-7 gap-1" role="tablist" aria-label="Days">
        {WEEK.map((w, i) => (
          <button
            key={w.d}
            role="tab"
            aria-selected={sel === i}
            onClick={() => setSel(i)}
            className={cx(
              "flex cursor-pointer flex-col items-center gap-1 rounded-2xl py-2 transition-[transform,background-color] duration-300 ease-[var(--fx-spring)]",
              sel === i ? "-translate-y-1 bg-accent-500 text-text-white" : "text-text-secondary hover:bg-background-secondary-default",
              FOCUS,
            )}
          >
            <span className="text-caption-2-medium">{w.d}</span>
            <span className="text-body-semibold">{w.n}</span>
            <span className={cx("size-1 rounded-full", w.items.length ? (sel === i ? "bg-background-primary-default" : "bg-accent-500") : "bg-transparent")} />
          </button>
        ))}
      </div>
      <ul key={sel} className="fin-tick mt-4 flex min-h-16 flex-col gap-2" role="list">
        {WEEK[sel].items.length ? (
          WEEK[sel].items.map((t) => (
            <li key={t} className="rounded-xl bg-background-secondary-default px-3 py-2 text-body-2-medium text-text-primary">{t}</li>
          ))
        ) : (
          <li className="py-2 text-body-2-regular text-text-tertiary">Nothing leaves your account.</li>
        )}
      </ul>
    </FxCard>
  );
}

/* 31 — Invoice · hold to pay. Anticipation: a slow fill guards a big payment. */
export function InvoiceHold() {
  const [paid, setPaid] = useState(false);
  return (
    <FxCard label="Invoice from Studio Kettle" className="flex flex-col">
      <Media slug="invoice-doc" ratio="16/9">
        {paid ? <span className="fx-stamp absolute end-5 top-5 rotate-[-12deg] rounded-lg border-2 border-status-lime-text px-3 py-1 text-title-3-bold uppercase text-status-lime-text" data-replay="">Paid</span> : null}
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-body-semibold text-text-primary">Studio Kettle</p>
            <p className="text-caption-1-regular text-text-tertiary">INV-2041 · due in 3 days</p>
          </div>
          <p className="text-title-2-semibold text-text-primary tabular-nums">$3,850</p>
        </div>
        <HoldButton onDone={() => setPaid(true)} done="Paid ✓" className="w-full">
          {paid ? "Paid ✓" : "Hold to pay"}
        </HoldButton>
      </div>
    </FxCard>
  );
}

/* 32 — ATM finder. Pins on a dotted map; the nearest pulses. */
const ATMS = [
  { name: "Chase · 5th Ave", dist: "120 m", x: 42, y: 46, free: true },
  { name: "Citi · Bryant Park", dist: "450 m", x: 70, y: 28, free: true },
  { name: "7-Eleven", dist: "600 m", x: 22, y: 70, free: false },
];
export function AtmFinder() {
  const [sel, setSel] = useState(0);
  return (
    <FxCard label="Fee-free ATMs nearby" className="flex flex-col">
      <div className="fx-dotgrid relative h-44 bg-background-secondary-default">
        {ATMS.map((a, i) => (
          <button
            key={a.name}
            type="button"
            aria-label={a.name}
            onClick={() => setSel(i)}
            className={cx("absolute -translate-x-1/2 -translate-y-full cursor-pointer transition-transform duration-300 ease-[var(--fx-spring)]", sel === i ? "scale-125 text-accent-500" : "text-text-tertiary", FOCUS)}
            style={{ left: `${a.x}%`, top: `${a.y}%` }}
          >
            {sel === i ? <span className="fx-pulse absolute start-1/2 top-full size-2 -translate-x-1/2 rounded-full" aria-hidden /> : null}
            <RiMapPin2Fill className="size-7 drop-shadow" />
          </button>
        ))}
        <span role="img" className="absolute start-[48%] top-[60%] size-3 rounded-full border-2 border-background-primary-default bg-status-blue-text" aria-label="You" />
      </div>
      <div className="flex items-center gap-3 p-4">
        <Media slug="atm-light" ratio="1/1" className="w-14 shrink-0 rounded-xl" />
        <div key={sel} className="fin-tick min-w-0 flex-1">
          <p className="truncate text-body-semibold text-text-primary">{ATMS[sel].name}</p>
          <p className="text-caption-1-regular text-text-tertiary">{ATMS[sel].dist} · {ATMS[sel].free ? "No fee" : "$3.50 fee"}</p>
        </div>
        <Button variant="secondary" size="xs">Route</Button>
      </div>
    </FxCard>
  );
}

/* 33 — Payment success. A stamp lands, confetti falls once (exaggeration). */
export function PaymentSuccess() {
  return (
    <FxCard label="Payment sent" className="relative flex flex-col items-center overflow-hidden p-6 text-center">
      {(play) => (
        <>
          <div className="fx-confetti pointer-events-none absolute inset-0" aria-hidden>
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={vars({ left: `${6 + i * 6.5}%`, background: `var(--color-chart-${(i % 6) + 1})`, "--d": `${1400 + (i % 4) * 220}ms`, "--delay": `${500 + (i % 5) * 60}ms` })} />
            ))}
          </div>
          <span className="fx-stamp grid size-16 place-items-center rounded-full bg-status-lime-background text-status-lime-text">
            <RiCheckLine className="size-8" />
          </span>
          <p className="mt-4 text-title-1-semibold text-text-primary">
            <CountUp to={1250} play={play} format={(v) => money(v)} />
          </p>
          <p className="mt-1 text-body-regular text-text-secondary">is on its way to Kianna</p>
          <dl className="mt-5 grid w-full grid-cols-2 gap-2 text-start">
            {[["Arrives", "Instantly"], ["Fee", "$0.00"]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-background-secondary-default px-3 py-2">
                <dt className="text-caption-1-regular text-text-tertiary">{k}</dt>
                <dd className="text-body-semibold text-text-primary">{v}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </FxCard>
  );
}

/* 34 — Declined. Retry shakes the card "no" (exaggeration) and explains why. */
export function PaymentDeclined() {
  const [n, setN] = useState(0);
  return (
    <FxCard label="Payment declined" className="p-5">
      <div key={n} className={cx("flex flex-col gap-4", n > 0 && "fin-shake")}>
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-status-rose-background text-status-rose-text"><RiCloseLine className="size-5" /></span>
          <div>
            <p className="text-body-semibold text-text-primary">Declined at Apple Store</p>
            <p className="text-caption-1-regular text-text-tertiary">$1,299.00 · just now</p>
          </div>
        </div>
        <p className="rounded-xl bg-status-rose-background px-3 py-2 text-body-2-medium text-status-rose-text">
          Over your $1,000 single-purchase limit.{n > 0 ? ` Tried ${n + 1}×.` : ""}
        </p>
        <div className="flex gap-2">
          <Button variant="primary" size="small" className="flex-1">Raise limit</Button>
          <Button variant="secondary" size="small" onClick={() => setN((v) => v + 1)}>Retry</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 35 — Quick send contacts. Picking a face pops it; the amount chips follow. */
const PEOPLE = [
  ["Livia", AVATARS.livia],
  ["Michael", AVATARS.michael],
  ["Kianna", AVATARS.kianna],
  ["John", AVATARS.john],
  ["Maria", AVATARS.maria],
] as const;
export function QuickSend() {
  const [who, setWho] = useState(0);
  const [amt, setAmt] = useState(20);
  return (
    <FxCard label="Quick send" className="flex flex-col gap-4 p-5">
      <p className="text-headline-semibold text-text-primary">Quick send</p>
      <div className="flex justify-between" role="radiogroup" aria-label="Recipient">
        {PEOPLE.map(([name, src], i) => (
          <button key={name} type="button" role="radio" aria-checked={who === i} onClick={() => setWho(i)} className={cx("flex cursor-pointer flex-col items-center gap-1 rounded-xl p-1", FOCUS)}>
            <Img src={src} alt="" data-picked={who === i} className={cx("fx-face size-11 rounded-full object-cover ring-2 ring-offset-2 ring-offset-background-primary-default", who === i ? "ring-accent-500" : "ring-transparent")} />
            <span className={cx("text-caption-1-medium", who === i ? "text-text-primary" : "text-text-tertiary")}>{name}</span>
          </button>
        ))}
      </div>
      <div className="flex gap-1.5">
        {[10, 20, 50, 100].map((a) => (
          <button key={a} type="button" aria-pressed={amt === a} onClick={() => setAmt(a)} className={cx("flex-1 cursor-pointer rounded-full border py-1.5 text-body-2-semibold transition-colors", amt === a ? "border-accent-500 bg-accent-50 text-accent-700" : "border-border-button-default text-text-secondary", FOCUS)}>
            ${a}
          </button>
        ))}
      </div>
      <Button variant="primary" size="small" leadingIcon={RiSendPlaneFill}>Send ${amt} to {PEOPLE[who][0]}</Button>
    </FxCard>
  );
}

/* 36 — Global transfer · 3:4. Fee breakdown that reads like a receipt. */
export function GlobalTransfer() {
  return (
    <FxCard label="Send abroad" className="relative flex aspect-[3/4] flex-col justify-end">
      <Shot slug="globe-money" />
      <div className="fin-veil-b absolute inset-0" />
      <div className="relative flex flex-col gap-3 p-5">
        <Eyebrow>USD → JPY</Eyebrow>
        <p className="text-title-1-semibold text-text-primary">¥148,960 lands in Tokyo</p>
        <dl className="fx-stagger flex flex-col gap-1 text-body-2-regular">
          {[["You send", "$1,000.00"], ["Our fee", "$3.20"], ["Rate", "149.44"], ["Arrives", "In seconds"]].map(([k, v], i) => (
            <div key={k} className="flex justify-between" style={vars({ "--i": i })}>
              <dt className="text-text-secondary">{k}</dt>
              <dd className="text-text-primary tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </FxCard>
  );
}

/* 37 — Gift money envelope. The flap opens on a hinge (arc), the note slides up. */
export function GiftEnvelope() {
  const [open, setOpen] = useState(false);
  return (
    <FxCard label="Gift from Grandma" className="flex flex-col items-center gap-4 p-6">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? "Close envelope" : "Open envelope"} className={cx("relative mt-6 h-32 w-48 cursor-pointer [perspective:600px]", FOCUS)}>
        <div className="absolute inset-0 rounded-xl bg-accent-300" />
        <div data-open={open} className={cx("absolute inset-0", open ? "z-0" : "z-30")}>
          <div className="fin-flap absolute inset-x-0 top-0 h-16 rounded-t-xl bg-accent-400 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
        </div>
        <div className={cx("absolute inset-x-3 bottom-2 z-10 flex h-28 justify-center rounded-lg bg-background-primary-default pt-2 shadow-md transition-transform duration-500 ease-[var(--fx-spring)]", open ? "-translate-y-14 delay-150" : "translate-y-0")}>
          <p className="text-title-2-semibold text-text-primary">$100</p>
        </div>
        <div className="absolute inset-0 z-20 rounded-xl bg-accent-200 [clip-path:polygon(0_0,50%_50%,100%_0,100%_100%,0_100%)]" />
        <RiGiftLine className="absolute bottom-3 start-1/2 z-20 size-5 -translate-x-1/2 text-accent-700" />
      </button>
      <div className="text-center">
        <p className="text-body-semibold text-text-primary">Happy birthday, Mia!</p>
        <p className="text-caption-1-regular text-text-tertiary">From Grandma Ann · tap to open</p>
      </div>
    </FxCard>
  );
}

/* 38 — Payment link. Copy confirms with a pop; the link shows who paid. */
export function PaymentLink() {
  const [copied, setCopied] = useState(false);
  return (
    <FxCard label="Payment link" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Yoga class · $15</p>
        <Chip color="lime" variant="caption">6 paid</Chip>
      </div>
      <div className="flex items-center gap-2 rounded-xl bg-background-secondary-default py-1 pe-1 ps-3">
        <p className="min-w-0 flex-1 truncate font-mono text-body-2-regular text-text-secondary" dir="ltr">pay.me/maria/yoga-dec</p>
        <IconButton
          size="small"
          icon={copied ? RiCheckLine : RiFileCopyLine}
          aria-label={copied ? "Copied" : "Copy link"}
          className={copied ? "fin-pop" : undefined}
          onClick={() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          }}
        />
      </div>
      <div className="flex items-center gap-3">
        <Faces people={[AVATARS.ann, AVATARS.aspen, AVATARS.jaydon, AVATARS.livia]} size="size-7" />
        <p className="text-caption-1-medium text-text-tertiary">$90 of $150 collected</p>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-chart-track">
        <div className="fx-bar h-full rounded-full bg-chart-2" style={{ width: "60%" }} />
      </div>
    </FxCard>
  );
}
