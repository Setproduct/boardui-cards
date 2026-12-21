"use client";

import { useState } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCalendarLine } from "@/components/foundations/icons/remix/RiCalendarLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiGiftLine } from "@/components/foundations/icons/remix/RiGiftLine";
import { RiMoonLine } from "@/components/foundations/icons/remix/RiMoonLine";
import { RiShoppingBag3Line } from "@/components/foundations/icons/remix/RiShoppingBag3Line";
import { RiSparkling2Fill } from "@/components/foundations/icons/remix/RiSparkling2Fill";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiSunLine } from "@/components/foundations/icons/remix/RiSunLine";
import { RiUserFollowLine } from "@/components/foundations/icons/remix/RiUserFollowLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  HoldButton,
  img,
  Media,
  Seg,
  Shot,
  tint,
  vars,
} from "@/components/application/lifestyle/lf-kit";
import { Img } from "@/components/foundations/image/img";

/* 31 · Capsule wardrobe · 3:4. Thirty outfits out of twelve pieces — the
   number counts up on reveal (slow out), the pieces tick in a grid. */
const PIECES = [
  { k: "Linen shirt", tone: 8 },
  { k: "Knit", tone: 7 },
  { k: "Trousers", tone: 1 },
  { k: "Trench", tone: 8 },
  { k: "Tee", tone: 4 },
  { k: "Skirt", tone: 3 },
];
export function CapsuleWardrobe() {
  return (
    <FxCard label="Capsule wardrobe" className="flex flex-col">
      {(play) => (
        <>
          <Media slug="wardrobe" ratio="4/3">
            <div className="absolute start-4 top-4"><Chip color="gray" variant="caption">Spring capsule</Chip></div>
          </Media>
          <div className="p-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <Eyebrow>12 pieces make</Eyebrow>
                <p className="text-display-4-semibold text-text-primary"><CountUp to={36} play={play} duration={1400} /> outfits</p>
              </div>
              <Button variant="secondary" size="small" trailingIcon={RiArrowRightLine} className="fx-cta">Plan</Button>
            </div>
            <ul className="fx-stagger mt-4 grid grid-cols-3 gap-2" role="list">
              {PIECES.map((p, i) => (
                <li key={p.k} className="flex items-center gap-2 rounded-xl px-2 py-1.5" style={{ ...tint(p.tone, 22), ...vars({ "--i": i }) }}>
                  <span className="size-2 rounded-full" style={tint(p.tone, 90)} />
                  <span className="truncate text-caption-1-semibold text-text-primary">{p.k}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 32 · Sneaker · 1:1. The shoe floats; its shadow shrinks as it rises and
   spreads as it lands — squash & stretch carried by the shadow. */
const SIZES = [38, 39, 40, 41, 42, 43];
export function SneakerDrop() {
  const [size, setSize] = useState<number | null>(40);
  return (
    <FxCard label="Court sneaker in chalk" className="flex flex-col">
      <div className="relative isolate aspect-square overflow-hidden bg-status-orange-background">
        {/* The photo's own peach, blown up and blurred, so the stage stays light in both themes. */}
        <Img src={img("sneaker-white")} alt="" className="absolute inset-0 size-full scale-150 object-cover blur-2xl" loading="lazy" aria-hidden />
        <Img src={img("sneaker-white")} alt="" className="lf-float absolute inset-[8%] size-[84%] object-contain mix-blend-multiply" loading="lazy" />
        <span className="lf-shadow absolute bottom-[9%] start-1/2 -ms-[22%] h-3 w-[44%] rounded-[50%] bg-text-primary/20 blur-sm" aria-hidden />
        <div className="absolute start-4 top-4"><Chip color="orange" variant="caption">Drop · Fri 10:00</Chip></div>
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-title-3-semibold text-text-primary">Court · Chalk</p>
            <p className="text-body-2-medium text-text-tertiary">Full-grain leather</p>
          </div>
          <p className="text-title-3-semibold text-text-primary tabular-nums">$145</p>
        </div>
        <div role="radiogroup" aria-label="EU size" className="grid grid-cols-6 gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={size === s}
              disabled={s === 43}
              onClick={() => setSize(s)}
              className={cx(
                "h-9 cursor-pointer rounded-lg border text-body-2-semibold tabular-nums transition-colors duration-150 disabled:cursor-not-allowed disabled:text-text-disabled disabled:line-through",
                size === s ? "border-text-primary bg-text-primary text-background-primary-default" : "border-border-button-default text-text-primary hover:border-border-button-hover",
                FOCUS,
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <Button variant="primary" leadingIcon={RiShoppingBag3Line}>Notify me</Button>
      </div>
    </FxCard>
  );
}

/* 33 · Skincare routine · 4:5. AM / PM swap the step list with a re-keyed
   stagger; the order is the point, so steps are numbered. */
const ROUTINES = {
  am: ["Gentle cleanser", "Vitamin C serum", "Light moisturiser", "SPF 50"],
  pm: ["Oil cleanse", "Foam cleanse", "Retinol 0.3%", "Barrier cream"],
} as const;
export function SkincareRoutine() {
  const [t, setT] = useState<"am" | "pm">("am");
  return (
    <FxCard label="Skincare routine" className="relative aspect-[4/5]">
      <Shot slug="skincare" />
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid rounded-2xl p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-headline-semibold text-text-primary">Your routine</p>
            <Seg label="Time of day" value={t} onChange={setT} options={[["am", "AM"], ["pm", "PM"]]} />
          </div>
          <ol key={t} className="fx-stagger mt-3 flex flex-col gap-1.5" role="list">
            {ROUTINES[t].map((s, i) => (
              <li key={s} className="flex items-center gap-3" style={vars({ "--i": i })}>
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-background-secondary-default text-caption-1-semibold text-text-secondary tabular-nums">{i + 1}</span>
                <span className="text-body-medium text-text-primary">{s}</span>
                {i === 3 && t === "am" ? <RiSunLine className="ms-auto size-4 text-chart-8" aria-hidden /> : null}
                {i === 2 && t === "pm" ? <RiMoonLine className="ms-auto size-4 text-chart-5" aria-hidden /> : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </FxCard>
  );
}

/* 34 · Fragrance · 3:4. Mist drifts off the bottle (secondary action); the
   notes pyramid builds from the base up, so it reads like the scent opens. */
const MIST = Array.from({ length: 7 }, (_, i) => ({ dx: `${30 + i * 8}px`, dy: `${-20 - (i % 3) * 14}px` }));
export function FragranceNotes() {
  return (
    <FxCard label="Fragrance notes" className="relative aspect-[3/4]">
      <Shot slug="perfume" />
      <div className="lf-mist pointer-events-none absolute" style={{ left: "52%", top: "30%" }} aria-hidden>
        {MIST.map((m, i) => <i key={i} style={vars({ "--i": i, "--dx": m.dx, "--dy": m.dy })} />)}
      </div>
      <div className="lf-veil-t absolute inset-0" />
      <div className="relative p-5">
        <Eyebrow>Eau de parfum · 50 ml</Eyebrow>
        <p className="mt-1 text-title-2-semibold text-text-primary">Petal Hour</p>
      </div>
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid rounded-2xl p-4">
          <ul className="flex flex-col-reverse gap-1.5" role="list">
            {[
              ["Base", "Musk, sandalwood", 9],
              ["Heart", "Peony, rose", 3],
              ["Top", "Pear, pink pepper", 8],
            ].map(([k, v, tone], i) => (
              <li key={k as string} className="fx-bar flex items-center justify-between rounded-lg px-3 py-1.5" style={{ ...tint(tone as number, 28), width: `${100 - i * 14}%`, marginInline: "auto", ...vars({ "--i": i }) }}>
                <span className="text-caption-1-semibold text-text-secondary">{k}</span>
                <span className="text-body-2-medium text-text-primary">{v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-headline-semibold text-text-primary tabular-nums">$118</p>
            <Button variant="primary" size="small">Try a sample</Button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 35 · Sunglasses · 16:9. A hard-light product shot with a "try on" chip
   that swaps lens tint — the overlay eases, the price never moves. */
const LENSES = [
  { k: "Amber", tone: 8 },
  { k: "Rose", tone: 3 },
  { k: "Sea", tone: 1 },
] as const;
export function SunglassesAd() {
  const [lens, setLens] = useState(0);
  return (
    <FxCard label="Tortoiseshell sunglasses" className="relative aspect-[4/5] sm:aspect-video">
      <Shot slug="sunglasses" />
      <div className="absolute inset-0 transition-[background-color] duration-700" style={{ background: `color-mix(in srgb, var(--color-chart-${LENSES[lens]!.tone}) 16%, transparent)`, mixBlendMode: "multiply" }} aria-hidden />
      <div className="lf-veil-s absolute inset-0" />
      <div className="relative flex h-full max-w-xs flex-col justify-end gap-3 p-6 sm:justify-center">
        <Eyebrow>Riviera · Acetate</Eyebrow>
        <p className="text-title-1-semibold text-text-primary">Made for<br />long lunches.</p>
        <div role="radiogroup" aria-label="Lens" className="flex gap-1.5">
          {LENSES.map((l, i) => (
            <button key={l.k} type="button" role="radio" aria-checked={lens === i} onClick={() => setLens(i)}
              className={cx("flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-caption-1-semibold transition-colors duration-150", lens === i ? "border-text-primary bg-background-primary-default text-text-primary" : "border-border-button-default bg-background-primary-default/70 text-text-secondary", FOCUS)}>
              <span className="size-3 rounded-full" style={tint(l.tone, 80)} />{l.k}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <p className="text-headline-semibold text-text-primary tabular-nums">$165</p>
          <Button variant="primary" size="small" trailingIcon={RiArrowRightLine} className="fx-cta">Shop</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 36 · Jewellery gift · 1:1. Hover: the lid dips (anticipation), then lifts
   and the ring rises out — follow-through with a spring delay. */
export function GiftBox() {
  return (
    <FxCard label="Gift: gold stacking rings" className="flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-status-rose-background">
        <div className="absolute inset-x-0 bottom-6 flex justify-center">
          <div className="relative h-28 w-36">
            <div className="lf-gift absolute inset-x-6 bottom-12 flex justify-center">
              <div className="size-16 overflow-hidden rounded-full border-4 border-background-primary-default shadow-md">
                <Img src={img("jewelry")} alt="" className="size-full object-cover" loading="lazy" />
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-20 rounded-lg bg-chart-3 shadow-sm" />
            <div className="absolute inset-y-0 start-1/2 bottom-0 top-auto h-20 w-4 -translate-x-1/2 bg-background-primary-default/70" />
            <div className="lf-lid absolute inset-x-[-6px] bottom-[4.5rem] h-7 rounded-md bg-chart-3-active shadow-sm">
              <div className="absolute inset-y-0 start-1/2 w-4 -translate-x-1/2 bg-background-primary-default/70" />
            </div>
          </div>
        </div>
        <span className="absolute end-4 top-4 text-caption-1-medium text-text-tertiary">Hover to open</span>
      </div>
      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="text-title-3-semibold text-text-primary">Stacking rings · set of 3</p>
          <p className="text-body-2-medium text-text-tertiary">14k gold vermeil · gift wrapped</p>
        </div>
        <Button variant="secondary" size="small" leadingIcon={RiGiftLine}>Gift</Button>
      </div>
    </FxCard>
  );
}

/* 37 · Creator profile · 4:5. Follow: the button squashes and hearts pop up
   on arcs — exaggeration for a tiny social win. */
export function CreatorProfile() {
  const [follow, setFollow] = useState(false);
  const [burst, setBurst] = useState(0);
  return (
    <FxCard label="Creator: Kianna Vaccaro" className="relative aspect-[4/5]">
      <Shot slug="portrait-woman" />
      <div className="lf-veil-b absolute inset-0" />
      <div className="absolute inset-x-5 bottom-5">
        <div className="flex items-center gap-2">
          <p className="text-title-2-semibold text-text-primary">Kianna Vaccaro</p>
          <span className="grid size-5 place-items-center rounded-full bg-accent-500"><RiCheckLine className="size-3.5 text-text-white" aria-hidden /></span>
        </div>
        <p className="text-body-2-medium text-text-secondary">Slow fashion · Lisbon · 128k</p>
        <div className="mt-3 flex items-center gap-2">
          <div className="relative flex-1">
            <Button
              variant={follow ? "secondary" : "primary"}
              className={cx("w-full", burst && follow ? "lf-boing" : "")}
              key={burst}
              leadingIcon={follow ? RiCheckLine : RiUserFollowLine}
              onClick={() => { setFollow((f) => !f); setBurst((b) => b + 1); }}
            >
              {follow ? "Following" : "Follow"}
            </Button>
            {follow ? (
              <span className="pointer-events-none absolute inset-x-0 top-0 flex justify-center" key={`b-${burst}`} aria-hidden>
                {[-28, -10, 8, 26].map((dx, i) => (
                  <span key={i} className="lf-heart-pop absolute text-chart-3-active" style={{ ...vars({ "--dx": `${dx}px` }), animationDelay: `${i * 60}ms` }}>♥</span>
                ))}
              </span>
            ) : null}
          </div>
          <Button variant="secondary">Message</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 38 · Grooming booking. Pick a slot — it squashes on select and the CTA
   names it, so the decision is confirmed in two places. */
const SLOTS = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
export function SalonBooking() {
  const [slot, setSlot] = useState<string | null>("13:00");
  return (
    <FxCard label="Salon booking" className="grid sm:grid-cols-2">
      <div className="relative min-h-48">
        <Shot slug="hair-salon" />
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          <Img src={AVATARS.maria} alt="" className="size-10 rounded-full object-cover" />
          <div>
            <p className="text-body-semibold text-text-primary">Cut &amp; gloss with Maria</p>
            <p className="text-caption-1-medium text-text-tertiary">75 min · $85 · Thu, Jun 4</p>
          </div>
        </div>
        <div role="radiogroup" aria-label="Time" className="grid grid-cols-3 gap-1.5">
          {SLOTS.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={slot === s}
              disabled={s === "11:30"}
              onClick={() => setSlot(s)}
              className={cx(
                "h-9 cursor-pointer rounded-lg border text-body-2-semibold tabular-nums transition-colors duration-150 disabled:cursor-not-allowed disabled:text-text-disabled disabled:line-through",
                slot === s ? "fx-face border-accent-500 bg-accent-50 text-accent-700" : "border-border-button-default text-text-primary hover:bg-background-secondary-default",
                FOCUS,
              )}
              data-picked={slot === s}
            >
              {s}
            </button>
          ))}
        </div>
        <Button variant="primary" className="mt-auto" leadingIcon={RiCalendarLine} disabled={!slot}>Book {slot ?? ""}</Button>
      </div>
    </FxCard>
  );
}

/* 39 · Outfit of the day. A word carousel holds, then rolls up quickly —
   timing: long holds, short transitions, never constant motion. */
export function OutfitOfTheDay() {
  return (
    <FxCard label="Outfit of the day" className="flex flex-col p-5">
      <Eyebrow>Today · 22° and breezy</Eyebrow>
      <p className="mt-2 text-title-1-semibold text-text-primary">
        Wear something
        <span className="block h-[1lh] overflow-hidden text-chart-5-active">
          <span className="lf-words block">
            <span className="block">linen.</span>
            <span className="block">loose.</span>
            <span className="block">borrowed.</span>
            <span className="block">linen.</span>
          </span>
        </span>
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["wardrobe", "sneaker-white", "sunglasses"].map((s) => (
          <div key={s} className="relative aspect-square overflow-hidden rounded-xl bg-background-secondary-default">
            <Shot slug={s} />
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 40 · Reviews · rating bars overshoot and settle (follow-through); one
   quote, one avatar, so the number has a human attached. */
const STARS = [72, 18, 6, 2, 2];
export function RatingSummary() {
  return (
    <FxCard label="Customer reviews" className="flex flex-col p-5">
      <div className="flex items-start gap-4">
        <div>
          <p className="text-display-4-semibold text-text-primary tabular-nums">4.8</p>
          <div className="flex gap-0.5">{Array.from({ length: 5 }, (_, i) => <RiStarFill key={i} className="size-4 text-chart-8" aria-hidden />)}</div>
          <p className="mt-1 text-caption-1-medium text-text-tertiary">2,184 reviews</p>
        </div>
        <ul className="flex flex-1 flex-col gap-1.5" role="list">
          {STARS.map((p, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="w-3 text-caption-1-semibold text-text-tertiary tabular-nums">{5 - i}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-background-tertiary-default">
                <span className="fx-bar block h-full rounded-full bg-chart-8" style={{ width: `${p}%`, ...vars({ "--i": i }) }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figure className="mt-4 rounded-2xl bg-background-secondary-default p-4">
        <blockquote className="text-body-regular text-text-primary">“Softer after every wash. I bought a second set for the guest room.”</blockquote>
        <figcaption className="mt-2 flex items-center gap-2">
          <Img src={AVATARS.aspen} alt="" className="size-6 rounded-full object-cover" />
          <span className="text-caption-1-medium text-text-secondary">Aspen L. · verified buyer</span>
        </figcaption>
      </figure>
    </FxCard>
  );
}

/* 41 · Portrait quote · 1:1. A tall pull-quote on a photo — the whole
   card is the typography; no motion beyond hover zoom (restraint). */
export function PortraitQuote() {
  return (
    <FxCard label="Interview: Michael Ekstrom" className="relative aspect-square">
      <Shot slug="portrait-man" />
      <div className="lf-veil-b absolute inset-0" />
      <div className="absolute inset-x-5 bottom-5">
        <p className="text-title-2-semibold text-text-primary">“I own fewer things, and I like all of them.”</p>
        <p className="mt-2 text-body-2-medium text-text-secondary">Michael Ekstrom · Architect · 6 min read</p>
      </div>
    </FxCard>
  );
}

/* 42 · Colour season quiz. Tap a swatch — it squashes on pick and the
   verdict slides in; one choice, one answer (staging). */
const SEASONS = [
  { k: "Spring", tone: 8, v: "Warm and clear — try coral and camel." },
  { k: "Summer", tone: 4, v: "Cool and soft — try dusty blue and rose." },
  { k: "Autumn", tone: 3, v: "Warm and muted — try rust and olive." },
  { k: "Winter", tone: 9, v: "Cool and bright — try ink and pure white." },
];
export function ColourSeason() {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <FxCard label="Colour season quiz" className="flex flex-col p-5">
      <Eyebrow>Quiz · 1 of 1</Eyebrow>
      <p className="mt-1 text-title-3-semibold text-text-primary">Which palette feels like you?</p>
      <div role="radiogroup" aria-label="Palette" className="mt-4 grid grid-cols-4 gap-2">
        {SEASONS.map((s, i) => (
          <button
            key={s.k}
            type="button"
            role="radio"
            aria-checked={pick === i}
            data-picked={pick === i}
            onClick={() => setPick(i)}
            className={cx("fx-face flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl p-2", pick === i && "ring-2 ring-text-primary", FOCUS)}
          >
            <span className="grid w-full grid-cols-2 gap-0.5 overflow-hidden rounded-xl">
              {[20, 45, 70, 95].map((p) => <span key={p} className="aspect-square" style={tint(s.tone, p)} />)}
            </span>
            <span className="text-caption-1-semibold text-text-secondary">{s.k}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 min-h-12">
        {pick !== null ? (
          <p key={pick} className="fx-pop flex items-start gap-2 rounded-xl bg-background-secondary-default p-3 text-body-2-medium text-text-primary">
            <RiSparkling2Fill className="mt-0.5 size-4 shrink-0 text-chart-8" aria-hidden />{SEASONS[pick]!.v}
          </p>
        ) : (
          <p className="p-3 text-body-2-medium text-text-tertiary">Pick the one you'd wear tomorrow.</p>
        )}
      </div>
    </FxCard>
  );
}

/* 43 · Membership · hold to join. Anticipation: the fill is slow while you
   decide; release snaps back. Keyboard confirms without a hold. */
export function MembershipCard() {
  const [joined, setJoined] = useState(false);
  return (
    <FxCard label="Studio membership" className="flex flex-col overflow-hidden">
      <div className="relative bg-status-purple-background p-5">
        <Eyebrow className="text-status-purple-text">Members' club</Eyebrow>
        <p className="mt-1 text-title-2-semibold text-text-primary">The Slow Society</p>
        <p className="text-body-2-medium text-text-secondary">Supper clubs, studio hours, first dibs.</p>
        <RiSparkling2Fill className="lf-sparkle absolute end-6 top-6 size-6 text-chart-5" aria-hidden />
        <RiSparkling2Fill className="lf-sparkle absolute end-14 top-12 size-4 text-chart-5" style={vars({ "--i": 1 })} aria-hidden />
      </div>
      <ul className="flex flex-col gap-2 p-5" role="list">
        {["Two supper clubs a month", "10% off the shop", "Early access to drops"].map((p) => (
          <li key={p} className="flex items-center gap-2 text-body-medium text-text-primary">
            <RiCheckLine className="size-4 text-chart-7-active" aria-hidden />{p}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center justify-between gap-3 px-5 pb-5">
        <p className="text-headline-semibold text-text-primary tabular-nums">$12<span className="text-body-2-medium text-text-tertiary"> / mo</span></p>
        <HoldButton onDone={() => setJoined(true)} done="Welcome in ✓" fillClassName="bg-chart-5">{joined ? "Member ✓" : "Hold to join"}</HoldButton>
      </div>
    </FxCard>
  );
}

/* 44 · Size guide. A compact table — sometimes a card should just be data,
   and the right motion is none. */
export function SizeGuide() {
  const rows = [
    ["XS", "80", "64", "88"],
    ["S", "86", "70", "94"],
    ["M", "92", "76", "100"],
    ["L", "98", "82", "106"],
  ];
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const fmt = (v: string) => (unit === "cm" ? v : (Number(v) / 2.54).toFixed(1));
  return (
    <FxCard label="Size guide" className="flex flex-col p-5" lift={false}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <Eyebrow>Size guide</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Linen dress</p>
        </div>
        <Seg label="Unit" value={unit} onChange={setUnit} options={[["cm", "cm"], ["in", "in"]]} />
      </div>
      <table className="mt-4 w-full text-body-2-medium">
        <thead>
          <tr className="text-caption-1-semibold text-text-tertiary">
            {["Size", "Bust", "Waist", "Hips"].map((h) => <th key={h} className="pb-2 text-start font-[inherit]">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className={cx("border-t border-border-table", r[0] === "M" && "bg-background-secondary-default")}>
              {r.map((c, i) => <td key={i} className={cx("py-2 tabular-nums", i === 0 ? "ps-2 text-text-primary" : "text-text-secondary")}>{i === 0 ? c : fmt(c!)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-caption-1-medium text-text-tertiary">Most people pick their usual size. M is highlighted from your last order.</p>
    </FxCard>
  );
}

/* 45 · Sale banner · 21:9. A marquee of words drifts linearly (secondary),
   the headline holds still — never two things fighting for the eye. */
export function SaleBanner() {
  const words = ["Linen", "Knit", "Ceramics", "Candles", "Throws", "Glass"];
  return (
    <FxCard label="Summer edit sale" className="relative flex flex-col justify-between overflow-hidden bg-status-yellow-background">
      <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div>
          <Eyebrow className="text-status-yellow-text">Summer edit · ends Sunday</Eyebrow>
          <p className="mt-2 text-display-3-semibold text-text-primary">Up to 30% off</p>
        </div>
        <Button variant="primary" trailingIcon={RiArrowRightLine} className="fx-cta self-start sm:self-auto">Shop the edit</Button>
      </div>
      <div className="overflow-hidden border-t border-text-primary/10 py-3" aria-hidden>
        <div className="fx-marquee flex w-max gap-8">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-8 text-title-3-semibold text-text-primary/70">{w}<RiSparkling2Fill className="size-4 text-chart-8" /></span>
          ))}
        </div>
      </div>
    </FxCard>
  );
}
