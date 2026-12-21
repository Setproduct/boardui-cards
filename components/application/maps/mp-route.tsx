"use client";

import { useEffect, useRef, useState } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowUpLine } from "@/components/foundations/icons/remix/RiArrowUpLine";
import { RiCameraLine } from "@/components/foundations/icons/remix/RiCameraLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiCornerUpLeftLine } from "@/components/foundations/icons/remix/RiCornerUpLeftLine";
import { RiCornerUpRightLine } from "@/components/foundations/icons/remix/RiCornerUpRightLine";
import { RiCupLine } from "@/components/foundations/icons/remix/RiCupLine";
import { RiHotelBedLine } from "@/components/foundations/icons/remix/RiHotelBedLine";
import { RiNavigationFill } from "@/components/foundations/icons/remix/RiNavigationFill";
import { RiPhoneLine } from "@/components/foundations/icons/remix/RiPhoneLine";
import { RiRestaurantLine } from "@/components/foundations/icons/remix/RiRestaurantLine";
import { RiShareLine } from "@/components/foundations/icons/remix/RiShareLine";
import { RiSubwayLine } from "@/components/foundations/icons/remix/RiSubwayLine";
import { RiTrainLine } from "@/components/foundations/icons/remix/RiTrainLine";
import { RiWalkLine } from "@/components/foundations/icons/remix/RiWalkLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { SearchField } from "@/components/base/search-field/search-field";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  MapBase,
  MeDot,
  Odometer,
  Pin,
  Route,
  Seg,
  Shot,
  Stat,
  tint,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/maps/mp-kit";
import { Img } from "@/components/foundations/image/img";

/* 01 · City hero · 21:9. Slow in / out: the aerial drifts for 24 seconds,
   two place labels bob out of phase so the city feels alive, not busy. */
const CATS = [
  { id: "coffee", label: "Coffee", icon: RiCupLine },
  { id: "food", label: "Food", icon: RiRestaurantLine },
  { id: "views", label: "Viewpoints", icon: RiCameraLine },
  { id: "stay", label: "Hotels", icon: RiHotelBedLine },
] as const;
const FLOATERS = [
  { name: "Miradouro da Graça", meta: "8 min walk", x: "64%", y: "34%", delay: "0s", tone: 3 },
  { name: "Time Out Market", meta: "Open · 4.6", x: "82%", y: "62%", delay: "-1.6s", tone: 1 },
];
export function CityHero() {
  const [cat, setCat] = useState<string>("coffee");
  return (
    <FxCard label="Explore Lisbon" className="relative aspect-[4/5] sm:aspect-[21/9]">
      <Shot slug="city-aerial" className="lf-drift" />
      <div className="lf-veil-b absolute inset-0 sm:hidden" />
      <div className="lf-veil-s absolute inset-0 max-sm:hidden" />
      {FLOATERS.map((f) => (
        <div key={f.name} className="absolute hidden -translate-x-1/2 -translate-y-full md:block" style={{ left: f.x, top: f.y }} aria-hidden>
          <div className="mp-bob flex flex-col items-center" style={{ animationDelay: f.delay }}>
            <div className="fx-glass-solid flex items-center gap-2 whitespace-nowrap rounded-full py-1.5 ps-1.5 pe-3 shadow-lg">
              <span className="grid size-6 place-items-center rounded-full" style={tint(f.tone, 60)}>
                <RiCameraLine className="size-3.5 text-text-primary" />
              </span>
              <span className="text-body-2-semibold text-text-primary">{f.name}</span>
              <span className="text-caption-1-medium text-text-tertiary">{f.meta}</span>
            </div>
            <span className="h-4 w-0.5 bg-background-primary-default" />
            <span className="size-2.5 rounded-full border-2 border-background-primary-default bg-accent-500" />
          </div>
        </div>
      ))}
      <div className="relative flex h-full max-w-md flex-col justify-end gap-4 p-6 sm:justify-center sm:p-10">
        <div>
          <Eyebrow>Lisbon · Sunny, 21°</Eyebrow>
          <h3 className="mt-2 text-title-1-semibold text-text-primary text-balance">Where to this afternoon?</h3>
          <p className="mt-1 text-body-regular text-text-secondary">412 places open near you, 38 of them within a ten-minute walk.</p>
        </div>
        <SearchField aria-label="Search Lisbon" placeholder="Search places or addresses" className="w-full" />
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => {
            const on = c.id === cat;
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setCat(c.id)}
                className={cx(
                  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-body-2-medium transition-[background-color,transform] duration-200 active:scale-95",
                  on ? "border-transparent bg-button-primary text-text-white" : "border-border-button-default bg-background-primary-default text-text-primary hover:bg-background-primary-hover",
                  FOCUS,
                )}
              >
                <Icon className="size-4" aria-hidden />
                {c.label}
              </button>
            );
          })}
        </div>
      </div>
    </FxCard>
  );
}

