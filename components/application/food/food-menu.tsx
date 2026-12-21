"use client";

import { useEffect, useRef, useState } from "react";
import { RiAlertLine } from "@/components/foundations/icons/remix/RiAlertLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiFireFill } from "@/components/foundations/icons/remix/RiFireFill";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiHeart3Line } from "@/components/foundations/icons/remix/RiHeart3Line";
import { RiLeafLine } from "@/components/foundations/icons/remix/RiLeafLine";
import { RiShieldCheckLine } from "@/components/foundations/icons/remix/RiShieldCheckLine";
import { RiShoppingBag3Line } from "@/components/foundations/icons/remix/RiShoppingBag3Line";
import { RiTimeLine } from "@/components/foundations/icons/remix/RiTimeLine";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import { FxCard, Photo, vars } from "@/components/application/gallery/fx-kit";
import { FOCUS, FOOD, Steam, Stepper, at, money, useCount, useNow } from "./food-kit";
import { Img } from "@/components/foundations/image/img";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 01 — Long-table brunch, 21:9. Staging: a light photo keeps the copy on a frosted
   sheet instead of a dark scrim; the sheet slides in once, the sun keeps moving. */
export function BrunchTable() {
  const slots = ["9:30", "10:45", "12:00", "13:15"];
  const [slot, setSlot] = useState(1);
  const [guests, setGuests] = useState(4);
  return (
    <FxCard label="Weekend long-table brunch" className="flex aspect-[21/9] min-h-[27rem] w-full items-end sm:items-center">
      <Photo src={FOOD.brunch} alt="Friends reaching across a sunlit brunch table" className="fd-drift" />
      <div className="fd-sun pointer-events-none absolute inset-0" aria-hidden />
      <div className="fd-panel fx-glass-solid relative m-3 w-full max-w-md rounded-3xl p-5 sm:m-8 sm:p-6">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Sat & Sun · 9:00–15:00</p>
        <h3 className="mt-1 text-title-1-bold text-balance text-text-primary">The long-table brunch</h3>
        <p className="mt-1.5 text-body-2-regular text-text-secondary">
          Twelve plates passed down one table: ricotta pancakes, smashed avocado, blood-orange juice on tap.
        </p>
        <div role="radiogroup" aria-label="Seating" className="mt-4 flex flex-wrap gap-1.5">
          {slots.map((t, i) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={i === slot}
              onClick={() => setSlot(i)}
              className={cx(
                "fd-press rounded-full px-3 py-1.5 text-body-2-semibold tabular-nums",
                FOCUS,
                i === slot ? "fd-boing bg-text-primary text-background-primary-default" : "bg-background-secondary-default text-text-secondary hover:bg-background-secondary-hover",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <Stepper label="Guests" value={guests} onChange={setGuests} min={1} max={12} format={(v) => `${v} ${v === 1 ? "guest" : "guests"}`} />
          <Button className="fx-cta" trailingIcon={RiArrowRightLine}>Book · {money(guests * 34)}</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 02 — Build a burger, 1:1. Squash & stretch: each layer drops in and lands with a
   squash, and the whole stack takes the hit like a sprung cushion. */
const LAYERS = [
  { id: "lettuce", label: "Lettuce", price: 0 },
  { id: "tomato", label: "Tomato", price: 0.5 },
  { id: "pickles", label: "Pickles", price: 0 },
  { id: "cheese", label: "Cheddar", price: 1.2 },
  { id: "bacon", label: "Bacon", price: 2 },
  { id: "patty2", label: "Extra patty", price: 3.5 },
] as const;

export function BurgerBuilder() {
  const [on, setOn] = useState<string[]>(["lettuce", "cheese"]);
  const stack = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reduced()) return;
    stack.current?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.06, 0.9)", offset: 0.35 }, { transform: "scale(0.98, 1.04)", offset: 0.7 }, { transform: "scale(1)" }],
      { duration: 460, easing: "cubic-bezier(0.23, 1, 0.32, 1)", delay: 220 },
    );
  }, [on]);
  const toggle = (id: string) => setOn((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  const total = 9.5 + LAYERS.filter((l) => on.includes(l.id)).reduce((s, l) => s + l.price, 0);
  return (
    <FxCard label="Build your burger" className="flex aspect-square flex-col p-4">
      <div className="relative grid flex-1 place-items-center overflow-hidden rounded-2xl bg-background-secondary-default fx-dotgrid">
        <div ref={stack} className="flex origin-bottom flex-col items-center" aria-hidden>
          <i className="fd-l fd-l-buntop" />
          {LAYERS.filter((l) => on.includes(l.id)).map((l) => <i key={l.id} className={cx("fd-l fd-land", `fd-l-${l.id}`)} />)}
          <i className="fd-l fd-l-patty" />
          <i className="fd-l fd-l-bunbottom" />
        </div>
        <span key={total} className="fd-drop absolute end-3 top-3 rounded-full bg-background-primary-default px-2.5 py-1 text-body-2-bold text-text-primary tabular-nums shadow-xs">{money(total)}</span>
      </div>
      <p className="mt-3 text-headline-semibold text-text-primary">Build your smash burger</p>
      <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Toppings">
        {LAYERS.map((l) => {
          const pressed = on.includes(l.id);
          return (
            <button
              key={l.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => toggle(l.id)}
              className={cx(
                "fd-press rounded-full border px-2.5 py-1 text-caption-1-semibold",
                FOCUS,
                pressed ? "border-text-primary bg-text-primary text-background-primary-default" : "border-border-button-default text-text-secondary hover:border-border-button-hover",
              )}
            >
              {l.label}{l.price ? ` +${l.price}` : ""}
            </button>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 03 — Dish of the day, 4:5. Secondary action: steam rises while the plate sits still;
   the like squashes and a ring bursts behind it. */
export function DishOfTheDay() {
  const [liked, setLiked] = useState(false);
  return (
    <FxCard label="Dish of the day: tagliatelle al pomodoro" className="flex aspect-[4/5] w-full flex-col p-3">
      <Photo src={FOOD.pasta} alt="A bowl of tagliatelle with tomato and basil" />
      <Steam className="start-[38%] top-[18%] h-[38%] w-[24%]" />
      <span className="fx-glass-solid relative w-fit rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Dish of the day</span>
      <div className="fx-glass-solid relative mt-auto rounded-2xl p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-title-3-semibold text-text-primary">Tagliatelle al pomodoro</h3>
            <p className="mt-0.5 text-body-2-regular text-text-secondary">San Marzano, basil, 24-month parmesan</p>
          </div>
          <button
            type="button"
            aria-pressed={liked}
            aria-label={liked ? "Remove from favourites" : "Save to favourites"}
            onClick={() => setLiked((v) => !v)}
            className={cx("fd-like relative grid size-10 shrink-0 place-items-center rounded-full bg-background-primary-default", FOCUS, liked ? "text-text-error-primary" : "text-foreground-icon-secondary")}
          >
            {liked ? <RiHeart3Fill key="on" className="fd-heart size-5" aria-hidden /> : <RiHeart3Line className="size-5" aria-hidden />}
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-title-3-bold text-text-primary tabular-nums">$16.00</p>
          <Button size="small" leadingIcon={RiShoppingBag3Line}>Add to order</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 04 — Omakase, split 16:9. Pose to pose: the highlight jumps between key poses
   (course rows) with a spring, the counter re-drops each step. */
const OMAKASE = ["Madai · sea bream", "Hotate · scallop", "Sake · salmon belly", "Akami · lean tuna", "Chutoro", "Ebi · sweet shrimp", "Uni · sea urchin", "Tamago"];

export function Omakase() {
  const [step, setStep] = useState(2);
  return (
    <FxCard label="Omakase counter, eight courses" className="grid w-full md:grid-cols-2" lift={false}>
      <div className="relative min-h-60">
        <Photo src={FOOD.sushi} alt="Sushi and sashimi on a pale stone slab" />
        <span className="fx-glass-solid absolute start-4 top-4 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Counter seat · 7 left</span>
      </div>
      <div className="flex flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-title-3-semibold text-text-primary">Omakase by Chef Ito</h3>
          <p className="text-body-2-medium text-text-tertiary tabular-nums"><span key={step} className="fd-drop">{step + 1}</span> / {OMAKASE.length}</p>
        </div>
        <ol className="relative mt-3 grid" aria-label="Courses">
          <span className="fd-row-pill absolute inset-x-0 top-0 h-8 rounded-lg bg-background-secondary-default" style={vars({ "--r": step })} aria-hidden />
          {OMAKASE.map((c, i) => (
            <li key={c} aria-current={i === step ? "step" : undefined} className={cx("relative flex h-8 items-center gap-3 px-2.5 text-body-2-medium transition-colors duration-200", i < step ? "text-text-tertiary line-through" : i === step ? "text-text-primary" : "text-text-secondary")}>
              <span className="w-4 text-caption-1-semibold tabular-nums text-text-tertiary no-underline">{i + 1}</span>
              {c}
            </li>
          ))}
        </ol>
        <div className="mt-auto flex gap-2 pt-4">
          <Button variant="secondary" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</Button>
          <Button className="flex-1" disabled={step === OMAKASE.length - 1} trailingIcon={RiArrowRightLine} onClick={() => setStep((s) => s + 1)}>Next piece</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 05 — By the slice, 1:1. Slow in / slow out: the slices sweep in on a registered
   angle property, so the pie fills like a clock hand rather than snapping. */
export function PizzaSlices() {
  const [slices, setSlices] = useState(3);
  const whole = slices === 8;
  const price = whole ? 8 * 3.75 * 0.85 : slices * 3.75;
  return (
    <FxCard label="Pizza by the slice" className="flex aspect-square flex-col items-center p-5">
      <div className="flex w-full items-baseline justify-between">
        <p className="text-headline-semibold text-text-primary">Margherita by the slice</p>
        {whole ? <span className="fd-boing rounded-full bg-text-primary px-2 py-0.5 text-caption-1-bold text-background-primary-default">−15%</span> : null}
      </div>
      <div className="relative my-auto aspect-square w-[62%]" aria-hidden>
        <Img src={FOOD.pizza} alt="" className="absolute inset-0 size-full rounded-full object-cover opacity-15 grayscale" />
        <Img src={FOOD.pizza} alt="" className="fd-pizza absolute inset-0 size-full rounded-full object-cover" style={vars({ "--fd-cut": `${slices * 45}deg` })} />
        <svg viewBox="-50 -50 100 100" className="absolute inset-0 size-full">
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1="0" y1="0" x2="0" y2="-50" transform={`rotate(${i * 45})`} strokeWidth="0.8" className="stroke-background-primary-default" />
          ))}
        </svg>
      </div>
      <div className="flex w-full items-center justify-between gap-3">
        <Stepper label="Slices" value={slices} onChange={setSlices} min={1} max={8} format={(v) => (v === 8 ? "Whole" : `${v} sl.`)} />
        <p key={price} className="fd-drop text-title-3-bold text-text-primary tabular-nums">{money(price)}</p>
      </div>
    </FxCard>
  );
}

/* 06 — Poke builder. Follow-through: macro bars spring to their new value one after
   another, the bowl spins a quarter turn each time it changes. */
const BASES = [
  { id: "rice", label: "Sushi rice", kcal: 280, c: 62, p: 5, f: 1 },
  { id: "greens", label: "Greens", kcal: 40, c: 6, p: 3, f: 0 },
  { id: "half", label: "Half & half", kcal: 160, c: 34, p: 4, f: 1 },
];
const PROTEINS = [
  { id: "salmon", label: "Salmon", kcal: 230, c: 0, p: 25, f: 14 },
  { id: "tuna", label: "Tuna", kcal: 150, c: 0, p: 30, f: 2 },
  { id: "tofu", label: "Tofu", kcal: 120, c: 3, p: 13, f: 7 },
];

export function PokeBuilder() {
  const [base, setBase] = useState(0);
  const [protein, setProtein] = useState(0);
  const b = BASES[base];
  const pr = PROTEINS[protein];
  const kcal = b.kcal + pr.kcal + 140;
  const macros = [
    { k: "Protein", v: b.p + pr.p + 6, max: 50, tone: "bg-chart-1" },
    { k: "Carbs", v: b.c + pr.c + 18, max: 90, tone: "bg-chart-8" },
    { k: "Fat", v: b.f + pr.f + 9, max: 40, tone: "bg-chart-3" },
  ];
  const pill = (active: boolean) =>
    cx("fd-press flex-1 rounded-lg px-2 py-1.5 text-caption-1-semibold", FOCUS, active ? "bg-background-primary-default text-text-primary shadow-xs" : "text-text-secondary");
  return (
    <FxCard label="Build a poke bowl" className="flex flex-col p-5">
      <div className="flex items-center gap-4">
        <Img key={`${base}${protein}`} src={FOOD.poke} alt="" className="fd-spin-in size-20 shrink-0 rounded-full object-cover" />
        <div className="min-w-0">
          <p className="text-headline-semibold text-text-primary">Your poke bowl</p>
          <p className="text-body-2-medium text-text-tertiary tabular-nums"><span key={kcal} className="fd-drop text-text-primary">{kcal}</span> kcal · {money(12.9 + protein * 0.8)}</p>
        </div>
      </div>
      <p className="mt-4 text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Base</p>
      <div role="radiogroup" aria-label="Base" className="mt-1.5 flex gap-1 rounded-xl bg-background-secondary-default p-1">
        {BASES.map((x, i) => <button key={x.id} type="button" role="radio" aria-checked={i === base} onClick={() => setBase(i)} className={pill(i === base)}>{x.label}</button>)}
      </div>
      <p className="mt-3 text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Protein</p>
      <div role="radiogroup" aria-label="Protein" className="mt-1.5 flex gap-1 rounded-xl bg-background-secondary-default p-1">
        {PROTEINS.map((x, i) => <button key={x.id} type="button" role="radio" aria-checked={i === protein} onClick={() => setProtein(i)} className={pill(i === protein)}>{x.label}</button>)}
      </div>
      <dl className="mt-4 grid gap-2">
        {macros.map((m, i) => (
          <div key={m.k} className="grid grid-cols-[4rem_1fr_2.5rem] items-center gap-2">
            <dt className="text-caption-1-medium text-text-secondary">{m.k}</dt>
            <div className="h-2 overflow-hidden rounded-full bg-background-tertiary-default">
              <div className={cx("fd-macro h-full rounded-full", m.tone)} style={at(i, { width: `${Math.min(100, (m.v / m.max) * 100)}%` })} />
            </div>
            <dd className="text-end text-caption-1-semibold text-text-primary tabular-nums">{m.v}g</dd>
          </div>
        ))}
      </dl>
    </FxCard>
  );
}

/* 07 — Ramen heat, 3:4. Exaggeration: the chillies wiggle harder as the heat climbs,
   the bowl warms up, and at "Volcano" the whole panel trembles. */
const HEAT = ["No heat", "Mild", "Warm", "Hot", "Volcano"];

export function RamenHeat() {
  const [heat, setHeat] = useState(2);
  return (
    <FxCard label="Tonkotsu ramen, choose your heat" className="flex aspect-[3/4] w-full flex-col p-3">
      <Photo src={FOOD.ramen} alt="A bowl of tonkotsu ramen with chopsticks lifting noodles" />
      <div className="fd-heat absolute inset-0" style={vars({ "--heat": heat / 4 })} aria-hidden />
      <Steam className="start-[30%] top-[22%] h-[34%] w-[34%]" count={4} />
      <div key={heat === 4 ? "boom" : "calm"} className={cx("fx-glass-solid relative mt-auto rounded-2xl p-4", heat === 4 && "fd-tremble")}>
        <div className="flex items-baseline justify-between">
          <h3 className="text-title-3-semibold text-text-primary">Tonkotsu ramen</h3>
          <p className="text-body-2-semibold text-text-primary tabular-nums">$15.50</p>
        </div>
        <p className="text-body-2-regular text-text-secondary">18-hour pork broth, chashu, ajitama</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div role="radiogroup" aria-label="Heat level" className="flex gap-0.5">
            {HEAT.map((h, i) => (
              <button
                key={h}
                type="button"
                role="radio"
                aria-checked={i === heat}
                aria-label={h}
                onClick={() => setHeat(i)}
                className={cx("grid size-8 place-items-center rounded-lg", FOCUS)}
              >
                <RiFireFill
                  aria-hidden
                  className={cx("size-5 transition-colors duration-200", i === 0 ? "opacity-0" : i <= heat ? "fd-chilli text-text-error-primary" : "text-foreground-icon-quaternary")}
                  style={at(i, { "--amp": `${heat * 3}deg` })}
                />
                {i === 0 ? <span className="absolute text-caption-2-bold text-text-tertiary">0</span> : null}
              </button>
            ))}
          </div>
          <p key={heat} className="fd-drop text-body-2-semibold text-text-primary">{HEAT[heat]}</p>
        </div>
      </div>
    </FxCard>
  );
}

/* 08 — Taco Tuesday, 3:2 split. Exaggeration: the price lands like a rubber stamp,
   overshooting at twice its size; the countdown ticks plainly beside it. */
export function TacoTuesday() {
  const now = useNow();
  const left = now ? 86400 - (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) : 0;
  const hh = String(Math.floor(left / 3600)).padStart(2, "0");
  const mm = String(Math.floor((left % 3600) / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <FxCard label="Taco Tuesday: two for nine dollars" className="grid aspect-auto w-full sm:aspect-[3/2] sm:grid-cols-2">
      <div className="relative min-h-52">
        <Photo src={FOOD.tacos} alt="Three chicken tacos with pickled onion and lime" />
      </div>
      <div className="relative flex flex-col justify-between gap-4 bg-background-secondary-default p-5">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Every Tuesday · all day</p>
        <div>
          <p className="fd-stamp w-fit text-display-2-bold leading-none text-text-primary">2 for $9</p>
          <p className="mt-2 text-body-2-regular text-text-secondary">Any two tacos — al pastor, pollo asado or charred cauliflower.</p>
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-caption-1-medium text-text-tertiary"><RiTimeLine className="size-4" aria-hidden />Ends in</p>
          <p className="mt-0.5 text-title-2-bold tabular-nums text-text-primary" aria-live="off">{now ? `${hh}:${mm}:${ss}` : "--:--:--"}</p>
          <Button className="fx-cta mt-3 w-full" trailingIcon={RiArrowRightLine}>Grab the deal</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 09 — Stack it, 4:5. Squash & stretch + follow-through: every pancake drops and
   squashes, the butter pat arrives a beat later and wobbles before it settles. */
export function PancakeStack() {
  const [n, setN] = useState(3);
  return (
    <FxCard label="Buttermilk pancakes, choose a stack" className="flex aspect-[4/5] w-full flex-col p-3">
      <Photo src={FOOD.pancakes} alt="A stack of pancakes with berries and maple syrup" />
      <div className="fx-glass-solid relative mt-auto grid grid-cols-[auto_1fr] items-end gap-4 rounded-2xl p-4">
        <div className="flex h-28 w-24 flex-col-reverse items-center" aria-hidden>
          <i className="fd-plate" />
          {Array.from({ length: n }, (_, i) => <i key={i} className="fd-cake fd-land" />)}
          <i key={`b${n}`} className="fd-butter" />
        </div>
        <div className="min-w-0">
          <h3 className="text-headline-semibold text-text-primary">Buttermilk pancakes</h3>
          <p className="text-caption-1-medium text-text-tertiary">Maple, whipped butter, berries</p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <Stepper label="Pancakes" value={n} onChange={setN} min={1} max={6} />
            <p key={n} className="fd-drop text-headline-bold text-text-primary tabular-nums">{money(5 + n * 2.2)}</p>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 10 — Fresh batch, 3:2. Timing: the oven countdown runs linear (time is honest),
   while the "hot now" dot breathes on an ease. */
const BAKE = [
  { name: "Butter croissant", left: 14, of: 24, hot: true },
  { name: "Pain au chocolat", left: 6, of: 18, hot: true },
  { name: "Almond twice-baked", left: 2, of: 12, hot: false },
  { name: "Cardamom bun", left: 0, of: 16, hot: false },
];

export function FreshBatch() {
  return (
    <FxCard label="Fresh from the oven at Maison Levain" className="flex flex-col">
      {(play) => <FreshBatchBody play={play} />}
    </FxCard>
  );
}

function FreshBatchBody({ play }: { play: boolean }) {
  const CYCLE = 540;
  const [left, setLeft] = useState(CYCLE - 48);
  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setLeft((s) => (s <= 0 ? CYCLE : s - 1)), 1000);
    return () => clearInterval(id);
  }, [play]);
  return (
    <>
      <div className="relative aspect-[3/2] w-full">
        <Photo src={FOOD.croissants} alt="Golden croissants on a wooden board" />
        <span className="fx-glass-solid absolute start-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">
          <span className="fx-pulse size-2 rounded-full bg-text-error-primary text-text-error-primary" />Hot now
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-headline-semibold text-text-primary">Maison Levain</h3>
          <p className="text-body-2-medium text-text-tertiary tabular-nums">Next tray {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</p>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-background-tertiary-default" role="progressbar" aria-label="Next batch" aria-valuemin={0} aria-valuemax={CYCLE} aria-valuenow={CYCLE - left}>
          <div className="fd-linear h-full origin-left rounded-full bg-text-primary" style={{ transform: `scaleX(${(CYCLE - left) / CYCLE})` }} />
        </div>
        <ul className="fx-stagger mt-4 grid gap-2.5">
          {BAKE.map((b, i) => (
            <li key={b.name} style={at(i)} className="flex items-center gap-3">
              <span className={cx("text-body-2-medium", b.left ? "text-text-primary" : "text-text-tertiary line-through")}>{b.name}</span>
              <span className="ms-auto text-caption-1-medium text-text-tertiary tabular-nums">{b.left ? `${b.left} left` : "Sold out"}</span>
              <span className="h-1.5 w-14 overflow-hidden rounded-full bg-background-tertiary-default">
                <span className="fd-macro block h-full rounded-full bg-chart-8" style={at(i, { width: `${(b.left / b.of) * 100}%` })} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* 11 — Typeset menu. Staging: a filter doesn't delete rows, it steps the others back
   — they dim and slide aside so the matches stay in place. */
const MENU = [
  { section: "Small plates", items: [
    { name: "Burrata, blood orange, pistachio", price: 14, tags: ["veg", "gf"] },
    { name: "Crispy squid, lime aioli", price: 13, tags: [] },
    { name: "Charred leeks, romesco", price: 11, tags: ["veg", "gf", "spicy"] },
  ] },
  { section: "Mains", items: [
    { name: "Wild mushroom risotto", price: 22, tags: ["veg", "gf"] },
    { name: "Lamb shoulder, harissa yoghurt", price: 29, tags: ["spicy"] },
    { name: "Hake, brown butter, capers", price: 26, tags: ["gf"] },
  ] },
];
const FILTERS = [
  { id: "veg", label: "Vegetarian" },
  { id: "gf", label: "Gluten-free" },
  { id: "spicy", label: "Spicy" },
];

export function TypesetMenu() {
  const [filter, setFilter] = useState<string | null>(null);
  return (
    <FxCard label="Dinner menu" className="flex flex-col p-6">
      <p className="text-center text-caption-1-semibold uppercase tracking-[0.3em] text-text-tertiary">Osteria Lume</p>
      <h3 className="mt-1 text-center text-title-2-semibold text-text-primary">Tonight’s menu</h3>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5" role="group" aria-label="Dietary filter">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter((v) => (v === f.id ? null : f.id))}
            className={cx("fd-press rounded-full border px-2.5 py-1 text-caption-1-semibold", FOCUS, filter === f.id ? "border-text-primary bg-text-primary text-background-primary-default" : "border-border-button-default text-text-secondary")}
          >
            {f.label}
          </button>
        ))}
      </div>
      {MENU.map((s) => (
        <section key={s.section} className="mt-5">
          <p className="mb-2 text-caption-1-semibold uppercase tracking-wider text-text-tertiary">{s.section}</p>
          <ul className="grid gap-2">
            {s.items.map((it) => {
              const dim = filter !== null && !it.tags.includes(filter);
              return (
                <li key={it.name} data-dim={dim} className="fd-menu-row flex items-baseline gap-2 text-body-2-medium text-text-primary">
                  <span>{it.name}</span>
                  {it.tags.includes("veg") ? <RiLeafLine className="size-3.5 shrink-0 text-chart-7" aria-label="Vegetarian" /> : null}
                  <span className="mb-1 flex-1 border-b border-dotted border-separator-border" aria-hidden />
                  <span className="tabular-nums">{it.price}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </FxCard>
  );
}

/* 12 — Allergen check. Anticipation → exaggeration: a conflict makes the verdict give
   a short "no" shake; a safe dish just settles. */
const ALLERGENS = ["Gluten", "Dairy", "Nuts", "Shellfish", "Egg", "Soy"];
const CONTAINS = ["Dairy", "Nuts"];

export function AllergenCheck() {
  const [mine, setMine] = useState<string[]>(["Gluten"]);
  const hits = mine.filter((a) => CONTAINS.includes(a));
  return (
    <FxCard label="Allergen check: Greek salad" className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <Img src={FOOD.salad} alt="" className="size-14 shrink-0 rounded-2xl object-cover" />
        <div>
          <p className="text-headline-semibold text-text-primary">Greek salad, walnut crumb</p>
          <p className="text-caption-1-medium text-text-tertiary">Contains {CONTAINS.join(" · ").toLowerCase()}</p>
        </div>
      </div>
      <p className="mt-4 text-caption-1-semibold uppercase tracking-wider text-text-tertiary">I avoid</p>
      <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="My allergens">
        {ALLERGENS.map((a) => {
          const on = mine.includes(a);
          return (
            <button
              key={a}
              type="button"
              aria-pressed={on}
              onClick={() => setMine((v) => (on ? v.filter((x) => x !== a) : [...v, a]))}
              className={cx("fd-press rounded-full border px-2.5 py-1 text-caption-1-semibold", FOCUS, on ? "border-text-primary bg-text-primary text-background-primary-default" : "border-border-button-default text-text-secondary")}
            >
              {a}
            </button>
          );
        })}
      </div>
      <div
        key={hits.join() || "safe"}
        role="status"
        className={cx(
          "mt-4 flex items-center gap-3 rounded-2xl p-3",
          hits.length ? "fd-shake bg-background-tertiary-error text-text-error-primary" : "fd-boing bg-background-secondary-default text-text-primary",
        )}
      >
        {hits.length ? <RiAlertLine className="size-5 shrink-0" aria-hidden /> : <RiShieldCheckLine className="size-5 shrink-0 text-chart-7" aria-hidden />}
        <p className="text-body-2-semibold">{hits.length ? `Contains ${hits.join(" and ").toLowerCase()} — ask for it without` : "Safe for you as served"}</p>
      </div>
    </FxCard>
  );
}

/* 13 — Nutrition facts. Timing: numbers count up over ~1s on reveal, the %DV bars
   follow 120ms later so the eye reads value first, then proportion. */
const FACTS = [
  { k: "Total fat", v: 14, unit: "g", dv: 18, bold: true },
  { k: "Saturated fat", v: 4, unit: "g", dv: 20 },
  { k: "Sodium", v: 620, unit: "mg", dv: 27, bold: true },
  { k: "Total carbohydrate", v: 48, unit: "g", dv: 17, bold: true },
  { k: "Dietary fiber", v: 9, unit: "g", dv: 32 },
  { k: "Protein", v: 22, unit: "g", dv: 44, bold: true },
];

export function NutritionFacts() {
  return (
    <FxCard label="Nutrition facts: harvest bowl" className="p-5">
      {(play) => <NutritionBody play={play} />}
    </FxCard>
  );
}

function NutritionBody({ play }: { play: boolean }) {
  const kcal = useCount(460, play);
  return (
    <div className="rounded-xl border-2 border-text-primary p-3 text-text-primary">
      <p className="text-title-2-bold leading-none">Nutrition Facts</p>
      <p className="mt-1 border-b-8 border-text-primary pb-1 text-caption-1-medium">1 bowl (410 g) · Harvest bowl</p>
      <div className="flex items-end justify-between border-b-4 border-text-primary py-1">
        <p className="text-headline-bold">Calories</p>
        <p className="text-display-4-bold leading-none tabular-nums">{kcal}</p>
      </div>
      <p className="border-b border-text-primary py-0.5 text-end text-caption-2-bold">% Daily Value*</p>
      <ul>
        {FACTS.map((f, i) => (
          <li key={f.k} className="relative flex items-center justify-between border-b border-separator-border py-1 text-caption-1-medium">
            <span className="fd-dv absolute inset-y-0.5 start-0 rounded-sm bg-background-secondary-default" style={at(i, { width: `${f.dv}%` })} aria-hidden />
            <span className={cx("relative", f.bold ? "font-bold" : "ps-3")}>{f.k} <span className="font-normal tabular-nums">{f.v}{f.unit}</span></span>
            <span className="relative font-bold tabular-nums">{f.dv}%</span>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-caption-2-regular text-text-secondary">*Based on a 2,000 calorie diet.</p>
    </div>
  );
}

/* 14 — Dumplings by the piece, 1:1. Squash & stretch: each new dumpling pops in soft
   and bouncy, like dough. */
export function DumplingCount() {
  const [n, setN] = useState(6);
  return (
    <FxCard label="Dim sum by the piece" className="flex aspect-square w-full flex-col p-3">
      <Photo src={FOOD.dumplings} alt="A bamboo steamer of dumplings" />
      <Steam className="start-[35%] top-[10%] h-[40%] w-[30%]" />
      <div className="fx-glass-solid relative mt-auto rounded-2xl p-4">
        <div className="flex items-baseline justify-between">
          <h3 className="text-headline-semibold text-text-primary">Har gow · shrimp</h3>
          <p key={n} className="fd-drop text-headline-bold text-text-primary tabular-nums">{money(n * 1.4)}</p>
        </div>
        <div className="mt-2 flex min-h-5 flex-wrap gap-1" aria-hidden>
          {Array.from({ length: n }, (_, i) => <i key={i} className="fd-dumpling" />)}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-caption-1-medium text-text-tertiary">Steamed to order · 6 min</span>
          <Stepper label="Pieces" value={n} onChange={setN} min={2} max={12} />
        </div>
      </div>
    </FxCard>
  );
}
