"use client";

import { useEffect, useRef, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiHeartFill } from "@/components/foundations/icons/remix/RiHeartFill";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiMoonClearLine } from "@/components/foundations/icons/remix/RiMoonClearLine";
import { RiShuffleLine } from "@/components/foundations/icons/remix/RiShuffleLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiSubtractLine } from "@/components/foundations/icons/remix/RiSubtractLine";
import { RiSunLine } from "@/components/foundations/icons/remix/RiSunLine";
import { RiTempColdLine } from "@/components/foundations/icons/remix/RiTempColdLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  Eyebrow,
  Faces,
  AVATARS,
  FOCUS,
  FxCard,
  Media,
  Ring,
  Seg,
  Shot,
  Stat,
  price,
  seeded,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/travel/tr-kit";

function SaveButton({ label }: { label: string }) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${label} from wishlist` : `Save ${label} to wishlist`}
      onClick={() => setSaved((v) => !v)}
      className={cx("lf-save fx-glass grid size-10 cursor-pointer place-items-center rounded-full", FOCUS)}
    >
      {saved ? <RiHeartFill className="size-5 text-chart-3" aria-hidden /> : <RiHeartLine className="size-5 text-text-white" aria-hidden />}
    </button>
  );
}

/* 13 · Overwater villa · 21:9. Squash & stretch: the price tag drops on its
   string, stretches as it falls, squashes as it catches, then swings out. */
export function MaldivesHero() {
  return (
    <FxCard label="Overwater villa, Maldives" className="relative aspect-[4/5] sm:aspect-[21/9]">
      <Shot slug="maldives-villa" className="tr-drift" />
      <div className="fx-scrim-b absolute inset-0" />
      {/* `z-10` for the same reason as the lifestyle hero: the copy block that
          follows is a positioned sibling and would otherwise cover the disc. */}
      <div className="absolute end-4 top-4 z-10"><SaveButton label="Huvafen Water Villa" /></div>
      <div className="tr-tag absolute start-6 top-0 flex flex-col items-center sm:start-10" aria-hidden>
        <span className="h-10 w-px bg-text-white/80 sm:h-14" />
        <span className="rounded-xl bg-background-primary-default px-3 py-2 text-center shadow-lg">
          <span className="block text-caption-2-semibold uppercase text-text-tertiary">from</span>
          <span className="block text-title-3-semibold text-text-primary tabular-nums">$640</span>
        </span>
      </div>
      <div className="relative flex h-full flex-col justify-end gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div className="max-w-lg">
          <div className="flex items-center gap-2 text-body-2-semibold text-text-white">
            <RiStarFill className="size-4 text-chart-8" aria-hidden />4.98 · 1,204 stays
          </div>
          <h3 className="mt-2 text-display-4-semibold text-text-white sm:text-display-3-semibold">Sleep over the lagoon.</h3>
          <p className="mt-1 text-body-regular text-text-white/80">Water villa with a glass floor, a private deck and breakfast by boat. North Malé Atoll.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="sr-only">From $640 per night.</span>
          <Button variant="secondary">See villas</Button>
          <Button variant="primary" trailingIcon={RiArrowRightLine} className="fx-cta">Check dates</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 14 · Balloon ride · 9:16. Slow in / out: three balloons rise and sink on
   long breaths, each off-beat so the sky never moves in lockstep. */
const BALLOONS = [
  { x: "18%", y: "16%", s: 34, tone: 3, d: "6s" },
  { x: "62%", y: "8%", s: 24, tone: 8, d: "7.5s" },
  { x: "76%", y: "30%", s: 18, tone: 5, d: "5.2s" },
];
export function BalloonRide() {
  return (
    <FxCard label="Sunrise balloon flight, Cappadocia" className="relative aspect-[9/16]">
      <Shot slug="balloons" />
      <div className="fx-scrim-b absolute inset-0" />
      {BALLOONS.map((b, i) => (
        <svg key={i} viewBox="0 0 40 56" className="tr-balloon absolute drop-shadow-md" style={{ insetInlineStart: b.x, top: b.y, width: b.s, ...vars({ "--i": i, "--d": b.d, "--sway": `${(i % 2 ? -1 : 1) * 6}px` }) }} aria-hidden>
          <path d="M20 2 C8 2 2 11 2 20 C2 30 12 36 16 42 L24 42 C28 36 38 30 38 20 C38 11 32 2 20 2 Z" className={`fill-chart-${b.tone}`} />
          <path d="M20 2 C15 8 14 30 17 42 M20 2 C25 8 26 30 23 42" fill="none" strokeWidth="1" className="stroke-text-white/50" />
          <rect x="16" y="46" width="8" height="7" rx="1.5" className="fill-chart-6-active" />
          <path d="M16 42 L17 46 M24 42 L23 46" strokeWidth="0.8" className="stroke-text-white/60" />
        </svg>
      ))}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5">
        <Chip color="orange" variant="caption" className="self-start"><RiSunLine className="me-1 size-3.5" aria-hidden />Sunrise 05:42</Chip>
        <p className="text-title-1-semibold text-text-white">Float over the fairy chimneys</p>
        <p className="text-body-2-medium text-text-white/75">60 min flight · hotel pickup 04:30 · champagne on landing</p>
        <div className="fx-glass flex items-center justify-between rounded-2xl p-3 ps-4">
          <div>
            <p className="text-caption-1-medium text-text-white/70">Wind check</p>
            <p className="text-body-semibold text-text-white">Calm · flights go</p>
          </div>
          <Button variant="secondary" size="small">{price(210)}</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 15 · Magazine cover · 4:5. Staging: one oversized word, one photo, one
   line. The cover is still; only the issue number pops in late. */
export function SantoriniCover() {
  return (
    <FxCard label="Destination guide: Santorini" className="relative aspect-[4/5]">
      <Shot slug="santorini" />
      <div className="fx-scrim-t absolute inset-x-0 top-0 h-2/5" />
      <div className="fx-scrim-b absolute inset-0 opacity-70" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between">
          <p className="text-display-2-bold uppercase leading-none tracking-tighter text-text-white">Aegean</p>
          <span className="fx-stamp grid size-14 place-items-center rounded-full bg-chart-8 text-center text-caption-2-bold uppercase leading-tight text-text-primary" style={{ transform: "rotate(-12deg)" }}>
            Issue<br />Nº 14
          </span>
        </div>
        <div>
          <p className="max-w-[16ch] text-title-2-semibold text-text-white">48 hours on the caldera rim</p>
          <ul className="mt-3 flex flex-col gap-1 border-s-2 border-text-white/60 ps-3 text-body-2-medium text-text-white/85">
            <li>Where to watch the Oia sunset without the crowd</li>
            <li>The only beach worth the bus</li>
            <li>Six tavernas, ranked</li>
          </ul>
        </div>
      </div>
    </FxCard>
  );
}

/* 16 · Autumn forecast · 3:4. Arcs: maple leaves fall on swinging curves,
   never straight down. The peak chart is the content; the leaves are mood. */
const LEAVES = [
  { x: "8%", d: "7s" }, { x: "28%", d: "9s" }, { x: "52%", d: "6.4s" }, { x: "74%", d: "8.2s" }, { x: "88%", d: "7.6s" },
];
const COLOUR = [8, 22, 48, 86, 100, 72, 30];
export function KyotoAutumn() {
  return (
    <FxCard label="Kyoto autumn colour forecast" className="relative aspect-[3/4]">
      <Shot slug="kyoto" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="tr-cq pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {LEAVES.map((l, i) => (
          <svg key={i} viewBox="0 0 20 20" className={cx("tr-leaf size-4", i % 2 ? "fill-chart-3" : "fill-chart-8")} style={vars({ "--x": l.x, "--d": l.d, "--i": i })}>
            <path d="M10 1 L12 7 L18 5 L14 10 L19 13 L12 13 L10 19 L8 13 L1 13 L6 10 L2 5 L8 7 Z" />
          </svg>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <Eyebrow className="text-text-white/70">Momiji forecast · Kyoto</Eyebrow>
        <p className="mt-1 text-title-2-semibold text-text-white">Peak colour Nov 22 – 28</p>
        <div className="mt-4 flex h-16 items-end gap-1.5" aria-hidden>
          {COLOUR.map((c, i) => (
            <span key={i} className={cx("fx-bar-y flex-1 rounded-sm", c === 100 ? "bg-chart-3" : "bg-text-white/40")} style={{ height: `${c}%`, ...vars({ "--i": i }) }} />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-caption-2-medium text-text-white/70">
          <span>Oct</span><span>Nov</span><span>Dec</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 17 · Pool day pass · 1:1. Follow-through: hover the card and rings spread
   from the swimmer, each one a beat behind the last. */
export function PoolPass() {
  const [guests, setGuests] = useState(2);
  return (
    <FxCard label="Rooftop pool day pass" className="relative aspect-square">
      <Shot slug="hotel-pool" />
      <div className="tr-ripple pointer-events-none absolute start-[40%] top-[38%] size-16" aria-hidden>
        {[0, 1, 2].map((i) => <i key={i} style={vars({ "--i": i })} />)}
      </div>
      <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-background-primary-default p-4 shadow-lg">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-headline-semibold text-text-primary">Day pass · Casa Palma</p>
            <p className="text-caption-1-medium text-text-tertiary">Lounger, towel, one drink · 9–19</p>
          </div>
          <p className="text-title-3-semibold text-text-primary tabular-nums">{price(45 * guests)}</p>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2" role="group" aria-label="Guests">
            <button type="button" aria-label="Fewer guests" disabled={guests <= 1} onClick={() => setGuests((g) => g - 1)} className={cx("grid size-8 cursor-pointer place-items-center rounded-full border border-border-button-default text-foreground-icon-primary disabled:cursor-not-allowed disabled:opacity-40", FOCUS)}><RiSubtractLine className="size-4" aria-hidden /></button>
            <span key={guests} className="tr-boing w-16 text-center text-body-semibold text-text-primary tabular-nums" aria-live="polite">{guests} {guests === 1 ? "guest" : "guests"}</span>
            <button type="button" aria-label="More guests" disabled={guests >= 6} onClick={() => setGuests((g) => g + 1)} className={cx("grid size-8 cursor-pointer place-items-center rounded-full border border-border-button-default text-foreground-icon-primary disabled:cursor-not-allowed disabled:opacity-40", FOCUS)}><RiAddLine className="size-4" aria-hidden /></button>
          </div>
          <Button variant="primary" size="small">Book</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 18 · Aurora forecast · 16:9. Slow in / out + secondary action: an aurora
   curtain sways over the photo while the stars twinkle out of phase. */
export function AuroraForecast() {
  const stars = (() => {
    const r = seeded(11);
    return Array.from({ length: 22 }, () => ({ x: r() * 100, y: r() * 40, s: 1 + r() * 2 }));
  })();
  return (
    <FxCard label="Aurora forecast, Lapland" className="grid md:grid-cols-[1.5fr_1fr]">
      <div className="relative min-h-60 overflow-hidden md:min-h-0">
        <Shot slug="aurora-igloo" />
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="tr-aurora absolute -inset-x-10 top-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_30%,var(--color-chart-2),transparent_65%)]" />
          {stars.map((s, i) => (
            <span key={i} className="tr-star absolute rounded-full bg-text-white" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, ...vars({ "--i": i, "--d": `${2 + (i % 4) * 0.6}s` }) }} />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div>
          <Eyebrow>Saariselkä · tonight</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-primary">Strong chance of lights</p>
        </div>
        <div className="flex items-center gap-4">
          <Ring pct={0.78} size={96} width={10} stroke="stroke-chart-2">
            <p className="text-title-2-semibold text-text-primary tabular-nums">Kp 6</p>
          </Ring>
          <div className="grid gap-2">
            <Stat label="Cloud cover" value="12" unit="%" />
            <Stat label="Best window" value="22:40" />
          </div>
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-xl bg-background-secondary-default p-3 text-body-2-medium text-text-secondary">
          <RiTempColdLine className="size-4 shrink-0 text-foreground-icon-secondary" aria-hidden />
          −18° outside. Igloo 4 is heated and yours till 11:00.
        </div>
      </div>
    </FxCard>
  );
}

/* 19 · Desert camp · 9:16. Secondary action: stars twinkle above the tents,
   the moon phase sits still — the headline is the hero, not the sky. */
export function DesertCamp() {
  const stars = (() => {
    const r = seeded(29);
    return Array.from({ length: 18 }, () => ({ x: r() * 100, y: r() * 38 }));
  })();
  return (
    <FxCard label="Sahara desert camp" className="relative aspect-[9/16]">
      <Shot slug="desert-camp" />
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {stars.map((s, i) => (
          <span key={i} className="tr-star absolute size-1 rounded-full bg-text-white" style={{ left: `${s.x}%`, top: `${s.y}%`, ...vars({ "--i": i }) }} />
        ))}
      </div>
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-center">
        <RiMoonClearLine className="mx-auto size-7 text-chart-8" aria-hidden />
        <p className="mt-2 text-caption-1-semibold uppercase tracking-[0.2em] text-text-white/70">Erg Chebbi · New moon</p>
        <p className="mt-2 text-title-1-semibold text-text-white">Darkest skies of the year</p>
        <p className="mt-1 text-body-2-medium text-text-white/75">Two nights in a lantern tent, camel trek at dusk, dinner by the fire.</p>
        <Button variant="secondary" className="mt-4 w-full">Reserve a tent · {price(380)}</Button>
      </div>
    </FxCard>
  );
}

/* 20 · Mountain hut · split. Overlapping action: the room switch cross-fades
   price and beds a beat after the tab moves; nights step on a spring. */
const HUT = { dorm: { label: "Dorm bunk", price: 58, beds: "1 of 12 bunks" }, room: { label: "Private room", price: 164, beds: "Double, shared bath" } } as const;
export function MountainHut() {
  const [kind, setKind] = useState<keyof typeof HUT>("room");
  const [nights, setNights] = useState(2);
  return (
    <FxCard label="Rifugio Pederü, Dolomites" className="grid md:grid-cols-2">
      <div className="relative aspect-[4/3] md:aspect-auto">
        <Shot slug="dolomites-hut" />
        <span className="absolute start-3 top-3"><Chip color="lime" variant="caption">Half board included</Chip></span>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div>
          <Eyebrow>2,190 m · Fanes-Sennes</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Rifugio Pederü</p>
          <p className="text-body-2-medium text-text-secondary">Boots off at the door, polenta at seven, stars at nine.</p>
        </div>
        <Seg label="Room type" value={kind} onChange={setKind} options={[["dorm", "Dorm"], ["room", "Private"]]} />
        <div className="flex items-center justify-between rounded-xl bg-background-secondary-default p-3">
          <span className="text-body-2-medium text-text-secondary">Nights</span>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="One night fewer" disabled={nights <= 1} onClick={() => setNights((n) => n - 1)} className={cx("grid size-7 cursor-pointer place-items-center rounded-full bg-background-primary-default text-foreground-icon-primary disabled:opacity-40", FOCUS)}><RiSubtractLine className="size-4" aria-hidden /></button>
            <span key={nights} className="tr-boing w-6 text-center text-body-semibold text-text-primary tabular-nums">{nights}</span>
            <button type="button" aria-label="One more night" disabled={nights >= 7} onClick={() => setNights((n) => n + 1)} className={cx("grid size-7 cursor-pointer place-items-center rounded-full bg-background-primary-default text-foreground-icon-primary disabled:opacity-40", FOCUS)}><RiAddLine className="size-4" aria-hidden /></button>
          </div>
        </div>
        <div key={kind} className="fx-pop mt-auto flex items-end justify-between">
          <div>
            <p className="text-caption-1-medium text-text-tertiary">{HUT[kind].beds}</p>
            <p className="text-title-2-semibold text-text-primary tabular-nums">{price(HUT[kind].price * nights)}</p>
          </div>
          <Button variant="primary" trailingIcon={RiArrowRightLine} className="fx-cta">Request</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 21 · Safari sightings · 3:2. Exaggeration: each spotted animal is a stamp
   that slams down oversized and settles at its own tilt. */
const BIG_FIVE = [
  { k: "Elephant", seen: true, r: "-8deg" },
  { k: "Lion", seen: true, r: "6deg" },
  { k: "Leopard", seen: false, r: "-4deg" },
  { k: "Buffalo", seen: true, r: "10deg" },
  { k: "Rhino", seen: false, r: "-12deg" },
];
export function SafariLog() {
  const seen = BIG_FIVE.filter((b) => b.seen).length;
  return (
    <FxCard label="Safari sightings log" className="flex flex-col">
      <Media slug="safari" ratio="3 / 2">
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
          <div>
            <Eyebrow className="text-text-white/70">Maasai Mara · Day 2</Eyebrow>
            <p className="mt-1 text-title-3-semibold text-text-white">Big Five, so far</p>
          </div>
          <p className="text-display-4-semibold text-text-white tabular-nums">{seen}<span className="text-title-3-medium text-text-white/60">/5</span></p>
        </div>
      </Media>
      <ul className="flex flex-wrap gap-2 p-5" role="list">
        {BIG_FIVE.map((b, i) => (
          <li
            key={b.k}
            className={cx(
              "inline-flex items-center gap-1 rounded-lg border-2 px-2.5 py-1 text-caption-1-bold uppercase tracking-wider",
              b.seen ? "tr-stamp border-status-orange-text text-status-orange-text" : "border-dashed border-border-button-hover text-text-tertiary",
            )}
            style={b.seen ? vars({ "--i": i, "--r": b.r }) : undefined}
          >
            {b.seen ? <RiCheckLine className="size-3.5" aria-hidden /> : null}
            {b.k}
            <span className="sr-only">{b.seen ? "seen" : "not yet"}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 23 · Stay switcher · 4:3. Staging: one stay at a time; the next one fades
   in from a slight zoom while the old one leaves, never both at full. */
const STAYS = [
  { slug: "ryokan", name: "Hoshinoya Kyoto", kind: "Ryokan", note: "Kaiseki dinner, cedar bath", p: 520 },
  { slug: "boutique-hotel", name: "Casa do Azulejo", kind: "Boutique", note: "Tiled suite, Alfama balcony", p: 210 },
  { slug: "dolomites-hut", name: "Rifugio Pederü", kind: "Mountain hut", note: "Half board, sunrise ridge", p: 82 },
];
export function StaySwitcher() {
  const [i, setI] = useState(0);
  const stay = STAYS[i]!;
  return (
    <FxCard label="Compare three stays" className="relative aspect-[4/5] sm:aspect-[4/3]">
      {STAYS.map((s, k) => (
        <div key={s.slug} data-active={k === i} className="tr-xfade absolute inset-0" aria-hidden={k !== i}>
          <Shot slug={s.slug} />
        </div>
      ))}
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 top-0 flex gap-1.5 p-3" role="tablist" aria-label="Stays">
        {STAYS.map((s, k) => (
          <button
            key={s.slug}
            type="button"
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={cx("cursor-pointer rounded-full px-3 py-1.5 text-caption-1-semibold transition-colors duration-200", FOCUS, k === i ? "bg-background-primary-default text-text-primary" : "fx-glass text-text-white")}
          >
            {s.kind}
          </button>
        ))}
      </div>
      <div key={i} className="fx-pop absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5" role="tabpanel">
        <div className="min-w-0">
          <p className="truncate text-title-3-semibold text-text-white">{stay.name}</p>
          <p className="truncate text-body-2-medium text-text-white/75">{stay.note}</p>
        </div>
        <p className="shrink-0 text-headline-semibold text-text-white tabular-nums">{price(stay.p)}<span className="text-caption-1-medium text-text-white/70"> /night</span></p>
      </div>
    </FxCard>
  );
}

/* 24 · Guest reviews. Follow-through: category bars overshoot and settle in
   sequence; no photo, just a big number and faces — proof, not mood. */
const SCORES = [
  { k: "Location", v: 9.8 },
  { k: "Cleanliness", v: 9.6 },
  { k: "Staff", v: 9.9 },
  { k: "Value", v: 8.7 },
  { k: "Breakfast", v: 9.2 },
];
export function GuestReviews() {
  return (
    <FxCard label="Guest reviews for Casa do Azulejo" className="flex flex-col p-5">
      <div className="flex items-start gap-4">
        <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-accent-500 text-title-1-semibold text-text-white tabular-nums">9.4</div>
        <div className="min-w-0">
          <p className="text-headline-semibold text-text-primary">Exceptional</p>
          <p className="text-caption-1-medium text-text-tertiary">812 verified stays · Casa do Azulejo</p>
          <div className="fx-fan-host mt-2 flex items-center gap-2">
            <Faces people={[AVATARS.ann, AVATARS.john, AVATARS.livia, AVATARS.michael]} size="size-6" />
            <span className="text-caption-1-medium text-text-secondary">+ 808</span>
          </div>
        </div>
      </div>
      <ul className="mt-5 grid gap-2.5" role="list">
        {SCORES.map((s, i) => (
          <li key={s.k} className="grid grid-cols-[6rem_1fr_2rem] items-center gap-3">
            <span className="text-body-2-medium text-text-secondary">{s.k}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-background-tertiary-default">
              <span className="fx-bar block h-full rounded-full bg-chart-1" style={{ width: `${s.v * 10}%`, ...vars({ "--i": i }) }} />
            </span>
            <span className="text-end text-body-2-semibold text-text-primary tabular-nums">{s.v}</span>
          </li>
        ))}
      </ul>
      <blockquote className="mt-5 rounded-2xl bg-background-secondary-default p-4 text-body-2-medium text-text-secondary">
        “The tiles, the light, the custard tarts left on the pillow. We extended twice.”
        <footer className="mt-2 text-caption-1-semibold text-text-tertiary">Livia S. · stayed 5 nights in May</footer>
      </blockquote>
    </FxCard>
  );
}

/* 22 · Surprise me. Slow out: the destination reel spins fast and
   decelerates into its pick, like a slot that's slightly on your side. */
const PLACES = [
  { slug: "santorini", city: "Santorini", country: "Greece", p: 289 },
  { slug: "kyoto", city: "Kyoto", country: "Japan", p: 712 },
  { slug: "balloons", city: "Cappadocia", country: "Türkiye", p: 248 },
  { slug: "safari", city: "Maasai Mara", country: "Kenya", p: 864 },
  { slug: "aurora-igloo", city: "Saariselkä", country: "Finland", p: 336 },
  { slug: "maldives-villa", city: "North Malé", country: "Maldives", p: 920 },
];
export function SurpriseMe() {
  const reduced = usePrefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const spin = () => {
    if (spinning) return;
    const target = (idx + 6 + Math.floor(Math.random() * 5) + 1) % PLACES.length;
    if (reduced) return setIdx(target);
    setSpinning(true);
    const steps = 14 + ((target - idx + PLACES.length) % PLACES.length);
    let t = 0;
    for (let s = 1; s <= steps; s++) {
      const p = s / steps;
      t += 40 + 260 * p * p * p; // slow out — each frame waits longer than the last
      timers.current.push(setTimeout(() => {
        setIdx((v) => (v + 1) % PLACES.length);
        if (s === steps) setSpinning(false);
      }, t));
    }
  };
  const place = PLACES[idx]!;
  return (
    <FxCard label="Surprise me destination picker" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Under $1,000 · 5 nights</Eyebrow>
        <Chip color="purple" variant="caption">Flexible dates</Chip>
      </div>
      <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-2xl">
        <Shot key={place.slug} slug={place.slug} className={cx(!spinning && "fx-pop")} />
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 p-4" aria-live="polite">
          <p className="text-title-2-semibold text-text-white">{place.city}</p>
          <p className="text-body-2-medium text-text-white/75">{place.country} · flights from {price(place.p)}</p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Button variant="secondary" leadingIcon={RiShuffleLine} onClick={spin} disabled={spinning} className="flex-1">{spinning ? "Spinning…" : "Surprise me"}</Button>
        <Button variant="primary" disabled={spinning}>Let's go</Button>
      </div>
      <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
        {PLACES.map((p, k) => <span key={p.slug} className={cx("h-1.5 rounded-full transition-all duration-200", k === idx ? "w-5 bg-text-primary" : "w-1.5 bg-background-tertiary-default")} />)}
      </div>
    </FxCard>
  );
}

