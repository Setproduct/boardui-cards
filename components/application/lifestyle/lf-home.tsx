"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBookOpenLine } from "@/components/foundations/icons/remix/RiBookOpenLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiDropLine } from "@/components/foundations/icons/remix/RiDropLine";
import { RiHeartFill } from "@/components/foundations/icons/remix/RiHeartFill";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiShoppingBag3Line } from "@/components/foundations/icons/remix/RiShoppingBag3Line";
import { RiSparkling2Fill } from "@/components/foundations/icons/remix/RiSparkling2Fill";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  Eyebrow,
  FOCUS,
  FxCard,
  Media,
  Ring,
  Seg,
  Shot,
  Stat,
  tint,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/lifestyle/lf-kit";

/* 01 · Home hero · 21:9. The photo breathes in over 24s — slow in / out — so
   the card feels like a room with air moving through it, not a banner. */
export function HomeHero() {
  return (
    <FxCard label="The daylight edit" className="relative aspect-[4/5] sm:aspect-[21/9]">
      <Shot slug="living-room" className="lf-drift" />
      <div className="lf-veil-s absolute inset-0 max-sm:hidden" />
      <div className="lf-veil-b absolute inset-0 sm:hidden" />
      <div className="relative flex h-full max-w-md flex-col justify-end gap-4 p-6 sm:justify-center sm:p-10">
        <Eyebrow>Spring 2027 · Home edit</Eyebrow>
        <h3 className="text-title-1-semibold text-text-primary sm:text-display-4-semibold">Slow living,<br />in daylight.</h3>
        <p className="max-w-[36ch] text-body-regular text-text-secondary">Linen, oak and boucle in the colours of a 9 a.m. window. Forty pieces, one calm room.</p>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" trailingIcon={RiArrowRightLine} className="fx-cta">Shop the room</Button>
          <Button variant="secondary">Lookbook</Button>
        </div>
        <div className="mt-2 flex gap-6 max-sm:hidden">
          <Stat label="Pieces" value="40" />
          <Stat label="Materials" value="6" />
          <Stat label="From" value="$24" />
        </div>
      </div>
    </FxCard>
  );
}

/* 02 · Bedding product · 4:5. Pick a colour: the swatch squashes on landing
   and the bed takes on its tint, so the choice is felt in the photo too. */
