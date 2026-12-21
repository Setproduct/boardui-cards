"use client";

import { useState } from "react";
import { RiArrowLeftSLine } from "@/components/foundations/icons/remix/RiArrowLeftSLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiBookmarkFill } from "@/components/foundations/icons/remix/RiBookmarkFill";
import { RiBookmarkLine } from "@/components/foundations/icons/remix/RiBookmarkLine";
import { RiCompass3Line } from "@/components/foundations/icons/remix/RiCompass3Line";
import { RiCupLine } from "@/components/foundations/icons/remix/RiCupLine";
import { RiDirectionLine } from "@/components/foundations/icons/remix/RiDirectionLine";
import { RiHeartFill } from "@/components/foundations/icons/remix/RiHeartFill";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiMapPin2Fill } from "@/components/foundations/icons/remix/RiMapPin2Fill";
import { RiRestaurantLine } from "@/components/foundations/icons/remix/RiRestaurantLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiTimeLine } from "@/components/foundations/icons/remix/RiTimeLine";
import { RiWalkLine } from "@/components/foundations/icons/remix/RiWalkLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  Eyebrow,
  Faces,
  FOCUS,
  FxCard,
  MapBase,
  MeDot,
  Pin,
  Shot,
  Stat,
  tint,
  vars,
} from "@/components/application/maps/mp-kit";
import { Img } from "@/components/foundations/image/img";

/* 08 · Place detail · 3:4. Squash & stretch: the save heart lands big and
   settles; the "open now" dot breathes so the one live fact reads first. */