/* 02 · Turn-by-turn. Anticipation: under 100 m the arrow starts nudging
   toward the turn, so the eye is ready before the voice says "now". */
const STEPS = [
  { icon: RiCornerUpRightLine, verb: "Turn right onto", street: "Rua Augusta", from: 320, lanes: [0, 0, 1, 1] },
  { icon: RiArrowUpLine, verb: "Continue on", street: "Av. da Liberdade", from: 560, lanes: [1, 1, 1, 0] },
  { icon: RiCornerUpLeftLine, verb: "Turn left onto", street: "Praça do Comércio", from: 240, lanes: [1, 1, 0, 0] },
];
const LANE_ICONS = [RiCornerUpLeftLine, RiArrowUpLine, RiArrowUpLine, RiCornerUpRightLine];
export function TurnByTurn() {
  const reduced = usePrefersReducedMotion();
  const [nav, setNav] = useState({ step: 0, dist: STEPS[0].from });
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setNav(({ step, dist }) => {
        if (dist > 20) return { step, dist: dist - 20 };
        const next = (step + 1) % STEPS.length;
        return { step: next, dist: STEPS[next].from };
      });
    }, 320);
    return () => clearInterval(id);
  }, [reduced]);
  const s = STEPS[nav.step];
  const Icon = s.icon;
  return (
    <FxCard label="Turn-by-turn navigation" className="flex flex-col">
      <div className="bg-accent-600 p-5 text-text-white">
        <div className="flex items-center gap-4">
          <span key={nav.step} className="mp-turn-in grid size-16 shrink-0 place-items-center rounded-2xl bg-accent-500">
            <Icon className={cx("size-10", nav.dist <= 100 && "mp-nudge")} aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="flex items-baseline gap-1 text-display-4-semibold tabular-nums" aria-live="off">
              <Odometer value={String(nav.dist)} />
              <span className="text-title-3-medium">m</span>
            </p>
            <p className="truncate text-body-medium">
              {s.verb} <span className="text-body-semibold">{s.street}</span>
            </p>
          </div>
        </div>
        <div className="mt-4 flex gap-1.5" aria-label="Lane guidance">
          {LANE_ICONS.map((L, i) => (
            <span key={i} className={cx("grid h-9 flex-1 place-items-center rounded-lg bg-accent-700 transition-opacity duration-300", s.lanes[i] ? "opacity-100" : "opacity-40")}>
              <L className="size-5" aria-hidden />
            </span>
          ))}
        </div>
      </div>
      <div className="relative h-36">
        <MapBase river={false}>
          <Route d="M200 300 C 196 220, 170 160, 182 122 S 300 96, 400 100" draw={false} />
          <MeDot x={196} y={210} />
        </MapBase>
      </div>
      <div className="flex items-center gap-4 border-t border-separator-border p-4">
        <Stat label="Arrive" value="14:32" />
        <Stat label="Left" value="2.4" unit="km" />
        <Stat label="Time" value="9" unit="min" />
        <IconButton icon={RiCloseLine} aria-label="End route" className="ms-auto" />
      </div>
    </FxCard>
  );
}

/* 03 · Route compare. Staging: the chosen route redraws on top in accent,
   the other two fall back to grey, so there is only ever one answer. */
