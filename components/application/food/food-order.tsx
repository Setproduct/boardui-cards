"use client";

import { useEffect, useRef, useState } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBikeLine } from "@/components/foundations/icons/remix/RiBikeLine";
import { RiCalendarLine } from "@/components/foundations/icons/remix/RiCalendarLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiCoupon3Line } from "@/components/foundations/icons/remix/RiCoupon3Line";
import { RiDeleteBinLine } from "@/components/foundations/icons/remix/RiDeleteBinLine";
import { RiGroupLine } from "@/components/foundations/icons/remix/RiGroupLine";
import { RiMapPin2Fill } from "@/components/foundations/icons/remix/RiMapPin2Fill";
import { RiRestaurantLine } from "@/components/foundations/icons/remix/RiRestaurantLine";
import { RiShoppingBag3Line } from "@/components/foundations/icons/remix/RiShoppingBag3Line";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiStore2Line } from "@/components/foundations/icons/remix/RiStore2Line";
import { RiTimeLine } from "@/components/foundations/icons/remix/RiTimeLine";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Photo, vars } from "@/components/application/gallery/fx-kit";
import { FOCUS, FOOD, Stepper, at, money } from "./food-kit";
import { Img } from "@/components/foundations/image/img";

/* 29 — Courier on the way, 16:9. Arcs + timing: the rider travels a curved street path
   on an ease-in-out; the ETA ticks down; the status rail fills step by step. */
const STAGES = ["Confirmed", "Cooking", "On the way", "Delivered"];

export function CourierLive() {
  return (
    <FxCard label="Live delivery tracking" className="grid w-full md:grid-cols-[1.3fr_1fr]" lift={false}>
      {(play) => <CourierBody play={play} />}
    </FxCard>
  );
}

/* The route as two cubic segments, in the SVG's 400×225 box. */
const ROUTE = [
  [[60, 190], [120, 190], [120, 120], [180, 110]],
  [[180, 110], [240, 100], [290, 60], [340, 40]],
] as const;
const ROUTE_D = "M60 190 C 120 190, 120 120, 180 110 C 240 100, 290 60, 340 40";
function routeAt(t: number) {
  const seg = t < 0.5 ? ROUTE[0] : ROUTE[1];
  const u = t < 0.5 ? t * 2 : (t - 0.5) * 2;
  const k = [(1 - u) ** 3, 3 * u * (1 - u) ** 2, 3 * u * u * (1 - u), u ** 3];
  const x = seg.reduce((s, p, i) => s + p[0] * k[i], 0);
  const y = seg.reduce((s, p, i) => s + p[1] * k[i], 0);
  return { left: `${(x / 400) * 100}%`, top: `${(y / 225) * 100}%` };
}