const LINENS = [
  { k: "Oat", tone: 8 },
  { k: "Sage", tone: 7 },
  { k: "Clay", tone: 3 },
  { k: "Mist", tone: 4 },
] as const;
export function LinenBed() {
  const [pick, setPick] = useState(0);
  const [bump, setBump] = useState(0);
  const tone = LINENS[pick]!.tone;
  return (
    <FxCard label="Stonewashed linen set" className="relative aspect-[4/5]">
      <Shot slug="linen-bed" />
      <div className="absolute inset-0 transition-[background-color] duration-700" style={{ background: `color-mix(in srgb, var(--color-chart-${tone}) 14%, transparent)`, mixBlendMode: "multiply" }} aria-hidden />
      <div className="absolute start-4 top-4"><Chip color="gray" variant="caption">Bestseller</Chip></div>
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid rounded-2xl p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-headline-semibold text-text-primary">Stonewashed linen set</p>
              <p className="text-body-2-medium text-text-tertiary">Double · 3 pieces · {LINENS[pick]!.k}</p>
            </div>
            <p className="text-headline-semibold text-text-primary tabular-nums">$189</p>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <div role="radiogroup" aria-label="Colour" className="flex gap-2">
              {LINENS.map((l, i) => (
                <button
                  key={l.k}
                  type="button"
                  role="radio"
                  aria-checked={pick === i}
                  aria-label={l.k}
                  onClick={() => { setPick(i); setBump((b) => b + 1); }}
                  className={cx("grid size-8 cursor-pointer place-items-center rounded-full ring-offset-2 ring-offset-background-primary-default transition-shadow duration-200", pick === i ? "ring-2 ring-text-primary" : "ring-0", FOCUS)}
                >
                  <span key={pick === i ? bump : undefined} className={cx("size-6 rounded-full border border-border-button-default", pick === i && bump > 0 && "lf-boing")} style={tint(l.tone, 55)} />
                </button>
              ))}
            </div>
            <Button variant="primary" size="small" leadingIcon={RiShoppingBag3Line}>Add</Button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 03 · Object · 1:1. Four sparkles twinkle off-beat around the vase —
   appeal: the object is the hero, the sparkle only says "handmade". */
const SPARKS = [
  { x: "22%", y: "22%", s: 18 },
  { x: "70%", y: "16%", s: 12 },
  { x: "78%", y: "52%", s: 16 },
  { x: "18%", y: "58%", s: 10 },
];
export function VaseProduct() {
  const [saved, setSaved] = useState(false);
  return (
    <FxCard label="Speckled vase" className="relative aspect-square">
      <Shot slug="ceramic-vase" />
      {SPARKS.map((s, i) => (
        <RiSparkling2Fill key={i} className="lf-sparkle absolute text-chart-8" style={{ insetInlineStart: s.x, top: s.y, width: s.s, height: s.s, ...vars({ "--i": i }) }} aria-hidden />
      ))}
      <div className="absolute inset-x-4 top-4 flex items-start justify-between">
        <Chip color="yellow" variant="caption">Handmade · 1 of 40</Chip>
        <button
          type="button"
          aria-pressed={saved}
          aria-label={saved ? "Remove from saved" : "Save"}
          onClick={() => setSaved((v) => !v)}
          className={cx("lf-save fx-glass-solid grid size-9 cursor-pointer place-items-center rounded-full", FOCUS)}
        >
          {saved ? <RiHeartFill className="size-4 text-chart-3-active" aria-hidden /> : <RiHeartLine className="size-4 text-foreground-icon-primary" aria-hidden />}
        </button>
      </div>
      <div className="lf-veil-b absolute inset-x-0 bottom-0 h-1/2" />
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-title-3-semibold text-text-primary">Dune vase</p>
          <p className="text-body-2-medium text-text-secondary">Stoneware · 24 cm</p>
        </div>
        <p className="text-title-3-semibold text-text-primary tabular-nums">$68</p>
      </div>
    </FxCard>
  );
}

/* 04 · Reading · 3:4. One book, one progress bar that overshoots and settles
   (follow-through), one button that knows the page. */
export function ReadingNook() {
  const pages = 342;
  const at = 212;
  return (
    <FxCard label="Currently reading" className="flex flex-col">
      <Media slug="reading-nook" ratio="4/3">
        <div className="absolute start-4 top-4"><Chip color="gray" variant="caption">Sunday nook</Chip></div>
      </Media>
      <div className="flex flex-1 flex-col p-5">
        <Eyebrow>Currently reading</Eyebrow>
        <p className="mt-1 text-title-3-semibold text-text-primary">The Art of Stillness</p>
        <p className="text-body-2-medium text-text-tertiary">Pico Iyer · 41 min left</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-background-tertiary-default">
          <div className="fx-bar h-full rounded-full bg-chart-1" style={{ width: `${(at / pages) * 100}%` }} />
        </div>
        <div className="mt-1.5 flex justify-between text-caption-1-medium text-text-tertiary tabular-nums">
          <span>p. {at}</span><span>{Math.round((at / pages) * 100)}%</span>
        </div>
        <Button variant="secondary" size="small" className="mt-4 self-start" leadingIcon={RiBookOpenLine}>Continue · p. {at}</Button>
      </div>
    </FxCard>
  );
}

/* 05 · Morning routine. A checklist where each tick squashes, the label
   strikes through, and the count rolls — squash & stretch on every win. */
const ROUTINE = ["Open the windows", "Make the bed", "Pour-over coffee", "Ten minutes of stretching", "Write three lines"];
export function MorningRoutine() {
  const [done, setDone] = useState<number[]>([0, 1]);
  const pct = done.length / ROUTINE.length;
  return (
    <FxCard label="Morning routine" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Morning · 07:10</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Slow start</p>
        </div>
        <Ring pct={pct} size={48} width={6} stroke="stroke-chart-2">
          <span className="text-caption-1-semibold text-text-primary tabular-nums">{done.length}/{ROUTINE.length}</span>
        </Ring>
      </div>
      <ul className="mt-3 flex flex-col" role="list">
        {ROUTINE.map((r, i) => {
          const on = done.includes(i);
          return (
            <li key={r}>
              <button
                type="button" role="checkbox" aria-checked={on} data-checked={on}
                onClick={() => setDone((d) => (on ? d.filter((x) => x !== i) : [...d, i]))}
                className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-lg px-1 py-2 text-start", FOCUS)}
              >
                <span className={cx("fx-check-box grid size-5 shrink-0 place-items-center rounded-md border transition-colors duration-200", on ? "border-chart-2-active bg-chart-2" : "border-border-button-hover")}>
                  <svg viewBox="0 0 16 16" className="size-3" aria-hidden><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark text-text-primary" /></svg>
                </span>
                <span className={cx("fx-strike text-body-medium", on ? "text-text-tertiary" : "text-text-primary")}>{r}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 06 · Plant care. Anticipation (the can tips back before it pours),
   squash & stretch (drops stretch, then splat), follow-through (the leaves
   sway after the water lands). Drawn, not photographed, so every part moves. */
export function PlantCare() {
  const [days, setDays] = useState(6);
  const [pour, setPour] = useState(0);
  const thirsty = days >= 5;
  const water = () => { setPour((p) => p + 1); setDays(0); };
  const replay = pour ? { "data-replay": "" } : {};
  return (
    <FxCard label="Plant care: Monstera" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Plant care</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Monstera</p>
          <p className="text-body-2-medium text-text-tertiary">Living room · bright, indirect</p>
        </div>
        <Chip color={thirsty ? "orange" : "lime"} variant="caption">{thirsty ? "Thirsty" : "Happy"}</Chip>
      </div>
      <div className="relative mx-auto my-3 h-40 w-56">
        <svg viewBox="0 0 220 160" className="absolute inset-0 size-full" aria-hidden>
          <g key={`leaf-${pour}`} {...replay}>
            <g className="lf-leaf" style={{ transformOrigin: "110px 112px" }} {...replay}>
              <path d="M110 112 C 80 100, 58 70, 70 40 C 92 52, 108 80, 110 112Z" className="fill-chart-7" />
              <path d="M110 112 C 140 98, 166 70, 156 36 C 130 50, 112 80, 110 112Z" className="fill-chart-7-active" />
              <path d="M110 112 C 104 80, 108 46, 120 22 C 132 48, 124 84, 110 112Z" className="fill-chart-2" />
            </g>
          </g>
          <path d="M80 112 h60 l-8 40 h-44 Z" className="fill-chart-3" style={{ opacity: 0.55 }} />
          <rect x="76" y="106" width="68" height="10" rx="3" className="fill-chart-3" />
        </svg>
        <div key={`can-${pour}`} className="lf-can absolute end-0 top-0" {...replay}>
          <svg viewBox="0 0 60 44" className="h-11 w-16" aria-hidden>
            <path d="M14 14 h26 v22 a4 4 0 0 1 -4 4 h-18 a4 4 0 0 1 -4 -4Z" className="fill-chart-4" />
            <path d="M14 18 L2 8" strokeWidth="4" strokeLinecap="round" className="stroke-chart-4" />
            <path d="M40 18 c10 0 10 16 0 16" fill="none" strokeWidth="3" className="stroke-chart-4-active" />
          </svg>
        </div>
        {[0, 1, 2].map((i) => (
          <span key={`${pour}-${i}`} className="lf-drop absolute top-12 h-3 w-2 rounded-full bg-chart-4" style={{ insetInlineEnd: `${54 + i * 9}%`, animationDelay: `${260 + i * 110}ms` }} {...replay} aria-hidden />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="flex justify-between text-caption-1-medium text-text-tertiary"><span>Soil moisture</span><span className="tabular-nums">{days === 0 ? "Just watered" : `${days} days ago`}</span></div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-background-tertiary-default">
            <div className="h-full rounded-full bg-chart-4 transition-[width] duration-700 [transition-timing-function:var(--fx-spring)]" style={{ width: `${Math.max(8, 100 - days * 15)}%` }} />
          </div>
        </div>
        <Button variant="primary" size="small" leadingIcon={RiDropLine} onClick={water}>Water</Button>
      </div>
    </FxCard>
  );
}

/* 07 · Shoppable shelf · 4:5. Three hotspots breathe out of sync; the
   popover grows from the dot it belongs to (staging). */
const SPOTS = [
  { x: 22, y: 50, name: "Terracotta pot", price: "$18", origin: "0% 0%" },
  { x: 50, y: 62, name: "Painted planter", price: "$34", origin: "50% 0%" },
  { x: 80, y: 64, name: "Glazed pot · red", price: "$29", origin: "100% 0%" },
];
export function ShelfHotspots() {
  const [open, setOpen] = useState<number | null>(1);
  return (
    <FxCard label="Shop the shelf" className="relative aspect-[4/5]">
      <Shot slug="houseplants" />
      <div className="lf-veil-t absolute inset-0" />
      <div className="relative p-5">
        <Eyebrow>Shop the shelf</Eyebrow>
        <p className="mt-1 text-title-3-semibold text-text-primary">Windowsill jungle</p>
      </div>
      {SPOTS.map((s, i) => (
        <div key={s.name} className="absolute" style={{ insetInlineStart: `${s.x}%`, top: `${s.y}%` }}>
          <button
            type="button"
            aria-expanded={open === i}
            aria-label={`${s.name}, ${s.price}`}
            onClick={() => setOpen((o) => (o === i ? null : i))}
            className="fx-hotspot fx-pulse -ms-3.5 -mt-3.5 grid size-7 cursor-pointer place-items-center rounded-full bg-background-primary-default text-text-primary shadow-md outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
            style={vars({ "--i": i })}
          >
            {open === i ? <RiCloseLine className="size-4" aria-hidden /> : <RiAddLine className="size-4" aria-hidden />}
          </button>
          {open === i ? (
            <div className="fx-pop fx-glass-solid absolute top-6 w-40 rounded-xl p-3 shadow-lg" style={{ transformOrigin: s.origin, insetInlineStart: s.x > 66 ? "auto" : s.x > 33 ? "-5rem" : "-0.75rem", insetInlineEnd: s.x > 66 ? "-0.75rem" : "auto" }}>
              <p className="text-body-2-semibold text-text-primary">{s.name}</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-body-2-medium text-text-secondary tabular-nums">{s.price}</span>
                <span className="text-caption-1-semibold text-text-primary">Add +</span>
              </div>
            </div>
          ) : null}
        </div>
      ))}
    </FxCard>
  );
}

/* 08 · Candle ad · 9:16. A warm glow breathes over the wick off-beat —
   secondary action that makes a still photo feel lit. */
export function CandleAd() {
  return (
    <FxCard label="Fig and cedar candle" className="relative aspect-[9/16] max-h-[38rem]">
      <Shot slug="candle" />
      <span className="fx-flicker pointer-events-none absolute" style={{ left: "47%", top: "45%" }} aria-hidden />
      <div className="lf-veil-t absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-6">
        <div>
          <Eyebrow>Fig &amp; cedar · 220 g</Eyebrow>
          <p className="mt-2 text-title-1-semibold text-text-primary">Sixty hours<br />of evening.</p>
        </div>
        <div className="fx-glass-solid flex items-center justify-between gap-3 rounded-2xl p-3">
          <div>
            <p className="text-caption-1-medium text-text-tertiary">Soy wax · cotton wick</p>
            <p className="text-headline-semibold text-text-primary tabular-nums">$42</p>
          </div>
          <Button variant="primary" size="small" trailingIcon={RiArrowRightLine} className="fx-cta">Shop</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 09 · Bath ritual · 3:2. Bubbles rise at their own speed (secondary
   action) while you pick the scent — the main action stays in the panel. */
const BUBBLES = [
  { x: "12%", s: 14, d: "7s", sway: "12px" },
  { x: "28%", s: 8, d: "5.5s", sway: "-8px" },
  { x: "46%", s: 18, d: "8s", sway: "14px" },
  { x: "64%", s: 10, d: "6s", sway: "-10px" },
  { x: "82%", s: 12, d: "7.5s", sway: "8px" },
];
export function BathRitual() {
  const [scent, setScent] = useState<"lav" | "euc" | "rose">("euc");
  return (
    <FxCard label="Bath ritual" className="relative aspect-[3/2] min-h-72">
      <Shot slug="bath-ritual" />
      <div className="lf-cq pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {BUBBLES.map((b, i) => (
          <span key={i} className="lf-bubble" style={{ insetInlineStart: b.x, width: b.s, height: b.s, ...vars({ "--i": i, "--d": b.d, "--sway": b.sway }) }} />
        ))}
      </div>
      <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:end-3 sm:w-72">
        <div className="fx-glass-solid rounded-2xl p-4">
          <Eyebrow>Evening ritual · 20 min</Eyebrow>
          <p className="mt-1 text-headline-semibold text-text-primary">Run a bath at 38°</p>
          <Seg label="Scent" value={scent} onChange={setScent} className="mt-3 w-full" options={[["lav", "Lavender"], ["euc", "Eucalyptus"], ["rose", "Rose"]]} />
          <Button variant="primary" size="small" className="mt-3 w-full" leadingIcon={RiPlayFill}>Start playlist</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 10 · Mood lighting · 16:9. A real slider warms the photo. The overlay
   eases over 700ms — slow in / out — so it reads as a dimmer, not a switch. */
const SCENES = [
  { k: "Morning", v: 10 },
  { k: "Dinner", v: 60 },
  { k: "Film", v: 90 },
] as const;
export function MoodLighting() {
  const [warmth, setWarmth] = useState(35);
  return (
    <FxCard label="Mood lighting" className="grid md:grid-cols-[1.4fr_1fr]">
      <div className="relative min-h-56 overflow-hidden">
        <Shot slug="kitchen-morning" />
        <div className="lf-warmth absolute inset-0 bg-chart-8" style={{ opacity: (warmth / 100) * 0.45 }} aria-hidden />
        <div className="absolute inset-0 bg-background-full transition-opacity duration-700" style={{ opacity: Math.max(0, (warmth - 50) / 100) * 0.5 }} aria-hidden />
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div>
          <Eyebrow>Kitchen · 3 lamps</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary tabular-nums">{2700 + Math.round((100 - warmth) * 35)} K</p>
          <p className="text-body-2-medium text-text-tertiary">{warmth < 34 ? "Crisp daylight" : warmth < 67 ? "Golden hour" : "Candle warm"}</p>
        </div>
        <Slider label="Warmth" value={warmth} onChange={(v) => setWarmth(v as number)} minValue={0} maxValue={100} showTooltip={false} />
        <div className="flex gap-2">
          {SCENES.map((s) => (
            <button
              key={s.k}
              type="button"
              aria-pressed={Math.abs(warmth - s.v) < 3}
              onClick={() => setWarmth(s.v)}
              className={cx("flex-1 cursor-pointer rounded-xl border px-2 py-2 text-body-2-semibold transition-colors duration-150", Math.abs(warmth - s.v) < 3 ? "border-text-primary bg-background-secondary-default text-text-primary" : "border-border-button-default text-text-secondary hover:bg-background-secondary-default", FOCUS)}
            >
              {s.k}
            </button>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 11 · Focus block · split. The second hand ticks on a spring — it lands a
   hair past the mark and settles back, the follow-through of a real watch. */
export function DeskFocus() {
  const reduced = usePrefersReducedMotion();
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [reduced]);
  return (
    <FxCard label="Focus block" className="grid sm:grid-cols-2">
      <div className="relative min-h-52">
        <Shot slug="desk-setup" />
      </div>
      <div className="flex flex-col items-start gap-4 p-5">
        <div className="flex w-full items-start justify-between gap-3">
          <div>
            <Eyebrow>Home office</Eyebrow>
            <p className="mt-1 text-title-3-semibold text-text-primary">Deep work · 45 min</p>
            <p className="text-body-2-medium text-text-tertiary">Phone in the other room</p>
          </div>
          <div className="relative size-20 shrink-0 rounded-full border border-border-button-default bg-background-secondary-default" aria-hidden>
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="absolute start-1/2 top-1 h-1.5 w-px -translate-x-1/2 bg-text-tertiary" style={{ transform: `rotate(${i * 30}deg)`, transformOrigin: "50% 36px" }} />
            ))}
            <span className="absolute bottom-1/2 start-1/2 -ms-[1.5px] h-5 w-[3px] rounded-full bg-text-primary" style={{ transformOrigin: "50% 100%", transform: "rotate(300deg)" }} />
            <span className="absolute bottom-1/2 start-1/2 -ms-px h-7 w-0.5 rounded-full bg-text-primary" style={{ transformOrigin: "50% 100%", transform: "rotate(60deg)" }} />
            <span className="lf-hand absolute bottom-1/2 start-1/2 -ms-px h-8 w-0.5 rounded-full bg-chart-3-active" style={{ transform: `rotate(${sec * 6}deg)` }} />
            <span className="absolute start-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart-3-active" />
          </div>
        </div>
        <ul className="flex flex-wrap gap-1.5" role="list">
          {["Lo-fi playlist", "Do not disturb", "Window open"].map((t) => <li key={t}><Chip color="soft" variant="caption">{t}</Chip></li>)}
        </ul>
        <Button variant="primary" size="small" className="mt-auto" leadingIcon={RiPlayFill}>Start focus</Button>
      </div>
    </FxCard>
  );
}

/* 12 · Room palette. Five columns grow up in turn (overlapping action);
   tap one and it takes the room — flex grows on a spring. */
const PALETTE = [
  { k: "Oat milk", tone: 8, pct: 52 },
  { k: "Sage", tone: 7, pct: 40 },
  { k: "Clay", tone: 3, pct: 46 },
  { k: "Mist", tone: 4, pct: 38 },
  { k: "Dusk", tone: 9, pct: 34 },
];
export function RoomPalette() {
  const [on, setOn] = useState(0);
  return (
    <FxCard label="Living room palette" className="flex flex-col p-5">
      <Eyebrow>Palette · living room</Eyebrow>
      <p className="mt-1 text-title-3-semibold text-text-primary">Warm minimal</p>
      <div className="mt-4 flex h-44 gap-1.5">
        {PALETTE.map((p, i) => (
          <button
            key={p.k}
            type="button"
            aria-pressed={on === i}
            onClick={() => setOn(i)}
            className={cx("fx-bar-y relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-xl p-2 text-start transition-[flex-grow] duration-500 [transition-timing-function:var(--fx-spring)]", FOCUS)}
            style={{ ...tint(p.tone, p.pct), flexGrow: on === i ? 4 : 1, flexBasis: 0, ...vars({ "--i": i }) }}
          >
            <span className={cx("text-caption-1-semibold text-text-primary transition-opacity duration-200", on === i ? "opacity-100" : "opacity-0")}>{p.k}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-body-2-medium text-text-tertiary">60 · 30 · 10 — walls, textiles, accents.</p>
    </FxCard>
  );
}

/* 13 · Editorial quote. Hover and every letter hops a beat after the last —
   overlapping action turned into typography. */
export function QuoteCard() {
  const words = ["Less,", "but", "better."];
  let n = 0;
  return (
    <FxCard label="Quote: less, but better" className="flex min-h-64 flex-col justify-between bg-background-secondary-default p-6">
      <Eyebrow>Design notes · 04</Eyebrow>
      <p className="text-display-4-semibold text-text-primary" aria-label="Less, but better.">
        {words.map((w) => (
          <span key={w} className="lf-letters me-3 inline-block whitespace-nowrap" aria-hidden>
            {w.split("").map((ch) => <span key={n} style={vars({ "--i": n++ })}>{ch}</span>)}
          </span>
        ))}
      </p>
      <div className="flex items-center justify-between">
        <p className="text-body-2-medium text-text-secondary">— Dieter Rams</p>
        <span className="text-caption-1-medium text-text-tertiary">Hover me</span>
      </div>
    </FxCard>
  );
}

/* 14 · Declutter tracker. Each room's bar overshoots and settles
   (follow-through); the total sits in a ring above them. */
const ROOMS = [
  { k: "Kitchen", v: 0.82, c: "bg-chart-2" },
  { k: "Wardrobe", v: 0.46, c: "bg-chart-3" },
  { k: "Desk", v: 0.94, c: "bg-chart-1" },
  { k: "Hallway", v: 0.3, c: "bg-chart-8" },
];
export function DeclutterTracker() {
  const avg = ROOMS.reduce((s, r) => s + r.v, 0) / ROOMS.length;
  return (
    <FxCard label="Declutter tracker" className="flex flex-col p-5">
      <div className="flex items-center gap-4">
        <Ring pct={avg} size={72} width={8} stroke="stroke-chart-2">
          <span className="text-body-semibold text-text-primary tabular-nums">{Math.round(avg * 100)}%</span>
        </Ring>
        <div>
          <Eyebrow>Spring declutter</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">112 things gone</p>
          <p className="text-body-2-medium text-text-tertiary">23 donated this week</p>
        </div>
      </div>
      <ul className="mt-4 flex flex-col gap-3" role="list">
        {ROOMS.map((r, i) => (
          <li key={r.k}>
            <div className="flex justify-between text-body-2-medium"><span className="text-text-secondary">{r.k}</span><span className="text-text-primary tabular-nums">{Math.round(r.v * 100)}%</span></div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-background-tertiary-default">
              <div className={cx("fx-bar h-full rounded-full", r.c)} style={{ width: `${r.v * 100}%`, ...vars({ "--i": i }) }} />
            </div>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 15 · Weekly reset. Pick a day: its chores deal in one by one (overlapping
   action), re-keyed so the stagger replays on each tap. */
const WEEK: { d: string; tasks: string[] }[] = [
  { d: "Mon", tasks: ["Laundry", "Water plants"] },
  { d: "Tue", tasks: ["Groceries"] },
  { d: "Wed", tasks: ["Bathroom", "Change towels"] },
  { d: "Thu", tasks: ["Floors"] },
  { d: "Fri", tasks: ["Fresh flowers", "Fridge clear-out"] },
  { d: "Sat", tasks: ["Farmers market", "Bake bread", "Call grandma"] },
  { d: "Sun", tasks: ["Reset the week", "Meal prep"] },
];
export function WeeklyReset() {
  const [day, setDay] = useState(5);
  return (
    <FxCard label="Weekly reset" className="flex flex-col p-5">
      <Eyebrow>Weekly reset</Eyebrow>
      <p className="mt-1 text-title-3-semibold text-text-primary">A calmer home in 20 min a day</p>
      <div className="mt-4 grid grid-cols-7 gap-1" role="tablist" aria-label="Day">
        {WEEK.map((w, i) => (
          <button
            key={w.d}
            type="button"
            role="tab"
            aria-selected={day === i}
            onClick={() => setDay(i)}
            className={cx("flex cursor-pointer flex-col items-center gap-1 rounded-xl py-2 transition-colors duration-150", day === i ? "bg-text-primary text-background-primary-default" : "text-text-secondary hover:bg-background-secondary-default", FOCUS)}
          >
            <span className="text-caption-1-semibold">{w.d}</span>
            <span className="flex gap-0.5">{w.tasks.map((t) => <i key={t} className={cx("size-1 rounded-full", day === i ? "bg-background-primary-default" : "bg-chart-1")} />)}</span>
          </button>
        ))}
      </div>
      <ul key={day} className="fx-stagger mt-3 flex flex-col divide-y divide-separator-border" role="list">
        {WEEK[day]!.tasks.map((t, i) => (
          <li key={t} className="flex items-center justify-between py-2" style={vars({ "--i": i })}>
            <span className="text-body-medium text-text-primary">{t}</span>
            <span className="text-caption-1-medium text-text-tertiary">{10 + i * 5} min</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

