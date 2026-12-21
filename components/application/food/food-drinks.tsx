"use client";

import { useEffect, useState } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowUpLine } from "@/components/foundations/icons/remix/RiArrowUpLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCupLine } from "@/components/foundations/icons/remix/RiCupLine";
import { RiDropLine } from "@/components/foundations/icons/remix/RiDropLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRestartLine } from "@/components/foundations/icons/remix/RiRestartLine";
import { RiSparkling2Line } from "@/components/foundations/icons/remix/RiSparkling2Line";
import { Button } from "@/components/base/buttons/button";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import { FxCard, Photo, vars } from "@/components/application/gallery/fx-kit";
import { FOCUS, FOOD, Stepper, at, mmss, money } from "./food-kit";

/* 15 — Your usual, 4:5. Slow in / slow out: the cup fills to the chosen size on an
   in-out curve; milk swaps colour without a cut. */
const SIZES = [
  { id: "S", oz: 8, fill: 0.55, price: 3.8 },
  { id: "M", oz: 12, fill: 0.75, price: 4.4 },
  { id: "L", oz: 16, fill: 0.95, price: 4.9 },
];
const MILKS = [
  { id: "Whole", tone: "var(--color-orange-200)" },
  { id: "Oat", tone: "var(--color-yellow-200)" },
  { id: "Almond", tone: "var(--color-orange-300)" },
];