export function PlaceDetail() {
  const [saved, setSaved] = useState(false);
  return (
    <FxCard label="Café Fábrica, place details" className="flex flex-col">
      <div className="relative aspect-[4/3]">
        <Shot slug="cafe-corner" />
        <button
          type="button"
          aria-pressed={saved}
          aria-label={saved ? "Remove from saved" : "Save place"}
          onClick={() => setSaved((v) => !v)}
          className={cx("lf-save fx-glass-solid absolute end-3 top-3 grid size-10 cursor-pointer place-items-center rounded-full", FOCUS)}
        >
          {saved ? <RiHeartFill className="size-5 text-chart-3-active" aria-hidden /> : <RiHeartLine className="size-5 text-foreground-icon-primary" aria-hidden />}
        </button>
        <span className="fx-glass-solid absolute start-3 bottom-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">
          <span className="fx-pulse size-1.5 rounded-full bg-status-lime-text text-status-lime-text" />
          Open · until 19:00
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-caption-1-medium text-text-tertiary">
          <span className="inline-flex items-center gap-1 text-body-2-semibold text-text-primary"><RiStarFill className="size-4 text-chart-8" aria-hidden />4.8</span>
          <span>1,204 reviews · Café · €€</span>
        </div>
        <h3 className="mt-1 text-title-3-semibold text-text-primary">Café Fábrica</h3>
        <p className="text-body-2-regular text-text-secondary">Flat whites, cardamom buns and a quiet garden table.</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { k: "Walk", v: "6 min", icon: RiWalkLine },
            { k: "Busy", v: "Not too", icon: RiTimeLine },
            { k: "Distance", v: "450 m", icon: RiMapPin2Fill },
          ].map((m) => (
            <div key={m.k} className="rounded-xl bg-background-secondary-default p-2.5">
              <m.icon className="size-4 text-foreground-icon-tertiary" aria-hidden />
              <p className="mt-1 text-body-2-semibold text-text-primary">{m.v}</p>
              <p className="text-caption-2-medium text-text-tertiary">{m.k}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="primary" leadingIcon={RiDirectionLine} className="flex-1">Directions</Button>
          <Button variant="secondary">Menu</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 09 · Map + list · split 16:9. Overlapping action: hovering a row lifts its
   pin and dims the rest — map and list move as one thought. */
const NEARBY = [
  { name: "Copenhagen Coffee Lab", type: "Coffee", rating: 4.7, min: 3, x: 132, y: 92, icon: RiCupLine, tone: 8 },
  { name: "Taberna da Rua", type: "Portuguese", rating: 4.6, min: 7, x: 248, y: 150, icon: RiRestaurantLine, tone: 3 },
  { name: "Dear Breakfast", type: "Brunch", rating: 4.5, min: 9, x: 312, y: 70, icon: RiCupLine, tone: 1 },
  { name: "Cervejaria Ramiro", type: "Seafood", rating: 4.8, min: 12, x: 96, y: 186, icon: RiRestaurantLine, tone: 5 },
];
export function MapList() {
  const [hot, setHot] = useState<number | null>(null);
  return (
    <FxCard label="Places near you" className="grid flex-1 sm:grid-cols-[7fr_5fr]">
      <div className="relative min-h-60 sm:aspect-auto">
        <MapBase>
          <MeDot x={196} y={128} />
          {NEARBY.map((p, i) => (
            <g key={p.name} className="mp-pin-hot transition-opacity duration-300" data-hot={hot === i} style={{ opacity: hot === null || hot === i ? 1 : 0.35 }}>
              <Pin x={p.x} y={p.y} i={i} className={hot === i ? "fill-accent-600" : "fill-chart-3-active"} />
            </g>
          ))}
        </MapBase>
        <span className="fx-glass-solid absolute start-3 top-3 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Within 15 min walk</span>
      </div>
      <div className="flex flex-col p-4">
        <div className="flex items-center justify-between px-1">
          <p className="text-headline-semibold text-text-primary">Nearby</p>
          <span className="text-caption-1-medium text-text-tertiary">{NEARBY.length} places</span>
        </div>
        <ul className="fx-stagger mt-2 flex flex-col" role="list">
          {NEARBY.map((p, i) => (
            <li key={p.name} style={vars({ "--i": i })}>
              <button
                type="button"
                onMouseEnter={() => setHot(i)}
                onMouseLeave={() => setHot(null)}
                onFocus={() => setHot(i)}
                onBlur={() => setHot(null)}
                className={cx("flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 text-start transition-colors hover:bg-background-secondary-default", FOCUS)}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg" style={tint(p.tone, 40)}>
                  <p.icon className="size-4 text-text-primary" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-body-2-semibold text-text-primary">{p.name}</span>
                  <span className="block text-caption-1-medium text-text-tertiary">{p.type} · ★ {p.rating}</span>
                </span>
                <span className="text-caption-1-semibold text-text-secondary tabular-nums">{p.min} min</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 10 · Search radius · 1:1. Squash & stretch: dragging the slider makes the
   ring overshoot to its new size on a spring, like a rubber band. */
export function SearchRadius() {
  const [km, setKm] = useState(2);
  const r = 26 + km * 18;
  const count = [0, 14, 38, 71, 112, 164][km];
  return (
    <FxCard label="Search radius" className="relative flex aspect-square flex-col">
      <MapBase river={false}>
        <circle cx="200" cy="140" r={r} className="mp-radius fill-accent-500 stroke-accent-500" fillOpacity="0.12" strokeWidth="2" strokeDasharray="6 5" />
        <MeDot x={200} y={140} />
      </MapBase>
      <div className="relative mt-auto p-3">
        <div className="fx-glass-solid rounded-2xl p-4">
          <div className="flex items-baseline justify-between">
            <p className="text-headline-semibold text-text-primary">Within {km} km</p>
            <p className="text-body-2-medium text-text-secondary tabular-nums">{count} places</p>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            step={1}
            value={km}
            onChange={(e) => setKm(Number(e.target.value))}
            aria-label="Search radius in kilometres"
            className={cx("mp-range mt-3 w-full cursor-pointer", FOCUS)}
          />
          <div className="mt-1 flex justify-between text-caption-2-medium text-text-tertiary tabular-nums">
            {[1, 2, 3, 4, 5].map((n) => <span key={n}>{n}</span>)}
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 11 · Saved lists · stacked. Arcs: on hover the three covers fan out on a
   curve, the way you'd spread postcards on a table. */
const LISTS = [
  { title: "Weekend in Porto", n: 18, slug: "street-pano" },
  { title: "Coffee to try", n: 9, slug: "cafe-corner" },
  { title: "Lighthouses", n: 6, slug: "lighthouse" },
];
export function SavedLists() {
  return (
    <FxCard label="Your saved lists" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Saved</Eyebrow>
        <RiBookmarkFill className="size-4 text-accent-500" aria-hidden />
      </div>
      <div className="mp-deck relative mx-auto mt-6 h-36 w-44">
        {LISTS.map((l, i) => (
          <div key={l.title} className="mp-deck-card absolute inset-0 overflow-hidden rounded-2xl border-4 border-background-primary-default shadow-lg" style={vars({ "--i": i - 1 })}>
            <Shot slug={l.slug} />
          </div>
        ))}
      </div>
      <ul className="mt-6 flex flex-col divide-y divide-separator-border" role="list">
        {LISTS.map((l) => (
          <li key={l.title} className="flex items-center justify-between py-2.5">
            <span className="text-body-2-semibold text-text-primary">{l.title}</span>
            <span className="text-caption-1-medium text-text-tertiary tabular-nums">{l.n} places</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 12 · Street view · 21:9. Staging: one compass, one heading. Arrows step the
   panorama with ease-out, the compass needle follows with a little overshoot. */
const HEADINGS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
export function StreetView() {
  const [h, setH] = useState(2);
  const step = (d: number) => setH((v) => (v + d + 8) % 8);
  return (
    <FxCard label="Street view, Rua das Flores" className="relative aspect-[4/3] sm:aspect-[21/9]">
      <div className="absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Img
          src="/maps/street-pano.webp"
          alt=""
          className="mp-pano absolute inset-y-0 h-full w-[140%] max-w-none object-cover"
          style={{ transform: `translateX(${-(h / 7) * 28}%)` }}
        />
      </div>
      <div className="lf-veil-t absolute inset-x-0 top-0 h-28" />
      <div className="relative flex h-full flex-col justify-between p-4 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="fx-glass-solid rounded-2xl px-4 py-3">
            <p className="text-headline-semibold text-text-primary">Rua das Flores</p>
            <p className="text-caption-1-medium text-text-tertiary">Porto · captured May 2026</p>
          </div>
          <div className="fx-glass-solid grid size-16 place-items-center rounded-full" aria-label={`Facing ${HEADINGS[h]}`} role="img">
            <div className="mp-needle relative size-12" style={{ transform: `rotate(${-h * 45}deg)` }}>
              <RiCompass3Line className="size-12 text-foreground-icon-tertiary" aria-hidden />
              <span className="absolute inset-x-0 top-0 text-center text-caption-2-bold text-chart-3-active">N</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          <IconButton icon={RiArrowLeftSLine} aria-label="Look left" onClick={() => step(-1)} />
          <span className="fx-glass-solid min-w-20 rounded-full px-3 py-1.5 text-center text-body-2-semibold text-text-primary tabular-nums">{HEADINGS[h]} · {h * 45}°</span>
          <IconButton icon={RiArrowRightSLine} aria-label="Look right" onClick={() => step(1)} />
        </div>
      </div>
    </FxCard>
  );
}

/* 13 · Guide · 4:5 editorial. Static on purpose: a printed-map flat lay with
   a serif-free headline. Some cards earn trust by holding still. */
export function CityGuide() {
  const [saved, setSaved] = useState(false);
  return (
    <FxCard label="Lisbon in 48 hours guide" className="relative aspect-[4/5]">
      <Shot slug="paper-map" />
      <div className="lf-veil-b absolute inset-0" />
      <div className="absolute inset-x-5 bottom-5">
        <Chip color="orange" variant="caption">Guide · 12 stops</Chip>
        <h3 className="mt-2 text-title-1-semibold text-text-primary text-balance">Lisbon in 48 hours</h3>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Faces people={[AVATARS.livia, AVATARS.john, AVATARS.kianna]} size="size-7" />
            <span className="text-caption-1-medium text-text-secondary">Saved by 3.2k</span>
          </div>
          <Button
            variant="secondary"
            size="small"
            leadingIcon={saved ? RiBookmarkFill : RiBookmarkLine}
            aria-pressed={saved}
            onClick={() => setSaved((v) => !v)}
            className="lf-save"
          >
            {saved ? "Saved" : "Save"}
          </Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 14 · Check-in streak. Exaggeration: the new stamp slams in rotated, the
   way a passport stamp is never quite straight. */
const STAMPS = ["Lisbon", "Porto", "Sintra", "Évora", "Lagos", "Faro"];
export function CheckIns() {
  return (
    <FxCard label="City check-ins" className="flex flex-col p-5">
      <div className="flex items-start justify-between">
        <div>
          <Eyebrow>Explorer · 2026</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-primary">6 of 18 cities</p>
        </div>
        <span className="fx-stamp grid size-16 place-items-center rounded-full border-2 border-dashed border-chart-3-active text-center text-caption-2-bold uppercase leading-tight text-chart-3-active">New<br />Faro</span>
      </div>
      <div className="mt-4 grid grid-cols-9 gap-1.5">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} className={cx("aspect-square rounded-md", i < 6 ? "" : "bg-background-tertiary-default")} style={i < 6 ? tint([1, 4, 7, 8, 5, 3][i], 70) : undefined} />
        ))}
      </div>
      <p className="mt-3 truncate text-caption-1-medium text-text-tertiary">{STAMPS.join(" · ")}</p>
      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-separator-border pt-4">
        <Stat label="Km walked" value="214" />
        <Stat label="Places" value="96" />
        <Stat label="Photos" value="1.1k" />
      </div>
    </FxCard>
  );
}
