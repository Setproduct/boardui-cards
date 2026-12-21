"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCalendarLine } from "@/components/foundations/icons/remix/RiCalendarLine";
import { RiCloudFill } from "@/components/foundations/icons/remix/RiCloudFill";
import { RiHeartFill } from "@/components/foundations/icons/remix/RiHeartFill";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiMapPin2Fill } from "@/components/foundations/icons/remix/RiMapPin2Fill";
import { RiPlaneLine } from "@/components/foundations/icons/remix/RiPlaneLine";
import { RiRestaurantLine } from "@/components/foundations/icons/remix/RiRestaurantLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiSubtractLine } from "@/components/foundations/icons/remix/RiSubtractLine";
import { RiSunFill } from "@/components/foundations/icons/remix/RiSunFill";
import { RiUserAddLine } from "@/components/foundations/icons/remix/RiUserAddLine";
import { Button } from "@/components/base/buttons/button";
import { Mover, PlaneGlyph } from "@/components/application/travel/tr-kit";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  Eyebrow,
  Faces,
  FOCUS,
  FxCard,
  Media,
  Odometer,
  Shot,
  Stat,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/lifestyle/lf-kit";
import { Img } from "@/components/foundations/image/img";

/* 16 · Villa · 21:9. Staging: one photo, one price, one date range — the
   panel lifts on a glass card so the sea stays the hero. */