const ROUTES = [
  { id: "fast", label: "Fastest", time: 18, km: "7.2 km", note: "Light traffic via A2", d: "M44 252 C 120 244, 150 134, 182 122 S 320 104, 356 46" },
  { id: "scenic", label: "Scenic", time: 26, km: "9.8 km", note: "Riverside, three viewpoints", d: "M44 252 C 60 200, 36 146, 62 118 S 200 44, 286 50 S 340 40, 356 46" },
  { id: "free", label: "No tolls", time: 22, km: "8.1 km", note: "Avoids one toll, €0", d: "M44 252 C 170 272, 300 236, 318 160 S 348 86, 356 46" },
] as const;
type RouteId = (typeof ROUTES)[number]["id"];
export function RouteCompare() {
  const [sel, setSel] = useState<RouteId>("fast");
  const route = ROUTES.find((r) => r.id === sel)!;
  return (
    <FxCard label="Compare routes" className="flex flex-col">
      <div className="flex items-center justify-between p-5 pb-3">
        <div>
          <Eyebrow>Home → Studio</Eyebrow>
          <p className="mt-1 text-headline-semibold text-text-primary">Three ways across town</p>
        </div>
        <Chip color="lime" variant="caption">Leave now</Chip>
      </div>
      <div className="relative mx-3 h-52 overflow-hidden rounded-2xl">
        <MapBase>
          {ROUTES.filter((r) => r.id !== sel).map((r) => (
            <path key={r.id} d={r.d} fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-foreground-icon-quaternary" />
          ))}
          <g key={sel} className="mp-redraw">
            <Route d={route.d} />
          </g>
          <circle cx="44" cy="252" r="7" className="fill-background-primary-default stroke-accent-500" strokeWidth="3" />
          <Pin x={356} y={46} />
        </MapBase>
      </div>
      <div className="p-5 pt-4">
        <Seg label="Route" value={sel} onChange={setSel} options={ROUTES.map((r) => [r.id, r.label] as const)} className="w-full" />
        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-title-1-semibold text-text-primary tabular-nums">
              <Odometer value={String(route.time)} /> <span className="text-body-medium text-text-tertiary">min · {route.km}</span>
            </p>
            <p className="truncate text-body-2-medium text-text-secondary">{route.note}</p>
          </div>
          <Button variant="primary" leadingIcon={RiNavigationFill}>Go</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 04 · Live ETA · 4:5. Slow in / out: the car eases away from the kerb and
   eases into the stop, like a real one — never a constant crawl. */
const DRIVE = "M110 276 C 120 210, 170 176, 182 124 S 250 100, 280 80";
export function LiveEta() {
  const reduced = usePrefersReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  useEffect(() => {
    const path = pathRef.current;
    const car = carRef.current;
    if (!path || !car) return;
    const len = path.getTotalLength();
    const place = (t: number) => {
      const pt = path.getPointAtLength(t * len);
      car.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    };
    if (reduced) return place(0.5);
    let raf = 0;
    const start = performance.now();
    const D = 9000;
    const tick = (now: number) => {
      const k = Math.min(((now - start) % (D + 1200)) / D, 1);
      const eased = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      place(0.04 + eased * 0.86);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);
  return (
    <FxCard label="Driver arriving" className="relative aspect-[4/5]">
      <MapBase>
        <path ref={pathRef} d={DRIVE} fill="none" strokeWidth="5" strokeDasharray="1 9" strokeLinecap="round" className="stroke-accent-500" />
        <Pin x={280} y={80} />
        <g ref={carRef} transform="translate(110 276)">
          <circle r="15" className="mp-halo fill-accent-500" opacity="0.2" />
          <circle r="10" className="fill-background-primary-default stroke-accent-500" strokeWidth="3" />
          <circle r="4" className="fill-accent-500" />
        </g>
      </MapBase>
      <div className="lf-veil-t absolute inset-x-0 top-0 h-24" />
      <div className="absolute start-4 top-4">
        <Chip color="cyan" variant="caption">Live · updated just now</Chip>
      </div>
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid rounded-2xl p-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Img src={AVATARS.michael} alt="" className="size-11 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-headline-semibold text-text-primary">Michael is on the way</p>
              <p className="truncate text-caption-1-medium text-text-tertiary">
                Grey Prius · <span dir="ltr">AA-24-NK</span>
              </p>
            </div>
            <div className="text-end">
              <p className="text-title-2-semibold text-text-primary tabular-nums">6</p>
              <p className="text-caption-1-medium text-text-tertiary">min</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <Button variant="primary" leadingIcon={RiShareLine} className="flex-1">Share ETA</Button>
            <IconButton icon={RiPhoneLine} aria-label="Call Michael" />
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 05 · Transit legs. Timing: the departure ticks in real seconds — the one
   number on the card that is allowed to move. Legs stagger in like stops. */
const LEGS = [
  { icon: RiWalkLine, title: "Walk to Baixa-Chiado", meta: "4 min · 290 m", tone: 0 },
  { icon: RiSubwayLine, title: "Blue line → Santa Apolónia", meta: "3 stops · 6 min", tone: 4 },
  { icon: RiTrainLine, title: "Tram 28E → Graça", meta: "5 stops · 11 min", tone: 8 },
  { icon: RiWalkLine, title: "Walk to the viewpoint", meta: "2 min · 140 m", tone: 0 },
];
export function TransitLegs() {
  const reduced = usePrefersReducedMotion();
  const [secs, setSecs] = useState(168);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setSecs((s) => (s <= 1 ? 168 : s - 1)), 1000);
    return () => clearInterval(id);
  }, [reduced]);
  return (
    <FxCard label="Transit directions" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Arrive 15:04</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-primary tabular-nums">23 min</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-status-lime-background px-2.5 py-1 text-caption-1-semibold text-status-lime-text tabular-nums">
          <span className="fx-pulse size-1.5 rounded-full bg-status-lime-text" />
          in {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
        </span>
      </div>
      <ol className="fx-stagger mt-4 flex flex-col" role="list">
        {LEGS.map((leg, i) => {
          const Icon = leg.icon;
          const walk = leg.tone === 0;
          return (
            <li key={leg.title} className="flex gap-3" style={vars({ "--i": i })}>
              <div className="flex flex-col items-center">
                <span className="grid size-8 shrink-0 place-items-center rounded-full" style={walk ? undefined : tint(leg.tone, 45)}>
                  <Icon className={cx("size-4", walk ? "text-foreground-icon-tertiary" : "text-text-primary")} aria-hidden />
                </span>
                {i < LEGS.length - 1 ? (
                  <span
                    className={cx("my-1 w-1 flex-1 rounded-full", walk && "bg-[length:4px_8px] bg-repeat-y")}
                    style={walk ? { backgroundImage: "radial-gradient(circle, var(--color-border-button-hover) 1.5px, transparent 2px)" } : { background: `var(--color-chart-${leg.tone})` }}
                  />
                ) : null}
              </div>
              <div className="min-w-0 pb-4">
                <p className="truncate text-body-semibold text-text-primary">{leg.title}</p>
                <p className="text-caption-1-medium text-text-tertiary">{leg.meta}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <Button variant="secondary" trailingIcon={RiArrowRightLine} className="fx-cta mt-auto w-full">Start trip</Button>
    </FxCard>
  );
}

/* 06 · Scenic drive · 9:16. Secondary action: centre-line dashes stream
   past under the title — a tiny road that sells "drive" without a word. */
export function CoastalDrive() {
  return (
    <FxCard label="Scenic coastal drive" className="relative aspect-[9/16]">
      <Shot slug="coastal-road" />
      <div className="lf-veil-b absolute inset-0" />
      <span className="fx-glass-solid absolute start-4 top-4 rounded-full px-3 py-1 text-caption-1-semibold text-text-primary">Scenic drive</span>
      <div className="absolute inset-x-4 bottom-4">
        <h3 className="text-title-2-semibold text-text-primary">Estrada da Arrábida</h3>
        <p className="mt-1 text-body-2-medium text-text-secondary">38 km of cliff road · best at golden hour</p>
        <svg viewBox="0 0 200 8" className="mt-3 h-2 w-full" preserveAspectRatio="none" aria-hidden>
          <rect width="200" height="8" rx="4" className="fill-background-tertiary-default" />
          <path d="M0 4 H200" strokeWidth="2" strokeDasharray="10 8" className="mp-lane stroke-chart-8-active" />
        </svg>
        <div className="mt-3 flex items-center justify-between">
          <Stat label="Drive" value="52" unit="min" />
          <Stat label="Stops" value="14" className="text-end" />
        </div>
        <Button variant="primary" leadingIcon={RiNavigationFill} className="mt-3 w-full">Start drive</Button>
      </div>
    </FxCard>
  );
}

/* 07 · Hike summary · split. Follow-through: the elevation line draws, then
   the summit flag lands a beat later and overshoots. */
const ELEV = "M0 92 C 20 88, 30 70, 50 72 S 80 50, 100 46 S 130 14, 150 12 S 175 40, 200 52 S 230 76, 260 80";
export function HikeSummary() {
  return (
    <FxCard label="Hike summary" className="grid sm:grid-cols-[5fr_6fr]">
      {(play) => (
        <>
          <div className="relative min-h-52">
            <Shot slug="mountain-trail" />
            <span className="fx-glass-solid absolute start-3 top-3 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Sunday · 08:12</span>
          </div>
          <div className="flex flex-col p-5">
            <Eyebrow>Completed hike</Eyebrow>
            <h3 className="mt-1 text-title-3-semibold text-text-primary">Serra da Estrela ridge</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <Stat label="Distance" value={<CountUp to={124} play={play} format={(v) => (v / 10).toFixed(1)} />} unit="km" />
              <Stat label="Time" value="3:42" />
              <Stat label="Climb" value={<CountUp to={684} play={play} />} unit="m" />
            </div>
            <div className="relative mt-auto h-32">
              <svg viewBox="0 0 260 100" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-24 w-full" aria-hidden>
                <path d={`${ELEV} L260 100 L0 100Z`} style={{ fill: tint(7, 30).background }} className="fx-fade-late" />
                <path d={ELEV} fill="none" strokeWidth="2.5" pathLength={1} className="fx-draw stroke-chart-7-active" style={vars({ "--len": 1 })} />
              </svg>
              <span className="mp-flag absolute -translate-x-1/2 -translate-y-full rounded-md bg-button-primary px-1.5 py-0.5 text-caption-2-semibold text-text-white tabular-nums" style={{ left: "57.7%", top: "3.6rem" }}>
                1,993 m
              </span>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}