function CourierBody({ play }: { play: boolean }) {
  const [t, setT] = useState(0.35);
  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setT((v) => (v >= 1 ? 0 : Math.min(1, v + 0.05))), 1400);
    return () => clearInterval(id);
  }, [play]);
  const stage = t >= 1 ? 3 : t > 0.1 ? 2 : 1;
  const eta = Math.max(0, Math.round((1 - t) * 14));
  return (
    <>
      <div className="relative aspect-video bg-background-secondary-default fx-dotgrid md:aspect-auto">
        <svg viewBox="0 0 400 225" className="absolute inset-0 size-full" preserveAspectRatio="none" aria-hidden>
          <path d="M0 160 H400 M120 0 V225 M290 0 V225 M0 60 H400" strokeWidth="14" vectorEffect="non-scaling-stroke" className="stroke-background-primary-default" fill="none" />
          <path d={ROUTE_D} fill="none" strokeWidth="4" vectorEffect="non-scaling-stroke" strokeDasharray="2 8" strokeLinecap="round" className="stroke-text-tertiary" />
          <path d={ROUTE_D} fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-text-primary" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} style={{ transition: "stroke-dashoffset 1300ms var(--fx-in-out)" }} />
        </svg>
        <span className="fd-rider absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-text-primary text-background-primary-default shadow-md" style={routeAt(t)}>
          <RiBikeLine className="size-5" aria-hidden />
        </span>
        <span className="absolute -translate-x-1/2 -translate-y-full text-text-error-primary" style={{ left: "85%", top: "18%" }}><RiMapPin2Fill className="fd-bob size-7" aria-hidden /></span>
        <Img src={FOOD.courier} alt="" className="absolute bottom-3 start-3 size-11 rounded-full object-cover ring-2 ring-background-primary-default" />
      </div>
      <div className="flex flex-col p-5">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Order #4821 · Poke Lab</p>
        <p className="mt-1 text-title-1-bold text-text-primary tabular-nums" aria-live="polite">{stage === 3 ? "Enjoy!" : `${eta} min`}</p>
        <p className="text-body-2-regular text-text-secondary">{stage === 3 ? "Left at the door, 12:41" : "Sam is 2 streets away on a bike"}</p>
        <ol className="mt-5 grid gap-3">
          {STAGES.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span className={cx("grid size-5 place-items-center rounded-full transition-colors duration-300", i <= stage ? "bg-text-primary text-background-primary-default" : "border-2 border-separator-border")}>
                {i < stage ? <RiCheckLine className="size-3.5" aria-hidden /> : i === stage ? <span className="fx-pulse size-2 rounded-full bg-background-primary-default text-text-primary" /> : null}
              </span>
              <span className={cx("text-body-2-medium", i <= stage ? "text-text-primary" : "text-text-tertiary")}>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

/* 30 — Swipe-to-remove cart. Follow-through + friction: a line swipes away and the
   rows below close the gap on a spring; the total re-drops. */
type Line = { id: string; name: string; img: string; price: number; qty: number };
const START: Line[] = [
  { id: "b", name: "Smash burger", img: FOOD.burger, price: 13.5, qty: 1 },
  { id: "p", name: "Salmon poke", img: FOOD.poke, price: 14.9, qty: 2 },
  { id: "d", name: "Glazed donut", img: FOOD.donuts, price: 3.2, qty: 3 },
];

export function CartLines() {
  const [lines, setLines] = useState(START);
  const [leaving, setLeaving] = useState<string | null>(null);
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const remove = (id: string) => {
    setLeaving(id);
    setTimeout(() => { setLines((v) => v.filter((l) => l.id !== id)); setLeaving(null); }, 260);
  };
  return (
    <FxCard label="Your bag" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <h3 className="text-title-3-semibold text-text-primary">Your bag</h3>
        <button type="button" onClick={() => setLines(START)} className={cx("rounded text-caption-1-semibold text-text-tertiary hover:text-text-primary", FOCUS)}>Reset</button>
      </div>
      <ul className="mt-3 grid">
        {lines.map((l) => (
          <li key={l.id} data-leaving={leaving === l.id} className="fd-line grid">
            <div className="flex items-center gap-3 overflow-hidden border-b border-separator-border py-3">
              <Img src={l.img} alt="" className="size-12 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-body-2-semibold text-text-primary">{l.name}</p>
                <p className="text-caption-1-medium text-text-tertiary tabular-nums">{money(l.price)}</p>
              </div>
              <Stepper label={`${l.name} quantity`} value={l.qty} onChange={(q) => (q === 0 ? remove(l.id) : setLines((v) => v.map((x) => (x.id === l.id ? { ...x, qty: q } : x))))} min={0} max={9} />
              <button type="button" aria-label={`Remove ${l.name}`} onClick={() => remove(l.id)} className={cx("fd-press grid size-8 place-items-center rounded-full text-foreground-icon-tertiary hover:bg-background-secondary-hover hover:text-text-error-primary", FOCUS)}>
                <RiDeleteBinLine className="size-4" aria-hidden />
              </button>
            </div>
          </li>
        ))}
      </ul>
      {lines.length === 0 ? <p className="fd-drop py-6 text-center text-body-2-medium text-text-tertiary">Your bag is empty</p> : null}
      <div className="mt-4 flex items-center justify-between">
        <p className="text-body-2-medium text-text-secondary">Total</p>
        <p key={total} className="fd-drop text-title-3-bold text-text-primary tabular-nums">{money(total)}</p>
      </div>
      <Button className="fx-cta mt-3" disabled={!lines.length} trailingIcon={RiArrowRightLine}>Checkout</Button>
    </FxCard>
  );
}

/* 31 — Free-delivery progress. Anticipation → exaggeration: the scooter waits at the
   threshold, then zooms off with a stretch when the goal is crossed. */
export function FreeDelivery() {
  const [sub, setSub] = useState(22);
  const GOAL = 30;
  const done = sub >= GOAL;
  return (
    <FxCard label="Free delivery progress" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary" aria-live="polite">
        {done ? "Free delivery unlocked" : <>Add <span className="tabular-nums">{money(GOAL - sub)}</span> for free delivery</>}
      </p>
      <div className="relative mt-6 h-2 rounded-full bg-background-tertiary-default">
        <div className="h-full rounded-full bg-chart-7 transition-[width] duration-500" style={{ width: `${Math.min(100, (sub / GOAL) * 100)}%`, transitionTimingFunction: "var(--fx-spring)" }} />
        <span key={done ? "go" : "wait"} className={cx("absolute -top-7 grid size-8 place-items-center rounded-full bg-text-primary text-background-primary-default", done ? "fd-zoom" : "fd-idle")} style={{ insetInlineStart: `calc(${Math.min(100, (sub / GOAL) * 100)}% - 1rem)`, transition: "inset-inline-start 500ms var(--fx-spring)" }}>
          <RiBikeLine className="size-4" aria-hidden />
        </span>
      </div>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {[{ k: "Lemonade", p: 4 }, { k: "Croissant", p: 3.5 }, { k: "Cookie", p: 2.5 }].map((x) => (
          <button key={x.k} type="button" onClick={() => setSub((s) => s + x.p)} className={cx("fd-press rounded-full border border-border-button-default px-2.5 py-1 text-caption-1-semibold text-text-secondary hover:border-border-button-hover", FOCUS)}>+ {x.k} · {money(x.p)}</button>
        ))}
        <button type="button" onClick={() => setSub(22)} className={cx("rounded-full px-2 py-1 text-caption-1-semibold text-text-tertiary", FOCUS)}>Reset</button>
      </div>
    </FxCard>
  );
}

/* 32 — Table for tonight. Staging: the party size and the time grid are the only two
   choices; confirming flips the whole card into a reservation stub. */
export function ReserveTable() {
  const [party, setParty] = useState(2);
  const [time, setTime] = useState<string | null>("19:30");
  const [done, setDone] = useState(false);
  const times = ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];
  const full = new Set(["19:00", "20:00"]);
  return (
    <div className="fx-flip h-full min-h-[27rem]" data-flipped={done}>
      <div className="fx-flip-inner h-full">
        <FxCard label="Reserve a table at Osteria Lume" className="fx-flip-face flex flex-col p-0">
          <div className="relative aspect-[16/7] shrink-0"><Photo src={FOOD.restaurant} alt="A bright restaurant with rattan chairs and plants" /></div>
          <div className="flex flex-1 flex-col p-5" aria-hidden={done}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-headline-semibold text-text-primary">Osteria Lume · tonight</h3>
              <Stepper label="Party size" value={party} onChange={setParty} min={1} max={8} format={(v) => `${v} ppl`} />
            </div>
            <div role="radiogroup" aria-label="Time" className="mt-3 grid grid-cols-4 gap-1.5">
              {times.map((t) => (
                <button key={t} type="button" role="radio" aria-checked={t === time} disabled={full.has(t)} onClick={() => setTime(t)} className={cx("fd-press rounded-lg py-1.5 text-caption-1-bold tabular-nums disabled:text-text-disabled disabled:line-through", FOCUS, t === time ? "fd-boing bg-text-primary text-background-primary-default" : "bg-background-secondary-default text-text-secondary")}>{t}</button>
              ))}
            </div>
            <Button className="mt-auto" disabled={!time || done} onClick={() => setDone(true)}>Reserve for {party}</Button>
          </div>
        </FxCard>
        <article aria-label="Reservation confirmed" aria-hidden={!done} className="fx-card fx-flip-face fx-flip-back fx-ticket flex flex-col items-center justify-center p-6 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-chart-7 text-text-white"><RiCheckLine className="size-6" aria-hidden /></span>
          <p className="mt-3 text-title-2-bold text-text-primary">You’re booked</p>
          <p className="mt-1 text-body-2-regular text-text-secondary">Osteria Lume · Today, {time} · {party} {party === 1 ? "guest" : "guests"}</p>
          <div className="my-5 w-full border-t-2 border-dashed border-separator-border" aria-hidden />
          <p className="text-caption-1-medium text-text-tertiary">Confirmation</p>
          <p className="text-headline-bold tracking-widest text-text-primary">LUME-7Q4K</p>
          <Button variant="secondary" className="mt-5" leadingIcon={RiCalendarLine} onClick={() => setDone(false)} disabled={!done}>Change booking</Button>
        </article>
      </div>
    </div>
  );
}

/* 33 — Rate your order. Squash & stretch: each dish gets a thumb that boings, then the
   tip chips drop in only after both are rated (staging the next question). */
export function RateOrder() {
  const [rates, setRates] = useState<Record<string, "up" | "down" | undefined>>({});
  const [tip, setTip] = useState<number | null>(null);
  const dishes = [{ id: "burger", name: "Smash burger", img: FOOD.burger }, { id: "salad", name: "Greek salad", img: FOOD.salad }];
  const allRated = dishes.every((d) => rates[d.id]);
  return (
    <FxCard label="Rate your order" className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <Img src={AVATARS.jaydon} alt="" className="size-11 rounded-full object-cover" />
        <div>
          <p className="text-headline-semibold text-text-primary">How was dinner?</p>
          <p className="text-caption-1-medium text-text-tertiary">Delivered by Jaydon · 18 min</p>
        </div>
      </div>
      <ul className="mt-4 grid gap-2">
        {dishes.map((d) => (
          <li key={d.id} className="flex items-center gap-3 rounded-2xl bg-background-secondary-default p-2 pe-3">
            <Img src={d.img} alt="" className="size-10 rounded-xl object-cover" />
            <span className="flex-1 text-body-2-semibold text-text-primary">{d.name}</span>
            {(["up", "down"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={rates[d.id] === v} aria-label={`${d.name}: ${v === "up" ? "liked" : "disliked"}`} onClick={() => setRates((r) => ({ ...r, [d.id]: v }))} className={cx("fd-press grid size-9 place-items-center rounded-full text-title-3-regular", FOCUS, rates[d.id] === v ? "fd-boing bg-background-primary-default shadow-xs" : "opacity-50 grayscale")}>
                <span aria-hidden>{v === "up" ? "👍" : "👎"}</span>
              </button>
            ))}
          </li>
        ))}
      </ul>
      {allRated ? (
        <div className="fd-swap mt-4">
          <p className="text-body-2-semibold text-text-primary">Add a tip for Jaydon?</p>
          <div role="radiogroup" aria-label="Tip" className="mt-2 grid grid-cols-4 gap-1.5">
            {[0, 2, 3, 5].map((v) => (
              <button key={v} type="button" role="radio" aria-checked={tip === v} onClick={() => setTip(v)} className={cx("fd-press rounded-xl py-2 text-body-2-bold tabular-nums", FOCUS, tip === v ? "bg-text-primary text-background-primary-default" : "border border-border-button-default text-text-secondary")}>{v ? `$${v}` : "No"}</button>
            ))}
          </div>
        </div>
      ) : <p className="mt-4 text-caption-1-medium text-text-tertiary">Rate both dishes to continue</p>}
    </FxCard>
  );
}

/* 34 — Group order. Overlapping action: friends' picks pop into the shared bag one by
   one, each avatar hopping as its item lands. */
const PEOPLE = [
  { src: AVATARS.kianna, name: "Kianna", item: "Salmon poke", price: 14.9 },
  { src: AVATARS.john, name: "John", item: "Smash burger", price: 13.5 },
  { src: AVATARS.livia, name: "Livia", item: "Margherita", price: 12 },
  { src: AVATARS.aspen, name: "Aspen", item: "Ramen", price: 15.5 },
];

export function GroupOrder() {
  return (
    <FxCard label="Group order for the office" className="flex flex-col p-5">
      {(play) => <GroupBody play={play} />}
    </FxCard>
  );
}

function GroupBody({ play }: { play: boolean }) {
  const [joined, setJoined] = useState(1);
  useEffect(() => {
    if (!play || joined >= PEOPLE.length) return;
    const id = setTimeout(() => setJoined((n) => n + 1), 1600);
    return () => clearTimeout(id);
  }, [play, joined]);
  const total = PEOPLE.slice(0, joined).reduce((s, p) => s + p.price, 0);
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-caption-1-semibold uppercase tracking-wider text-text-tertiary"><RiGroupLine className="size-4" aria-hidden />Group order</p>
          <h3 className="text-title-3-semibold text-text-primary">Friday lunch · 4th floor</h3>
        </div>
        <span className="rounded-full bg-background-secondary-default px-2 py-1 text-caption-1-bold text-text-secondary tabular-nums">Closes 12:15</span>
      </div>
      <ul className="mt-4 grid gap-2" aria-live="polite">
        {PEOPLE.map((p, i) => (
          <li key={p.name} className={cx("flex items-center gap-3", i < joined ? "fd-hopin" : "opacity-40")}>
            <Img src={p.src} alt="" className="size-8 rounded-full object-cover" />
            <span className="text-body-2-semibold text-text-primary">{p.name}</span>
            <span className="truncate text-body-2-regular text-text-secondary">{i < joined ? p.item : "choosing…"}</span>
            <span className="ms-auto text-body-2-medium text-text-primary tabular-nums">{i < joined ? money(p.price) : ""}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between border-t border-separator-border pt-4">
        <p key={total} className="fd-drop text-headline-bold text-text-primary tabular-nums">{money(total)}</p>
        <Button size="small" variant="secondary" onClick={() => setJoined(1)}>Replay</Button>
      </div>
    </>
  );
}

/* 35 — Promo ticket. Anticipation: the code is hidden under a scratch layer — hold to
   reveal (slow, linear), release snaps back fast. Copy pops a confirmation. */
export function PromoTicket() {
  const [copied, setCopied] = useState(false);
  return (
    <FxCard label="Promo: 30% off your first order" className="fx-ticket grid w-full grid-cols-[1.3fr_1fr]" lift={false}>
      <div className="relative min-h-44"><Photo src={FOOD.donuts} alt="Glazed donuts with pastel icing" /></div>
      <div className="flex flex-col justify-center gap-2 border-s-2 border-dashed border-separator-border p-4" style={vars({ "--notch": "50%" })}>
        <p className="text-display-4-bold leading-none text-text-primary">−30%</p>
        <p className="text-caption-1-medium text-text-secondary">First order over $20</p>
        <button
          type="button"
          onClick={() => { navigator.clipboard?.writeText("SWEET30"); setCopied(true); setTimeout(() => setCopied(false), 1600); }}
          className={cx("fd-scratch relative mt-1 overflow-hidden rounded-lg border border-dashed border-border-button-hover px-2 py-1.5 text-body-2-bold tracking-widest text-text-primary", FOCUS)}
          aria-label="Copy code SWEET30"
        >
          <span className="fd-scratch-cover absolute inset-0 grid place-items-center bg-text-primary text-caption-1-semibold tracking-normal text-background-primary-default" aria-hidden>Hold to reveal</span>
          SWEET30
        </button>
        <p key={String(copied)} className={cx("flex items-center gap-1 text-caption-1-semibold", copied ? "fd-drop text-chart-7" : "text-text-tertiary")}>
          {copied ? <><RiCheckLine className="size-3.5" aria-hidden />Copied</> : <><RiCoupon3Line className="size-3.5" aria-hidden />Tap to copy</>}
        </p>
      </div>
    </FxCard>
  );
}

/* 36 — Pickup or delivery. Pose to pose: one sliding thumb between two key poses,
   and the detail line beneath swaps with a short cross-fade. */
export function FulfilmentToggle() {
  const [mode, setMode] = useState(0);
  const opts = [
    { id: "Delivery", icon: RiBikeLine, line: "To 14 Rosewood Ave · 25–35 min · $2.49" },
    { id: "Pickup", icon: RiStore2Line, line: "Ready at 12:20 · 600 m walk · free" },
  ];
  return (
    <FxCard label="Pickup or delivery" className="flex flex-col p-5">
      <div role="radiogroup" aria-label="Fulfilment" className="relative grid grid-cols-2 rounded-2xl bg-background-secondary-default p-1">
        <span className="fd-thumb absolute inset-y-1 start-1 w-[calc(50%-0.25rem)] rounded-xl bg-background-primary-default shadow-xs" style={vars({ "--d": mode })} aria-hidden />
        {opts.map((o, i) => (
          <button key={o.id} type="button" role="radio" aria-checked={i === mode} onClick={() => setMode(i)} className={cx("relative flex items-center justify-center gap-2 rounded-xl py-2.5 text-body-2-semibold transition-colors", FOCUS, i === mode ? "text-text-primary" : "text-text-tertiary")}>
            <o.icon className="size-4" aria-hidden />{o.id}
          </button>
        ))}
      </div>
      <p key={mode} className="fd-swap mt-3 flex items-center gap-2 text-body-2-medium text-text-secondary"><RiTimeLine className="size-4 shrink-0" aria-hidden />{opts[mode].line}</p>
    </FxCard>
  );
}

/* 37 — Restaurant tile, 1:1. Staging on hover: the photo pushes in, the meta row
   slides up to show the delivery fee; a favourite star twinkles. */
export function RestaurantTile() {
  return (
    <FxCard label="Burger Society, 4.8 stars" className="fd-tile flex aspect-square w-full flex-col">
      <div className="relative flex-1 overflow-hidden"><Photo src={FOOD.burger} alt="A double cheeseburger on a pale yellow background" /></div>
      <span className="absolute start-3 top-3 rounded-full bg-background-primary-default px-2 py-0.5 text-caption-1-bold text-text-primary shadow-xs">Free delivery</span>
      <div className="relative bg-background-primary-default p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-headline-semibold text-text-primary">Burger Society</h3>
          <span className="flex items-center gap-1 text-body-2-semibold text-text-primary"><RiStarFill className="fd-twinkle size-4 text-chart-8" aria-hidden />4.8</span>
        </div>
        <div className="fd-meta relative h-5 overflow-hidden text-caption-1-medium text-text-tertiary">
          <p className="fd-meta-a">American · $$ · 20–30 min</p>
          <p className="fd-meta-b absolute inset-0">0.8 km · min. order $12</p>
        </div>
      </div>
    </FxCard>
  );
}

/* 38 — Schedule for later. Arcs: the clock hand sweeps along its arc to the slot you
   pick, overshooting slightly like a real needle. */
export function ScheduleLater() {
  const slots = ["11:30", "12:00", "12:30", "13:00", "13:30"];
  const [i, setI] = useState(1);
  const [h, m] = slots[i].split(":").map(Number);
  const angle = ((h % 12) + m / 60) * 30;
  return (
    <FxCard label="Schedule your order" className="flex items-center gap-5 p-5">
      <svg viewBox="-50 -50 100 100" className="size-28 shrink-0" aria-hidden>
        <circle r="46" className="fill-background-secondary-default stroke-separator-border" strokeWidth="1" />
        {Array.from({ length: 12 }, (_, k) => <line key={k} y1="-40" y2="-36" transform={`rotate(${k * 30})`} strokeWidth="2" strokeLinecap="round" className="stroke-text-tertiary" />)}
        <line y2="-30" strokeWidth="3.5" strokeLinecap="round" className="fd-hand stroke-text-primary" style={{ transform: `rotate(${angle}deg)` }} />
        <circle r="3.5" className="fill-text-primary" />
      </svg>
      <div className="min-w-0 flex-1">
        <h3 className="text-headline-semibold text-text-primary">Schedule for later</h3>
        <p className="text-caption-1-medium text-text-tertiary">Tomorrow · lunch window</p>
        <div role="radiogroup" aria-label="Time slot" className="mt-3 flex flex-wrap gap-1.5">
          {slots.map((s, k) => (
            <button key={s} type="button" role="radio" aria-checked={k === i} onClick={() => setI(k)} className={cx("fd-press rounded-full px-2.5 py-1 text-caption-1-bold tabular-nums", FOCUS, k === i ? "bg-text-primary text-background-primary-default" : "bg-background-secondary-default text-text-secondary")}>{s}</button>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 39 — Reorder, horizontal. Overlapping action: past orders slide in with a stagger;
   "Reorder" drops the pack into a bag that bounces. */
const PAST = [
  { id: 1, name: "Poke Lab", items: "Salmon poke, matcha", img: FOOD.poke, price: 19.4, when: "Tue" },
  { id: 2, name: "Kettle & Crow", items: "Oat flat white ×2", img: FOOD.latte, price: 8.8, when: "Mon" },
  { id: 3, name: "Ramen Yokocho", items: "Tonkotsu, gyoza", img: FOOD.ramen, price: 22.0, when: "Fri" },
];

export function ReorderRail() {
  const [bag, setBag] = useState(0);
  return (
    <FxCard label="Order again" className="flex flex-col p-5" lift={false}>
      <div className="flex items-center justify-between">
        <h3 className="text-title-3-semibold text-text-primary">Order again</h3>
        <span key={bag} className={cx("relative grid size-10 place-items-center rounded-full bg-background-secondary-default text-text-primary", bag > 0 && "fd-boing")}>
          <RiShoppingBag3Line className="size-5" aria-hidden />
          {bag > 0 ? <span className="absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-text-primary text-caption-2-bold text-background-primary-default tabular-nums">{bag}</span> : null}
        </span>
      </div>
      {/* Same trap as the cake card: `grid` alone gives the implicit column
          `max-content`, so the rows measured wider than the card and the Reorder
          button was cut. `grid-cols-1` pins the column to the card's width. */}
      <ul className="fx-stagger mt-4 grid grid-cols-1 gap-2">
        {/* With the image and a 75px button on one row the name had ~80px and
            every row truncated to "Poke Lab ·…". The row wraps instead: the
            button drops to its own line at 320px and the name gets the width. */}
        {PAST.map((p, i) => (
          <li key={p.id} style={at(i)} className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-border-button-default p-2 pe-3">
            <Img src={p.img} alt="" className="size-12 rounded-xl object-cover" />
            <div className="min-w-0 flex-1 basis-32">
              <p className="truncate text-body-2-semibold text-text-primary">{p.name} <span className="text-caption-1-medium text-text-tertiary">· {p.when}</span></p>
              <p className="truncate text-caption-1-medium text-text-tertiary">{p.items} · {money(p.price)}</p>
            </div>
            <Button size="small" variant="secondary" onClick={() => setBag((b) => b + 1)}>Reorder</Button>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 40 — Farmers' box, 3:2. Follow-through: produce swaps fall into the crate and
   bounce; skipped items fade back and lift out. */
const BOX = [
  { k: "Heirloom tomatoes", e: "🍅" },
  { k: "Peaches", e: "🍑" },
  { k: "Lemons", e: "🍋" },
  { k: "Kale", e: "🥬" },
  { k: "Sweet corn", e: "🌽" },
  { k: "Blueberries", e: "🫐" },
];

export function FarmBox() {
  const [skip, setSkip] = useState<number[]>([4]);
  return (
    <FxCard label="This week’s farm box" className="grid w-full sm:grid-cols-[1fr_1.15fr]">
      <div className="relative aspect-[3/2] sm:aspect-auto"><Photo src={FOOD.market} alt="Crates of fresh produce at a farmers market" /></div>
      <div className="flex flex-col p-5">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Arrives Thursday</p>
        <h3 className="text-title-3-semibold text-text-primary">This week’s farm box</h3>
        <ul className="mt-3 grid grid-cols-3 gap-1.5">
          {BOX.map((b, i) => {
            const off = skip.includes(i);
            return (
              <li key={b.k}>
                <button type="button" aria-pressed={!off} aria-label={`${b.k}${off ? ", skipped" : ""}`} onClick={() => setSkip((v) => (off ? v.filter((x) => x !== i) : [...v, i]))} className={cx("fd-press flex w-full flex-col items-center gap-0.5 rounded-xl border py-2 transition-[opacity,border-color]", FOCUS, off ? "border-dashed border-separator-border opacity-45" : "border-border-button-default")}>
                  <span key={String(off)} className={cx("text-title-2-regular", !off && "fd-fall")} style={at(i)} aria-hidden>{b.e}</span>
                  <span className="text-caption-2-semibold text-text-secondary">{b.k.split(" ").at(-1)}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto flex items-center justify-between pt-4">
          <p className="text-body-2-medium text-text-secondary tabular-nums">{BOX.length - skip.length} items · {money(18 + (BOX.length - skip.length) * 2.5)}</p>
          <Button size="small">Confirm box</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 41 — Order receipt. Timing: the paper prints out line by line (stepped, like a
   thermal printer), then the total lands with a squash. */
const RECEIPT = [
  { k: "Smash burger", v: 13.5 },
  { k: "Salmon poke ×2", v: 29.8 },
  { k: "Glazed donut ×3", v: 9.6 },
  { k: "Delivery", v: 2.49 },
  { k: "Service", v: 1.5 },
];

export function OrderReceipt() {
  const [printing, setPrinting] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const total = RECEIPT.reduce((s, r) => s + r.v, 0);
  return (
    <FxCard label="Order receipt" className="flex flex-col items-center p-5" lift={false}>
      <div className="h-2 w-[86%] rounded-full bg-text-primary" aria-hidden />
      <div key={printing} ref={ref} className="fd-print fd-receipt -mt-1 w-[80%] bg-background-secondary-default px-4 pb-6 pt-4 font-mono">
        <p className="text-center text-caption-1-bold uppercase tracking-[0.25em] text-text-primary">Poke Lab</p>
        <p className="text-center text-caption-2-medium text-text-tertiary">#4821 · 12:41</p>
        <ul className="mt-3 grid gap-1">
          {RECEIPT.map((r) => (
            <li key={r.k} className="flex justify-between text-caption-1-medium text-text-secondary"><span>{r.k}</span><span className="tabular-nums">{r.v.toFixed(2)}</span></li>
          ))}
        </ul>
        <div className="my-2 border-t border-dashed border-separator-border" aria-hidden />
        <p className="fd-total flex justify-between text-body-2-bold text-text-primary"><span>Total</span><span className="tabular-nums">{money(total)}</span></p>
        <p className="mt-2 flex items-center justify-center gap-1 text-caption-2-medium text-text-tertiary"><RiRestaurantLine className="size-3" aria-hidden />Thanks — see you soon</p>
      </div>
      <div className="mt-4 flex gap-2">
        <Button size="small" variant="secondary" onClick={() => setPrinting((p) => p + 1)}>Print again</Button>
        <Button size="small" variant="ghost" leadingIcon={RiCloseLine}>Close</Button>
      </div>
    </FxCard>
  );
}