export function VillaHero() {
  const [saved, setSaved] = useState(false);
  return (
    <FxCard label="Villa Lumen, Paros" className="relative aspect-[4/5] sm:aspect-[21/9]">
      <Shot slug="coast-villa" className="lf-drift" />
      <div className="lf-veil-b absolute inset-0" />
      <button
        type="button"
        aria-pressed={saved}
        aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
        onClick={() => setSaved((v) => !v)}
        /* `z-10`: the copy block below is a later positioned sibling, so without
           a stacking order it paints over the disc and takes the press. */
        className={cx("lf-save fx-glass-solid absolute end-4 top-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full", FOCUS)}
      >
        {saved ? <RiHeartFill className="size-5 text-chart-3-active" aria-hidden /> : <RiHeartLine className="size-5 text-foreground-icon-primary" aria-hidden />}
      </button>
      <div className="relative flex h-full flex-col justify-end gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div className="max-w-md">
          <div className="flex items-center gap-2">
            <Chip color="cyan" variant="caption">Sea view</Chip>
            <span className="inline-flex items-center gap-1 text-body-2-semibold text-text-primary"><RiStarFill className="size-4 text-chart-8" aria-hidden />4.96 · 212</span>
          </div>
          <h3 className="mt-2 text-title-1-semibold text-text-primary">Villa Lumen, Paros</h3>
          <p className="text-body-regular text-text-secondary">Whitewashed terrace, two loungers, a sea that does nothing all day.</p>
        </div>
        <div className="fx-glass-solid flex items-center gap-4 rounded-2xl p-3 ps-4">
          <div>
            <p className="text-caption-1-medium text-text-tertiary">Jun 12 – 19 · 7 nights</p>
            <p className="text-headline-semibold text-text-primary tabular-nums">$286 <span className="text-body-2-medium text-text-tertiary">/ night</span></p>
          </div>
          <Button variant="primary" trailingIcon={RiArrowRightLine} className="fx-cta">Reserve</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 17 · Boarding pass. Arcs: the plane flies a curve between two airports,
   never a straight line. The ticket notch is a mask, not an image. */
const FLIGHT_PATH = "M 20 34 Q 150 -26 280 34";
export function BoardingPass() {
  return (
    <FxCard label="Boarding pass, Lisbon to Athens" className="flex flex-col">
      <div className="fx-ticket flex flex-col bg-background-secondary-default" style={vars({ "--notch": "64%" })}>
        <div className="p-5 pb-3">
          <div className="flex items-center justify-between">
            <Eyebrow>Boarding pass</Eyebrow>
            <Chip color="lime" variant="caption">On time</Chip>
          </div>
          <div className="relative mt-3 h-28">
            <svg viewBox="0 0 300 90" className="absolute inset-0 size-full" aria-hidden>
              <path d={FLIGHT_PATH} fill="none" strokeWidth="1.5" strokeDasharray="4 5" className="stroke-text-tertiary" vectorEffect="non-scaling-stroke" />
              <Mover path={FLIGHT_PATH} play dur={4.2} loop delay={500}>
                <PlaneGlyph scale={0.9} />
              </Mover>
            </svg>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between">
              <div><p className="text-title-1-semibold text-text-primary">LIS</p><p className="text-caption-1-medium text-text-tertiary">Lisbon · 09:40</p></div>
              <div className="text-end"><p className="text-title-1-semibold text-text-primary">ATH</p><p className="text-caption-1-medium text-text-tertiary">Athens · 15:05</p></div>
            </div>
          </div>
        </div>
        <div className="mx-5 border-t border-dashed border-border-button-hover" />
        <div className="grid grid-cols-4 gap-2 p-5 pt-3">
          <Stat label="Flight" value="TP 1214" />
          <Stat label="Gate" value="B12" />
          <Stat label="Seat" value="14A" />
          <Stat label="Board" value="09:05" />
        </div>
      </div>
    </FxCard>
  );
}

/* 18 · Weekend weather. Secondary action: the sun's rays turn slowly and
   two clouds drift at different rates, under one big number. */
const FORECAST = [
  { d: "Fri", t: 24, sun: true },
  { d: "Sat", t: 27, sun: true },
  { d: "Sun", t: 22, sun: false },
];
export function WeekendWeather() {
  return (
    <FxCard label="Weekend weather" className="relative flex flex-col overflow-hidden p-5" >
      <div className="pointer-events-none absolute -end-8 -top-8 size-28" aria-hidden>
        <svg viewBox="0 0 100 100" className="size-full">
          <g className="lf-sun-rays">
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x="48.5" y="4" width="3" height="12" rx="1.5" className="fill-chart-8" transform={`rotate(${i * 30} 50 50)`} />
            ))}
          </g>
          <circle cx="50" cy="50" r="22" className="fill-chart-8" />
        </svg>
        <RiCloudFill className="lf-cloud absolute -bottom-1 start-0 size-16 text-background-tertiary-default" style={vars({ "--d": "7s" })} />
        <RiCloudFill className="lf-cloud absolute bottom-6 -start-6 size-10 text-background-secondary-default" style={vars({ "--d": "11s" })} />
      </div>
      <div className="relative pe-16">
        <Eyebrow>Paros · this weekend</Eyebrow>
        <p className="mt-2 text-display-3-semibold text-text-primary tabular-nums">27°</p>
        <p className="text-body-medium text-text-secondary">Beach day on Saturday</p>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {FORECAST.map((f) => (
          <div key={f.d} className={cx("flex flex-col items-center gap-1 rounded-xl py-3", f.d === "Sat" ? "bg-status-yellow-background" : "bg-background-secondary-default")}>
            <span className="text-caption-1-semibold text-text-secondary">{f.d}</span>
            {f.sun ? <RiSunFill className="size-5 text-chart-8" aria-hidden /> : <RiCloudFill className="size-5 text-foreground-icon-tertiary" aria-hidden />}
            <span className="text-body-semibold text-text-primary tabular-nums">{f.t}°</span>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 19 · Packing list · 4:5. The progress pill grows on a spring each time
   something goes in the case — squash & stretch on the tick boxes. */
const PACK = ["Linen shirts ×3", "Straw hat", "Sunglasses", "Passport", "SPF 50", "Paperback"];
export function PackingList() {
  const [got, setGot] = useState<number[]>([0, 1, 3]);
  return (
    <FxCard label="Packing list" className="relative aspect-[4/5]">
      <Shot slug="suitcase" />
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-headline-semibold text-text-primary">Carry-on · Paros</p>
            <span className="text-body-2-semibold text-text-primary tabular-nums">{got.length}/{PACK.length}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-background-tertiary-default">
            <div className="h-full rounded-full bg-chart-1 transition-[width] duration-500 [transition-timing-function:var(--fx-spring)]" style={{ width: `${(got.length / PACK.length) * 100}%` }} />
          </div>
          <ul className="mt-2 grid grid-cols-2 gap-x-2" role="list">
            {PACK.map((p, i) => {
              const on = got.includes(i);
              return (
                <li key={p}>
                  <button
                    type="button" role="checkbox" aria-checked={on} data-checked={on}
                    onClick={() => setGot((g) => (on ? g.filter((x) => x !== i) : [...g, i]))}
                    className={cx("fx-check flex w-full cursor-pointer items-center gap-2 rounded-md py-1 text-start", FOCUS)}
                  >
                    <span className={cx("fx-check-box grid size-4 shrink-0 place-items-center rounded border transition-colors duration-200", on ? "border-chart-1-active bg-chart-1" : "border-border-button-hover")}>
                      <svg viewBox="0 0 16 16" className="size-2.5" aria-hidden><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark text-text-primary" /></svg>
                    </span>
                    <span className={cx("fx-strike truncate text-body-2-medium", on ? "text-text-tertiary" : "text-text-primary")}>{p}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </FxCard>
  );
}

/* 20 · Road trip · 16:9. Pins drop onto the route one after another and
   squash on impact; the route is drawn first (staging, then action). */
const ROAD = "M 30 150 C 90 140, 100 60, 170 70 S 260 140, 330 90 S 420 40, 470 60";
const STOPS = [
  { x: 30, y: 150, k: "Porto" },
  { x: 170, y: 70, k: "Douro" },
  { x: 330, y: 90, k: "Coimbra" },
  { x: 470, y: 60, k: "Lisbon" },
];
export function RoadTrip() {
  return (
    <FxCard label="Road trip: Porto to Lisbon" className="grid md:grid-cols-[1fr_1.3fr]">
      <div className="relative min-h-52">
        <Shot slug="road-trip" />
      </div>
      <div className="flex flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow>Road trip · 4 days</Eyebrow>
            <p className="mt-1 text-title-3-semibold text-text-primary">Porto → Lisbon, the long way</p>
          </div>
          <Chip color="purple" variant="caption">412 km</Chip>
        </div>
        <div className="fx-dotgrid relative mt-3 aspect-[5/2] rounded-xl">
          <svg viewBox="0 0 500 200" className="absolute inset-0 size-full" aria-hidden>
            <path d={ROAD} fill="none" strokeWidth="4" strokeLinecap="round" pathLength={1} className="fx-draw stroke-chart-5" style={vars({ "--len": 1, "--to": 0 })} />
          </svg>
          {STOPS.map((s, i) => (
            <span key={s.k} className="absolute flex -translate-x-1/2 -translate-y-full flex-col items-center" style={{ left: `${(s.x / 500) * 100}%`, top: `${(s.y / 200) * 100}%` }}>
              <span className="lf-pin flex flex-col items-center" style={vars({ "--i": i + 4 })}>
                <span className="rounded-md bg-background-primary-default px-1.5 text-caption-2-semibold text-text-primary shadow-sm">{s.k}</span>
                <RiMapPin2Fill className="size-6 text-chart-3-active" aria-hidden />
              </span>
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <Faces people={[AVATARS.livia, AVATARS.john, AVATARS.kianna]} size="size-7" />
          <Button variant="secondary" size="small" trailingIcon={RiArrowRightLine} className="fx-cta">Open route</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 21 · Cabin · 3:4. Story-style gallery: segments fill linearly (clock time
   never eases), the frame cross-fades with a slow settle. Tap to skip. */
const CABIN = ["cabin", "linen-bed", "reading-nook"];
export function CabinStay() {
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setI((v) => (v + 1) % CABIN.length), 4000);
    return () => clearTimeout(t);
  }, [i, reduced]);
  return (
    <FxCard label="Birch cabin stay" className="relative aspect-[3/4]">
      {CABIN.map((slug, k) => (
        <div key={slug} className="fx-look absolute inset-0" data-active={k === i}>
          <Shot slug={slug} />
        </div>
      ))}
      <div className="lf-veil-b absolute inset-0" />
      <div className="absolute inset-x-4 top-3 flex gap-1" aria-hidden>
        {CABIN.map((s, k) => (
          <span key={`${s}-${k === i ? i : "x"}`} className="h-1 flex-1 overflow-hidden rounded-full bg-background-primary-default/50">
            <span className="lf-seg-fill block h-full bg-background-primary-default" data-state={k < i ? "done" : k === i ? "live" : "todo"} />
          </span>
        ))}
      </div>
      <button type="button" aria-label="Next photo" onClick={() => setI((v) => (v + 1) % CABIN.length)} className={cx("absolute inset-0 cursor-pointer", FOCUS)} />
      <div className="pointer-events-none absolute inset-x-5 bottom-5">
        <Eyebrow>Finland · 2 guests</Eyebrow>
        <p className="mt-1 text-title-2-semibold text-text-primary">Birch cabin with sauna</p>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-body-medium text-text-secondary"><span className="text-text-primary">$148</span> / night · free cancel</p>
          <span className="inline-flex items-center gap-1 text-body-2-semibold text-text-primary"><RiStarFill className="size-4 text-chart-8" aria-hidden />4.9</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 22 · Picnic invite · 3:2. Arcs: the guest faces fan out on hover;
   joining squashes your face into the stack. */
export function PicnicInvite() {
  const [going, setGoing] = useState(false);
  const people = [AVATARS.maria, AVATARS.aspen, AVATARS.jaydon, ...(going ? [AVATARS.ann] : [])];
  return (
    <FxCard label="Sunday picnic invite" className="fx-fan-host flex flex-col">
      <Media slug="picnic" ratio="3/2">
        <div className="absolute start-4 top-4 rounded-xl bg-background-primary-default px-3 py-1.5 text-center shadow-sm">
          <p className="text-caption-2-semibold uppercase text-chart-3-active">Jun</p>
          <p className="text-title-3-semibold leading-none text-text-primary">14</p>
        </div>
      </Media>
      <div className="flex flex-col gap-3 p-5">
        <div>
          <p className="text-title-3-semibold text-text-primary">Picnic at Parque Eduardo</p>
          <p className="text-body-2-medium text-text-tertiary">Sunday · 12:30 · bring something sweet</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Faces people={people} size="size-8" />
            <span className="text-body-2-medium text-text-secondary tabular-nums">{people.length} going</span>
          </div>
          <Button variant={going ? "secondary" : "primary"} size="small" leadingIcon={going ? undefined : RiUserAddLine} onClick={() => setGoing((v) => !v)}>
            {going ? "You're in" : "Join"}
          </Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 23 · Hotel · 4:3. The night stepper rolls the total on an odometer — each
   digit column springs with a small per-column delay (follow-through). */
export function HotelRoom() {
  const [nights, setNights] = useState(3);
  const rate = 214;
  return (
    <FxCard label="Hotel Sal, sea room" className="flex flex-col">
      <Media slug="hotel-room" ratio="4/3">
        <div className="absolute start-4 top-4 flex gap-1.5">
          <Chip color="gray" variant="caption">Breakfast</Chip>
          <Chip color="gray" variant="caption">Balcony</Chip>
        </div>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-title-3-semibold text-text-primary">Hotel Sal · Sea room</p>
            <p className="text-body-2-medium text-text-tertiary">Comporta · ${rate} / night</p>
          </div>
          <span className="inline-flex items-center gap-1 text-body-2-semibold text-text-primary"><RiStarFill className="size-4 text-chart-8" aria-hidden />4.8</span>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-xl bg-background-secondary-default p-2 ps-3">
          <span className="text-body-medium text-text-secondary">Nights</span>
          <div className="flex items-center gap-2">
            <IconButton size="small" icon={RiSubtractLine} aria-label="One night fewer" onClick={() => setNights((n) => Math.max(1, n - 1))} />
            <span className="w-6 text-center text-body-semibold text-text-primary tabular-nums" aria-live="polite">{nights}</span>
            <IconButton size="small" icon={RiAddLine} aria-label="One night more" onClick={() => setNights((n) => Math.min(14, n + 1))} />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-caption-1-medium text-text-tertiary">Total</p>
            <p className="text-title-2-semibold text-text-primary">$<Odometer value={(nights * rate).toLocaleString("en-US")} /></p>
          </div>
          <Button variant="primary" leadingIcon={RiCalendarLine}>Book</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 24 · Beach day · 1:1. The UV needle swings past its value and settles —
   follow-through on a spring — over a top-down towel photo. */
export function BeachDay() {
  const uv = 8;
  return (
    <FxCard label="Beach day UV" className="relative aspect-square">
      {(play) => {
        return (
          <>
            <Shot slug="beach-towel" />
            <div className="absolute inset-x-3 bottom-3">
              <div className="fx-glass-solid flex items-center gap-4 rounded-2xl p-4">
                <div className="relative h-14 w-28 shrink-0" aria-hidden>
                  <svg viewBox="0 0 112 56" className="absolute inset-0 size-full">
                    {["stroke-chart-2", "stroke-chart-8", "stroke-chart-3", "stroke-chart-5"].map((s, i) => (
                      <path key={s} d="M 8 52 A 48 48 0 0 1 104 52" fill="none" strokeWidth="8" className={s} pathLength={4} strokeDasharray="0.94 3.06" strokeDashoffset={-i} />
                    ))}
                  </svg>
                  <span className="hl-needle absolute bottom-0.5 start-1/2 -ms-px h-11 w-0.5 rounded-full bg-text-primary" style={{ transform: `rotate(${play ? -90 + (uv / 11) * 180 : -90}deg)`, transitionDelay: "400ms" }} />
                  <span className="absolute bottom-0 start-1/2 size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-caption-1-medium text-text-tertiary">UV index · 13:00</p>
                  <p className="text-title-3-semibold text-text-primary tabular-nums">{uv} · Very high</p>
                  <p className="text-body-2-medium text-text-secondary">Reapply SPF at 14:20</p>
                </div>
              </div>
            </div>
          </>
        );
      }}
    </FxCard>
  );
}

/* 25 · City walk · 9:16. A vertical story with a quiet route summary. */
export function CityWalk() {
  return (
    <FxCard label="Self-guided walk, Alfama" className="relative aspect-[9/16] max-h-[38rem]">
      <Shot slug="city-walk" />
      <div className="lf-veil-t absolute inset-0" />
      <div className="lf-veil-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center gap-2">
          <Img src={AVATARS.livia} alt="" className="size-8 rounded-full object-cover ring-2 ring-background-primary-default" />
          <div>
            <p className="text-body-2-semibold text-text-primary">Livia Saris</p>
            <p className="text-caption-1-medium text-text-tertiary">Local guide · 2h ago</p>
          </div>
        </div>
        <div>
          <Eyebrow>Self-guided walk</Eyebrow>
          <p className="mt-1 text-title-1-semibold text-text-primary">Alfama before the crowds</p>
          <div className="mt-3 flex gap-4">
            <Stat label="Distance" value="3.2" unit="km" />
            <Stat label="Stops" value="7" />
            <Stat label="Coffee" value="2" />
          </div>
          <Button variant="primary" className="fx-cta mt-4 w-full" trailingIcon={RiArrowRightLine}>Start walk</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 26 · Nearby cafés · 16:9 hero + list. Rows slide in one after another
   (overlapping action); the open/closed dot breathes for "open now". */
const CAFES = [
  { k: "Café de Flore", d: "180 m", open: true, r: 4.7 },
  { k: "Le Petit Matin", d: "420 m", open: true, r: 4.5 },
  { k: "Maison Lune", d: "650 m", open: false, r: 4.8 },
];
export function NearbyCafes() {
  return (
    <FxCard label="Cafés nearby" className="flex flex-col">
      <Media slug="cafe-terrace" ratio="16/9">
        <div className="lf-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3">
          <Eyebrow>Saint-Germain · Sunday</Eyebrow>
          <p className="text-title-3-semibold text-text-primary">Terraces in the sun</p>
        </div>
      </Media>
      <ul className="fx-stagger flex flex-col divide-y divide-separator-border px-5 pb-3" role="list">
        {CAFES.map((c, i) => (
          <li key={c.k} className="flex items-center gap-3 py-2.5" style={vars({ "--i": i })}>
            <span className="grid size-9 place-items-center rounded-xl bg-background-secondary-default"><RiRestaurantLine className="size-4 text-foreground-icon-secondary" aria-hidden /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-semibold text-text-primary">{c.k}</p>
              <p className="flex items-center gap-1.5 text-caption-1-medium text-text-tertiary">
                <span className={cx("size-1.5 rounded-full", c.open ? "hl-live bg-chart-2-active text-chart-2" : "bg-text-disabled")} />
                {c.open ? "Open now" : "Opens 08:00"} · {c.d}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-body-2-semibold text-text-primary tabular-nums"><RiStarFill className="size-3.5 text-chart-8" aria-hidden />{c.r}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 27 · Postcard. Tap to flip (spring); on reveal the postmark draws itself
   across the stamp — exaggeration at the scale of a rubber stamp. */
export function Postcard() {
  const [flipped, setFlipped] = useState(false);
  return (
    <FxCard label="Postcard from Paros" className="aspect-[3/2] min-h-60 overflow-visible border-0 bg-transparent" lift={false}>
      <div className="fx-flip h-full" data-flipped={flipped}>
        <div className="fx-flip-inner">
          <div className="fx-flip-face overflow-hidden rounded-3xl border border-border-button-default">
            <Shot slug="coast-villa" />
            <div className="lf-veil-b absolute inset-0" />
            <p className="absolute bottom-4 start-5 text-title-1-semibold italic text-text-primary">Greetings from Paros</p>
          </div>
          <div className="fx-flip-face fx-flip-back grid grid-cols-[1.3fr_1fr] gap-4 rounded-3xl border border-border-button-default bg-background-primary-default p-5">
            <p className="text-body-regular italic text-text-secondary">Swam before breakfast, slept after lunch, ate figs on the wall. Wish you could see the colour of the water at six. — A.</p>
            <div className="flex flex-col border-s border-separator-border ps-4">
              <div className="relative ms-auto grid h-16 w-14 place-items-center rounded-sm border-2 border-dashed border-chart-3 bg-status-rose-background">
                <RiSunFill className="size-6 text-chart-3-active" aria-hidden />
                <svg viewBox="0 0 80 40" className="absolute -start-8 top-2 h-10 w-20" aria-hidden>
                  <path d="M2 10 q 9 -8 18 0 t 18 0 t 18 0 t 18 0 M2 20 q 9 -8 18 0 t 18 0 t 18 0 t 18 0 M2 30 q 9 -8 18 0 t 18 0 t 18 0 t 18 0" fill="none" strokeWidth="1.5" className="lf-postmark stroke-text-tertiary" />
                </svg>
              </div>
              <div className="mt-auto flex flex-col gap-2">
                {["Maria Lubin", "Rua das Flores 12", "Porto, Portugal"].map((l) => <p key={l} className="border-b border-separator-border pb-0.5 text-caption-1-medium text-text-primary">{l}</p>)}
              </div>
            </div>
          </div>
        </div>
      </div>
      <button type="button" aria-pressed={flipped} aria-label={flipped ? "Show the photo side" : "Turn the postcard over"} onClick={() => setFlipped((f) => !f)} className={cx("absolute inset-0 z-10 cursor-pointer rounded-3xl", FOCUS)} />
    </FxCard>
  );
}

/* 28 · Itinerary. A vertical timeline whose rows deal in on reveal
   (overlapping action), with the current slot marked by a live dot. */
const PLAN = [
  { t: "08:00", k: "Swim at Kolymbithres", c: "bg-chart-4" },
  { t: "10:30", k: "Breakfast in Naoussa", c: "bg-chart-8" },
  { t: "13:00", k: "Siesta", c: "bg-chart-5" },
  { t: "17:30", k: "Ferry to Antiparos", c: "bg-chart-1" },
  { t: "20:30", k: "Dinner at the harbour", c: "bg-chart-3" },
];
export function Itinerary() {
  return (
    <FxCard label="Day plan" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <div>
          <Eyebrow>Day 3 · Saturday</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Paros, slowly</p>
        </div>
        <Chip color="soft" variant="caption">5 plans</Chip>
      </div>
      <ol className="fx-stagger relative mt-4 flex flex-col gap-3 ps-5 before:absolute before:inset-y-1 before:start-[5px] before:w-px before:bg-separator-border" role="list">
        {PLAN.map((p, i) => (
          <li key={p.k} className="relative flex items-baseline gap-3" style={vars({ "--i": i })}>
            <span className={cx("absolute -start-5 top-1.5 size-[11px] rounded-full ring-4 ring-background-primary-default", p.c, i === 1 && "text-chart-8")}>
              {i === 1 ? <span className="hl-live absolute inset-0 rounded-full" aria-hidden /> : null}
            </span>
            <span className="w-11 shrink-0 text-caption-1-semibold text-text-tertiary tabular-nums">{p.t}</span>
            <span className={cx("text-body-medium", i === 1 ? "text-text-primary" : "text-text-secondary")}>{p.k}</span>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 29 · Two clocks. Home and away; the hands sweep in on reveal and the
   difference is the headline, not the times. */
function Clock({ h, m, play }: { h: number; m: number; play: boolean }) {
  return (
    <div className="relative size-24 rounded-full border border-border-button-default bg-background-secondary-default" aria-hidden>
      <span className="hl-needle absolute bottom-1/2 start-1/2 -ms-[1.5px] h-6 w-[3px] rounded-full bg-text-primary" style={{ transform: `rotate(${play ? (h % 12) * 30 + m / 2 : 0}deg)` }} />
      <span className="hl-needle absolute bottom-1/2 start-1/2 -ms-px h-9 w-0.5 rounded-full bg-chart-6" style={{ transform: `rotate(${play ? m * 6 : 0}deg)`, transitionDelay: "120ms" }} />
      <span className="absolute start-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-text-primary" />
    </div>
  );
}
export function TimeZones() {
  return (
    <FxCard label="Time zones" className="flex flex-col p-5">
      {(play) => (
        <>
          <Eyebrow>Time zones</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Athens is 2 h ahead</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[{ c: "Lisbon", h: 9, m: 40, n: "Home" }, { c: "Athens", h: 11, m: 40, n: "Away" }].map((z) => (
              <div key={z.c} className="flex flex-col items-center gap-2 rounded-2xl bg-background-secondary-default/60 p-3">
                <Clock h={z.h} m={z.m} play={play} />
                <p className="text-body-semibold text-text-primary">{z.c}</p>
                <p className="text-caption-1-medium text-text-tertiary tabular-nums">{z.n} · {String(z.h).padStart(2, "0")}:{z.m}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 30 · Countdown. Days roll on an odometer once a second ticks over —
   anticipation built into a number. */
export function TripCountdown() {
  const reduced = usePrefersReducedMotion();
  const [s, setS] = useState(12 * 86400 + 6 * 3600 + 42 * 60 + 18);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setS((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, [reduced]);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <FxCard label="Trip countdown" className="flex flex-col bg-status-cyan-background p-5">
      <Eyebrow className="text-status-cyan-text">Paros in</Eyebrow>
      <div className="mt-3 flex items-end gap-3 text-text-primary">
        {[
          [pad(d), "days"],
          [pad(h), "hrs"],
          [pad(m), "min"],
          [pad(sec), "sec"],
        ].map(([v, l]) => (
          <div key={l} className="flex flex-col items-center">
            <span className="rounded-xl bg-background-primary-default px-2 py-1 text-title-1-semibold shadow-xs"><Odometer value={v!} /></span>
            <span className="mt-1 text-caption-1-medium text-text-secondary">{l}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-body-2-medium text-text-secondary">Jun 12 · TP 1214 · 09:40 from LIS</p>
    </FxCard>
  );
}