export function YourUsual() {
  const [size, setSize] = useState(1);
  const [milk, setMilk] = useState(1);
  const s = SIZES[size];
  return (
    <FxCard label="Your usual: oat flat white" className="flex aspect-[4/5] w-full flex-col p-3">
      <Photo src={FOOD.latte} alt="A cappuccino with rosetta latte art" />
      <div className="fx-glass-solid relative mt-auto grid grid-cols-[auto_1fr] gap-4 rounded-2xl p-4">
        <div className="fd-cup relative h-24 w-16 overflow-hidden" aria-hidden>
          <span className="fd-cup-fill absolute inset-x-0 bottom-0 h-full origin-bottom" style={vars({ "--fill": s.fill, "--milk": MILKS[milk].tone })} />
          <span className="fd-cup-wave absolute inset-x-[-50%] h-3" style={vars({ "--fill": s.fill })} />
        </div>
        <div className="min-w-0">
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Your usual</p>
          <h3 className="text-headline-semibold text-text-primary">{MILKS[milk].id} flat white</h3>
          <div role="radiogroup" aria-label="Size" className="mt-2 flex gap-1">
            {SIZES.map((x, i) => (
              <button key={x.id} type="button" role="radio" aria-checked={i === size} aria-label={`${x.oz} oz`} onClick={() => setSize(i)} className={cx("fd-press size-8 rounded-full text-caption-1-bold", FOCUS, i === size ? "bg-text-primary text-background-primary-default" : "bg-background-secondary-default text-text-secondary")}>{x.id}</button>
            ))}
            <span className="mx-1 w-px bg-separator-border" aria-hidden />
            <div role="radiogroup" aria-label="Milk" className="flex gap-1">
              {MILKS.map((m, i) => (
                <button key={m.id} type="button" role="radio" aria-checked={i === milk} aria-label={`${m.id} milk`} onClick={() => setMilk(i)} className={cx("fd-press grid size-8 place-items-center rounded-full border", FOCUS, i === milk ? "border-text-primary" : "border-transparent")}>
                  <span className="size-5 rounded-full" style={{ background: m.tone }} />
                </button>
              ))}
            </div>
          </div>
          <Button size="small" className="fx-cta mt-3 w-full" trailingIcon={RiArrowRightLine}>Order ahead · {money(s.price)}</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 16 — Stamp card, CR80. Squash & stretch: each stamp is punched — it lands big,
   squashes flat, then settles; the tenth bursts. */
export function StampCard() {
  const [stamps, setStamps] = useState(7);
  const full = stamps >= 10;
  return (
    <FxCard label="Coffee loyalty card" className="flex aspect-[1.586/1] min-h-[14rem] w-full flex-col justify-between bg-background-secondary-default p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-caption-1-semibold uppercase tracking-[0.25em] text-text-tertiary">Kettle & Crow</p>
          <p className="text-title-3-semibold text-text-primary">{full ? "Next one’s on us" : `${10 - stamps} to a free coffee`}</p>
        </div>
        <RiCupLine className="size-6 text-foreground-icon-secondary" aria-hidden />
      </div>
      <ol className="grid grid-cols-5 gap-2" aria-label={`${stamps} of 10 stamps`}>
        {Array.from({ length: 10 }, (_, i) => (
          <li key={i} className={cx("grid aspect-square place-items-center rounded-full border-2 border-dashed", i < stamps ? "border-transparent" : "border-separator-border")}>
            {i < stamps ? (
              <span className={cx("grid size-full place-items-center rounded-full bg-text-primary text-background-primary-default", i === stamps - 1 && "fd-punch")}>
                {i === 9 ? <RiSparkling2Line className="size-4" aria-hidden /> : <RiCupLine className="size-4" aria-hidden />}
              </span>
            ) : <span className="text-caption-2-bold text-text-tertiary tabular-nums">{i + 1}</span>}
          </li>
        ))}
      </ol>
      <div className="flex gap-2">
        {full ? (
          <Button size="small" variant="secondary" leadingIcon={RiRestartLine} onClick={() => setStamps(0)}>Redeem & reset</Button>
        ) : (
          <Button size="small" onClick={() => setStamps((s) => s + 1)}>Stamp a coffee</Button>
        )}
      </div>
    </FxCard>
  );
}

/* 17 — Iced, 9:16 story. Secondary action: ice cubes bob out of phase while the
   swipe-up arrow anticipates — pulls down before it rises. */
export function IcedStory() {
  return (
    <FxCard label="Iced brown sugar latte, new this week" className="flex aspect-[9/16] w-full flex-col p-4">
      <Photo src={FOOD.iced} alt="An iced latte with milk swirling into coffee" />
      <div className="relative flex gap-1" aria-hidden>
        {[1, 1, 0.4, 0].map((v, i) => (
          <span key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-text-white/40">
            <span className={cx("block h-full origin-left bg-text-white", i === 2 && "fd-story")} style={{ transform: i === 2 ? undefined : `scaleX(${v})` }} />
          </span>
        ))}
      </div>
      <div className="relative mt-3 flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-full bg-background-primary-default text-text-primary"><RiCupLine className="size-4" aria-hidden /></span>
        <span className="fx-glass-solid rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Kettle & Crow · 2h</span>
      </div>
      <span className="fd-ice absolute end-[18%] top-[34%] size-6 rounded-md" style={at(0)} aria-hidden />
      <span className="fd-ice absolute end-[30%] top-[40%] size-4 rounded" style={at(1)} aria-hidden />
      <div className="fx-glass-solid relative mt-auto rounded-2xl p-4 text-center">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">New this week</p>
        <h3 className="mt-0.5 text-title-2-bold text-balance text-text-primary">Brown sugar oat cold brew</h3>
        <a href="#food-drinks" className={cx("fd-swipe mx-auto mt-3 flex w-fit flex-col items-center gap-0.5 rounded-lg text-caption-1-semibold text-text-primary", FOCUS)}>
          <RiArrowUpLine className="size-5" aria-hidden />Swipe up to order
        </a>
      </div>
    </FxCard>
  );
}

/* 18 — Aperitivo hour, 3:4. Secondary action: bubbles rise in the glass in random
   phase; the "open now" pill flips at 17:00 local time. */
export function AperitivoHour() {
  const bubbles = [12, 28, 44, 60, 76, 20, 52, 68];
  return (
    <FxCard label="Aperitivo hour, 5 to 7 pm" className="flex aspect-[3/4] w-full flex-col p-3">
      <Photo src={FOOD.spritz} alt="An orange spritz on a sunny terrace" />
      <div className="pointer-events-none absolute inset-x-[30%] bottom-[38%] top-[20%]" aria-hidden>
        {bubbles.map((x, i) => <i key={i} className="fd-bubble" style={at(i, { "--x": `${x}%` })} />)}
      </div>
      <span className="fx-glass-solid relative w-fit rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Daily 17:00–19:00</span>
      <div className="fx-glass-solid relative mt-auto rounded-2xl p-4">
        <h3 className="text-title-2-bold text-text-primary">Aperitivo hour</h3>
        <p className="text-body-2-regular text-text-secondary">Any spritz plus a plate of cicchetti.</p>
        <div className="mt-3 flex items-end justify-between">
          <p className="text-text-primary"><span className="text-title-1-bold tabular-nums">$11</span> <span className="text-body-2-medium text-text-tertiary line-through tabular-nums">$17</span></p>
          <Button size="small">Save a table</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 19 — Pairing, 16:9. Pose to pose: picking a dish swaps the wine — the old note
   exits left, the new one arrives from the right; the match bar re-grows. */
const PAIRS = [
  { dish: "Steak", wine: "Malbec, Mendoza 2020", note: "Dark plum and cocoa stand up to the char.", match: 94 },
  { dish: "Hake", wine: "Albariño, Rías Baixas", note: "Saline and citrus cut through brown butter.", match: 91 },
  { dish: "Risotto", wine: "Chardonnay, Côte de Beaune", note: "Toasty oak meets the mushrooms halfway.", match: 88 },
];

export function WinePairing() {
  const [i, setI] = useState(0);
  const p = PAIRS[i];
  return (
    <FxCard label="Sommelier pairing" className="relative aspect-auto w-full sm:aspect-video" lift={false}>
      <Photo src={FOOD.wine} alt="White wine being poured over vineyard hills" />
      <div className="relative flex h-full flex-col justify-end p-4 sm:p-6">
        <div className="fx-glass-solid w-full max-w-sm rounded-3xl p-5">
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Ask the sommelier</p>
          <div role="radiogroup" aria-label="Your dish" className="mt-2 flex gap-1 rounded-xl bg-background-secondary-default p-1">
            {PAIRS.map((x, k) => (
              <button key={x.dish} type="button" role="radio" aria-checked={k === i} onClick={() => setI(k)} className={cx("fd-press flex-1 rounded-lg py-1.5 text-caption-1-semibold", FOCUS, k === i ? "bg-background-primary-default text-text-primary shadow-xs" : "text-text-secondary")}>{x.dish}</button>
            ))}
          </div>
          <div key={i} className="fd-swap mt-4" aria-live="polite">
            <p className="text-headline-semibold text-text-primary">{p.wine}</p>
            <p className="mt-0.5 text-body-2-regular text-text-secondary">{p.note}</p>
            <div className="mt-3 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-background-tertiary-default">
                <div className="fd-grow h-full origin-left rounded-full bg-chart-5" style={{ width: `${p.match}%` }} />
              </div>
              <span className="text-caption-1-bold text-text-primary tabular-nums">{p.match}% match</span>
            </div>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 20 — Blender, 2:3. Anticipation: "Blend" crouches the jug, then it shakes hard
   and the colour of the mix becomes the average of what's inside. */
const FRUIT = [
  { id: "Strawberry", c: "var(--color-pink-400)" },
  { id: "Mango", c: "var(--color-yellow-400)" },
  { id: "Blueberry", c: "var(--color-indigo-400)" },
  { id: "Banana", c: "var(--color-yellow-200)" },
  { id: "Spinach", c: "var(--color-emerald-400)" },
];

export function SmoothieBlender() {
  const [picked, setPicked] = useState<number[]>([0, 3]);
  const [blend, setBlend] = useState(0);
  const mix = picked.length
    ? picked.reduce((acc, k, n) => (n === 0 ? FRUIT[k].c : `color-mix(in oklab, ${acc} ${Math.round((n / (n + 1)) * 100)}%, ${FRUIT[k].c})`), "")
    : "var(--color-background-tertiary-default)";
  return (
    <FxCard label="Build a smoothie" className="flex aspect-[2/3] w-full flex-col p-3">
      <Photo src={FOOD.smoothie} alt="A pink berry smoothie with a paper straw" />
      <div className="fx-glass-solid relative mt-auto rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <div key={blend} className={cx("relative h-16 w-12 shrink-0 overflow-hidden rounded-b-xl rounded-t-md border-2 border-text-primary", blend > 0 && "fd-blend")} aria-hidden>
            <span className="absolute inset-x-0 bottom-0 transition-[height,background-color] duration-500" style={{ height: `${20 + picked.length * 15}%`, background: mix }} />
          </div>
          <div className="min-w-0">
            <h3 className="text-headline-semibold text-text-primary">Make it yours</h3>
            <p className="text-caption-1-medium text-text-tertiary">{picked.length ? picked.map((k) => FRUIT[k].id).join(" + ") : "Pick up to 4"}</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Fruit">
          {FRUIT.map((f, k) => {
            const on = picked.includes(k);
            return (
              <button key={f.id} type="button" aria-pressed={on} disabled={!on && picked.length >= 4} onClick={() => setPicked((v) => (on ? v.filter((x) => x !== k) : [...v, k]))} className={cx("fd-press flex items-center gap-1.5 rounded-full border px-2 py-1 text-caption-1-semibold disabled:opacity-40", FOCUS, on ? "border-text-primary text-text-primary" : "border-border-button-default text-text-secondary")}>
                <span className="size-2.5 rounded-full" style={{ background: f.c }} aria-hidden />{f.id}
              </button>
            );
          })}
        </div>
        <Button className="mt-3 w-full" disabled={!picked.length} onClick={() => setBlend((b) => b + 1)}>Blend · {money(5.5 + picked.length * 0.75)}</Button>
      </div>
    </FxCard>
  );
}

/* 21 — Matcha ritual, 1:1. Timing: a stepped recipe with a whisk that zig-zags at a
   steady tempo — the rhythm *is* the instruction. */
const RITUAL = [
  { t: "Sift 2 g of matcha", s: 10 },
  { t: "Add 70 ml water at 80°C", s: 10 },
  { t: "Whisk in a quick W", s: 15 },
  { t: "Top with steamed oat milk", s: 10 },
];

export function MatchaRitual() {
  const [step, setStep] = useState(0);
  const [left, setLeft] = useState(RITUAL[0].s);
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setLeft((s) => {
      if (s > 1) return s - 1;
      setStep((k) => {
        const next = Math.min(RITUAL.length - 1, k + 1);
        if (next === k) setRun(false);
        setLeft(RITUAL[next].s);
        return next;
      });
      return 0;
    }), 1000);
    return () => clearInterval(id);
  }, [run]);
  return (
    <FxCard label="Matcha ritual, four steps" className="flex aspect-square min-h-[21rem] w-full flex-col p-5">
      <div className="flex items-center gap-3">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl">
          <Photo src={FOOD.matcha} />
        </div>
        <div>
          <p className="text-headline-semibold text-text-primary">Matcha ritual</p>
          <p className="text-caption-1-medium text-text-tertiary">Ceremonial grade · Uji</p>
        </div>
        <span className={cx("ms-auto text-title-2-bold text-chart-7", run && step === 2 && "fd-whisk")} aria-hidden>W</span>
      </div>
      <ol className="mt-4 grid gap-1.5">
        {RITUAL.map((r, i) => (
          <li key={r.t} className={cx("flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-body-2-medium transition-colors duration-200", i === step ? "bg-background-secondary-default text-text-primary" : i < step ? "text-text-tertiary" : "text-text-secondary")}>
            <span className={cx("grid size-5 place-items-center rounded-full text-caption-2-bold", i < step ? "bg-chart-7 text-text-white" : "border border-border-button-default")}>{i < step ? <RiCheckLine className="fd-boing size-3.5" aria-hidden /> : i + 1}</span>
            {r.t}
            {i === step ? <span className="ms-auto text-caption-1-semibold tabular-nums">{mmss(left)}</span> : null}
          </li>
        ))}
      </ol>
      <div className="mt-auto flex gap-2 pt-3">
        <Button className="flex-1" leadingIcon={run ? RiPauseFill : RiPlayFill} onClick={() => setRun((v) => !v)}>{run ? "Pause" : "Start"}</Button>
        <Button variant="secondary" iconOnly leadingIcon={RiRestartLine} aria-label="Restart" onClick={() => { setRun(false); setStep(0); setLeft(RITUAL[0].s); }} />
      </div>
    </FxCard>
  );
}

/* 22 — Lemonade stand, 4:5. Solid drawing: the glass tint deepens with sweetness,
   and the lemon wheel turns with the slider like it's on an axle. */
export function LemonadeStand() {
  const [sweet, setSweet] = useState(40);
  const label = sweet < 25 ? "Tart" : sweet < 55 ? "Balanced" : sweet < 80 ? "Sweet" : "Candy";
  return (
    <FxCard label="Fresh lemonade, set the sweetness" className="flex aspect-[4/5] w-full flex-col p-3">
      <Photo src={FOOD.lemonade} alt="A pitcher of lemonade with lemon slices and mint" />
      <div className="fx-glass-solid relative mt-auto rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <svg viewBox="-20 -20 40 40" className="size-11 shrink-0" style={{ transform: `rotate(${sweet * 3.6}deg)`, transition: "transform 400ms var(--fx-out)" }} aria-hidden>
            <circle r="18" className="fill-chart-8" />
            <circle r="15" className="fill-background-primary-default" opacity="0.6" />
            {Array.from({ length: 8 }, (_, i) => <line key={i} x2="0" y2="-15" transform={`rotate(${i * 45})`} strokeWidth="1.5" className="stroke-chart-8" />)}
          </svg>
          <div>
            <h3 className="text-headline-semibold text-text-primary">Pressed lemonade</h3>
            <p key={label} className="fd-drop text-body-2-medium text-text-secondary">{label} · {Math.round(sweet / 5)} g sugar</p>
          </div>
        </div>
        <Slider className="mt-3" aria-label="Sweetness" thumbLabel="Sweetness" value={sweet} onChange={(v) => setSweet(v as number)} minValue={0} maxValue={100} step={5} showTooltip={false} />
        <div className="mt-1 flex justify-between text-caption-2-medium text-text-tertiary"><span>Tart</span><span>Sweet</span></div>
      </div>
    </FxCard>
  );
}

/* 23 — Tasting flight, 3:2. Follow-through: tap a glass and it fills; the foam
   arrives a beat after the beer and overshoots before it settles. */
const FLIGHT = [
  { name: "Pils", abv: 4.8, ibu: 32, c: "var(--color-yellow-200)" },
  { name: "Hazy IPA", abv: 6.5, ibu: 45, c: "var(--color-yellow-400)" },
  { name: "Amber", abv: 5.6, ibu: 28, c: "var(--color-orange-300)" },
  { name: "Porter", abv: 6.2, ibu: 30, c: "var(--color-orange-800)" },
];

export function BeerFlight() {
  const [poured, setPoured] = useState<number[]>([0]);
  const [focus, setFocus] = useState(0);
  const f = FLIGHT[focus];
  return (
    <FxCard label="Tasting flight at Northside Taproom" className="grid w-full sm:grid-cols-[1.1fr_1fr]">
      <div className="relative aspect-[3/2] sm:aspect-auto"><Photo src={FOOD.beer} alt="A tasting flight of four beers" /></div>
      <div className="flex flex-col p-5">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Northside Taproom</p>
        <h3 className="text-title-3-semibold text-text-primary">Build a flight</h3>
        <div className="mt-4 flex items-end justify-between gap-2" role="group" aria-label="Glasses">
          {FLIGHT.map((b, i) => {
            const on = poured.includes(i);
            return (
              <button key={b.name} type="button" aria-pressed={on} aria-label={`${b.name}, ${on ? "poured" : "pour"}`} onClick={() => { setFocus(i); setPoured((v) => (on ? v : [...v, i])); }} className={cx("flex flex-col items-center gap-1 rounded-lg p-1", FOCUS)}>
                <span className="relative h-16 w-9 overflow-hidden rounded-b-lg rounded-t-sm border-2 border-text-primary" aria-hidden>
                  <span className="fd-beer absolute inset-x-0 bottom-0 h-[78%] origin-bottom" data-on={on} style={{ background: b.c }} />
                  <span className="fd-foam absolute inset-x-0 bottom-[78%] h-[16%] origin-bottom bg-background-primary-default" data-on={on} />
                </span>
                <span className={cx("text-caption-2-semibold", i === focus ? "text-text-primary" : "text-text-tertiary")}>{b.name}</span>
              </button>
            );
          })}
        </div>
        <dl key={focus} className="fd-swap mt-4 grid grid-cols-2 gap-2 rounded-xl bg-background-secondary-default p-3">
          <div><dt className="text-caption-1-medium text-text-tertiary">ABV</dt><dd className="text-headline-bold text-text-primary tabular-nums">{f.abv}%</dd></div>
          <div><dt className="text-caption-1-medium text-text-tertiary">IBU</dt><dd className="text-headline-bold text-text-primary tabular-nums">{f.ibu}</dd></div>
        </dl>
        <p className="mt-auto pt-3 text-body-2-semibold text-text-primary tabular-nums">{poured.length} of 4 · {money(poured.length * 3.5)}</p>
      </div>
    </FxCard>
  );
}

/* 24 — Single origin. Slow in / out: the flavour radar draws its outline, then fills;
   the tasting notes rise in after it. */
const AXES = [
  { k: "Acidity", v: 0.85 },
  { k: "Sweetness", v: 0.7 },
  { k: "Body", v: 0.45 },
  { k: "Bitterness", v: 0.25 },
  { k: "Aroma", v: 0.9 },
];

export function SingleOrigin() {
  const R = 42;
  const pt = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
    return [+(Math.cos(a) * R * v).toFixed(2), +(Math.sin(a) * R * v).toFixed(2)] as const;
  };
  const shape = AXES.map((a, i) => pt(i, a.v).join(",")).join(" ");
  return (
    <FxCard label="Single origin: Ethiopia Guji" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Single origin · light roast</p>
          <h3 className="text-title-3-semibold text-text-primary">Ethiopia Guji, natural</h3>
        </div>
        <p className="text-headline-bold text-text-primary tabular-nums">$19</p>
      </div>
      <svg viewBox="-76 -56 152 112" className="mx-auto mt-2 w-full max-w-72" role="img" aria-label={AXES.map((a) => `${a.k} ${Math.round(a.v * 10)} of 10`).join(", ")}>
        {[0.33, 0.66, 1].map((r) => (
          <polygon key={r} points={AXES.map((_, i) => pt(i, r).join(",")).join(" ")} fill="none" strokeWidth="0.5" className="stroke-separator-border" />
        ))}
        <polygon points={shape} className="fd-radar-fill fill-chart-3" opacity="0.25" />
        <polygon points={shape} fill="none" strokeWidth="1.6" strokeLinejoin="round" className="fx-draw stroke-chart-3" style={vars({ "--len": 260 })} pathLength={260} />
        {AXES.map((a, i) => {
          const [x, y] = pt(i, 1.24);
          return <text key={a.k} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-text-tertiary text-[6px] font-medium">{a.k}</text>;
        })}
      </svg>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {["Blueberry", "Jasmine", "Bergamot", "Cacao nib"].map((n, i) => (
          <li key={n} className="ent-rise rounded-full bg-background-secondary-default px-2.5 py-1 text-caption-1-semibold text-text-secondary" style={at(i + 8)}>{n}</li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 25 — Brew ratio. Timing: every gram of coffee re-times the pour bars; water is
   drawn as stacked pours so the ratio is visible, not just a number. */
export function BrewRatio() {
  const [grams, setGrams] = useState(18);
  const [ratio, setRatio] = useState(16);
  const water = grams * ratio;
  const pours = [0.2, 0.3, 0.25, 0.25];
  return (
    <FxCard label="Pour-over brew ratio" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-headline-semibold text-text-primary">V60 brew ratio</h3>
        <span className="rounded-full bg-background-secondary-default px-2 py-0.5 text-caption-1-bold text-text-secondary tabular-nums">1 : {ratio}</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-background-secondary-default p-3">
          <p className="text-caption-1-medium text-text-tertiary">Coffee</p>
          <p key={grams} className="fd-drop text-title-2-bold text-text-primary tabular-nums">{grams} g</p>
        </div>
        <div className="rounded-2xl bg-background-secondary-default p-3">
          <p className="text-caption-1-medium text-text-tertiary">Water</p>
          <p key={water} className="fd-drop text-title-2-bold text-text-primary tabular-nums">{water} g</p>
        </div>
      </div>
      <div className="mt-4 flex h-3 gap-0.5 overflow-hidden rounded-full" aria-hidden>
        {pours.map((p, i) => (
          <span key={`${i}${water}`} className="fd-grow h-full origin-left bg-chart-4" style={at(i, { flexGrow: p, opacity: 1 - i * 0.18 })} />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-caption-2-medium text-text-tertiary tabular-nums">
        {pours.map((p, i) => <span key={i}>{Math.round(water * p)} g</span>)}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <Stepper label="Coffee grams" value={grams} onChange={setGrams} min={10} max={40} format={(v) => `${v}g`} />
        <div role="radiogroup" aria-label="Ratio" className="flex gap-1">
          {[15, 16, 17].map((r) => (
            <button key={r} type="button" role="radio" aria-checked={r === ratio} onClick={() => setRatio(r)} className={cx("fd-press rounded-full px-2.5 py-1 text-caption-1-bold tabular-nums", FOCUS, r === ratio ? "bg-text-primary text-background-primary-default" : "bg-background-secondary-default text-text-secondary")}>1:{r}</button>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 26 — Steep timer, 3:2. Timing (linear) + colour: the ring runs honestly; the tea
   colour deepens the longer it steeps. */
const TEAS = [
  { id: "Green", s: 120, c: "var(--color-lime-300)" },
  { id: "Oolong", s: 180, c: "var(--color-orange-300)" },
  { id: "Black", s: 240, c: "var(--color-orange-800)" },
];

export function SteepTimer() {
  const [tea, setTea] = useState(0);
  const [left, setLeft] = useState(TEAS[0].s);
  const [run, setRun] = useState(false);
  const total = TEAS[tea].s;
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setLeft((s) => {
      if (s <= 1) { setRun(false); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [run]);
  const pick = (i: number) => { setTea(i); setLeft(TEAS[i].s); setRun(false); };
  const p = 1 - left / total;
  const r = 40;
  const len = 2 * Math.PI * r;
  return (
    <FxCard label="Tea steep timer" className="grid w-full sm:grid-cols-[1fr_1.1fr]">
      <div className="relative aspect-[3/2] sm:aspect-auto"><Photo src={FOOD.tea} alt="A glass teapot with dried flowers by a sunny window" /></div>
      <div className="flex flex-col items-center p-5">
        <div role="radiogroup" aria-label="Tea" className="flex w-full gap-1 rounded-xl bg-background-secondary-default p-1">
          {TEAS.map((t, i) => (
            <button key={t.id} type="button" role="radio" aria-checked={i === tea} onClick={() => pick(i)} className={cx("fd-press flex-1 rounded-lg py-1.5 text-caption-1-semibold", FOCUS, i === tea ? "bg-background-primary-default text-text-primary shadow-xs" : "text-text-secondary")}>{t.id}</button>
          ))}
        </div>
        <div className="relative my-4 grid size-32 place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="50" cy="50" r={r} fill="none" strokeWidth="6" className="stroke-background-tertiary-default" />
            <circle cx="50" cy="50" r={r} fill="none" strokeWidth="6" strokeLinecap="round" className="fd-linear-ring" stroke={TEAS[tea].c} strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
          </svg>
          <span className="absolute inset-6 rounded-full transition-[background-color] duration-1000" style={{ background: `color-mix(in oklab, ${TEAS[tea].c} ${Math.round(15 + p * 70)}%, transparent)` }} aria-hidden />
          <span className={cx("relative text-title-2-bold text-text-primary tabular-nums", left === 0 && "fd-boing")} role="timer">{left === 0 ? "Ready" : mmss(left)}</span>
        </div>
        <div className="flex w-full gap-2">
          <Button className="flex-1" leadingIcon={run ? RiPauseFill : RiPlayFill} disabled={left === 0} onClick={() => setRun((v) => !v)}>{run ? "Pause" : "Steep"}</Button>
          <Button variant="secondary" iconOnly leadingIcon={RiRestartLine} aria-label="Reset" onClick={() => pick(tea)} />
        </div>
      </div>
    </FxCard>
  );
}

/* 27 — Cocktail spec, receipt. Overlapping action: measures pour in one after
   another; the paper tears along a zig-zag edge. */
const SPEC = [
  { k: "Aperol", ml: 60 },
  { k: "Prosecco", ml: 90 },
  { k: "Soda", ml: 30 },
];

export function CocktailSpec() {
  const [batch, setBatch] = useState(1);
  return (
    <FxCard label="House spritz spec" className="fd-receipt flex flex-col bg-background-secondary-default p-5 pb-8 font-mono">
      <p className="text-center text-caption-1-semibold uppercase tracking-[0.3em] text-text-tertiary">House spec · No. 04</p>
      <h3 className="mt-1 text-center text-title-3-semibold text-text-primary">Classic spritz</h3>
      <p className="text-center text-caption-1-medium text-text-tertiary">Wine glass · lots of ice · orange wheel</p>
      <div className="my-4 border-t border-dashed border-separator-border" aria-hidden />
      <ul className="grid gap-3">
        {SPEC.map((s, i) => (
          <li key={s.k}>
            <div className="flex justify-between text-body-2-medium text-text-primary">
              <span>{s.k}</span><span key={batch} className="fd-drop tabular-nums">{s.ml * batch} ml</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-background-tertiary-default">
              <div className="fx-bar h-full rounded-full bg-chart-8" style={at(i, { width: `${(s.ml / 90) * 100}%` })} />
            </div>
          </li>
        ))}
      </ul>
      <div className="my-4 border-t border-dashed border-separator-border" aria-hidden />
      <div className="flex items-center justify-between">
        <span className="text-caption-1-medium text-text-tertiary">Batch for</span>
        <Stepper label="Servings" value={batch} onChange={setBatch} min={1} max={8} format={(v) => `${v}×`} />
      </div>
    </FxCard>
  );
}

/* 28 — Today's sips. Follow-through: each cup logged makes the caffeine wave rise and
   slosh past its level before it settles. */
const LIMIT = 400;
const DRINKS = [
  { k: "Espresso", mg: 65 },
  { k: "Filter", mg: 120 },
  { k: "Matcha", mg: 70 },
  { k: "Water", mg: 0 },
];

export function CaffeineTracker() {
  const [log, setLog] = useState<number[]>([0, 1]);
  const mg = log.reduce((s, k) => s + DRINKS[k].mg, 0);
  const water = log.filter((k) => k === 3).length;
  const pct = Math.min(1, mg / LIMIT);
  return (
    <FxCard label="Today’s caffeine and water" className="flex flex-col p-5">
      <div className="flex items-start gap-4">
        <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-2xl border border-border-button-default bg-background-secondary-default" role="meter" aria-label="Caffeine today" aria-valuemin={0} aria-valuemax={LIMIT} aria-valuenow={mg}>
          <span key={mg} className="fd-slosh absolute inset-x-0 bottom-0 bg-chart-6/70" style={{ height: `${pct * 100}%` }} />
          <span className="absolute inset-x-0 border-t border-dashed border-text-error-primary" style={{ bottom: "100%", transform: "translateY(2px)" }} aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Today</p>
          <p className="text-title-1-bold text-text-primary tabular-nums">{mg}<span className="text-body-2-medium text-text-tertiary"> / {LIMIT} mg</span></p>
          <p className={cx("text-body-2-medium", mg > LIMIT * 0.8 ? "text-text-error-primary" : "text-text-secondary")}>{mg > LIMIT * 0.8 ? "Maybe switch to decaf" : `${LIMIT - mg} mg to spare`}</p>
          <p className="mt-1 flex items-center gap-1 text-caption-1-medium text-text-tertiary"><RiDropLine className="size-3.5 text-chart-4" aria-hidden />{water} glass{water === 1 ? "" : "es"} of water</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-1.5">
        {DRINKS.map((d, k) => (
          <button key={d.k} type="button" onClick={() => setLog((v) => [...v, k])} className={cx("fd-press flex flex-col items-center rounded-xl border border-border-button-default py-2 hover:bg-background-secondary-hover", FOCUS)}>
            <span className="text-caption-1-semibold text-text-primary">{d.k}</span>
            <span className="text-caption-2-medium text-text-tertiary tabular-nums">{d.mg ? `+${d.mg}` : "+1"}</span>
          </button>
        ))}
      </div>
      <Button variant="ghost" size="small" className="mt-2 self-start" leadingIcon={RiRestartLine} onClick={() => setLog([])}>Reset day</Button>
    </FxCard>
  );
}
