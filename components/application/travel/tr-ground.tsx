"use client";

import { useEffect, useState } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBikeLine } from "@/components/foundations/icons/remix/RiBikeLine";
import { RiBusLine } from "@/components/foundations/icons/remix/RiBusLine";
import { RiChargingPile2Line } from "@/components/foundations/icons/remix/RiChargingPile2Line";
import { RiFlashlightFill } from "@/components/foundations/icons/remix/RiFlashlightFill";
import { RiLeafLine } from "@/components/foundations/icons/remix/RiLeafLine";
import { RiMapPinLine } from "@/components/foundations/icons/remix/RiMapPinLine";
import { RiNavigationFill } from "@/components/foundations/icons/remix/RiNavigationFill";
import { RiShipLine } from "@/components/foundations/icons/remix/RiShipLine";
import { RiSteering2Line } from "@/components/foundations/icons/remix/RiSteering2Line";
import { RiSubwayLine } from "@/components/foundations/icons/remix/RiSubwayLine";
import { RiTaxiLine } from "@/components/foundations/icons/remix/RiTaxiLine";
import { RiTrainLine } from "@/components/foundations/icons/remix/RiTrainLine";
import { RiWindyLine } from "@/components/foundations/icons/remix/RiWindyLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Switch } from "@/components/base/switch/switch";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  HoldButton,
  Media,
  Mover,
  Seg,
  Shot,
  Stat,
  price,
  tint,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/travel/tr-kit";

/* 25 · Glacier Express · 21:9. Arcs: a train dot rides the Alpine route over
   the photo while the panorama drifts — two speeds, one direction. */
const ALPS = "M 20 70 C 80 20, 140 90, 200 50 S 320 10, 380 46";
export function GlacierExpress() {
  return (
    <FxCard label="Glacier Express, Zermatt to St. Moritz" className="relative aspect-[4/5] sm:aspect-[21/9]">
      {(play) => (
        <>
          <Shot slug="swiss-train" className="tr-drift" />
          <div className="fx-scrim-b absolute inset-0" />
          <div className="relative flex h-full flex-col justify-end gap-5 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div className="max-w-md">
              <Chip color="rose" variant="caption">Panorama class · 8 h</Chip>
              <h3 className="mt-2 text-display-4-semibold text-text-white">The slowest express in the world.</h3>
              <p className="mt-1 text-body-regular text-text-white/80">291 bridges, 91 tunnels, one long lunch. Zermatt to St. Moritz.</p>
            </div>
            <div className="fx-glass w-full rounded-2xl p-4 sm:w-80">
              <svg viewBox="0 0 400 90" className="h-16 w-full" aria-hidden>
                <path d={ALPS} fill="none" strokeWidth="2" strokeDasharray="2 5" className="stroke-text-white/60" />
                <path d={ALPS} fill="none" strokeWidth="3" strokeLinecap="round" pathLength={1} className="fx-draw stroke-chart-3" style={vars({ "--len": 1, "--to": 0 })} />
                <circle cx="20" cy="70" r="5" className="fill-text-white" />
                <circle cx="380" cy="46" r="5" className="fill-text-white" />
                <Mover path={ALPS} play={play} dur={5} loop delay={1400}>
                  <rect x="-9" y="-4" width="18" height="8" rx="3" className="fill-chart-3" />
                  <rect x="-6" y="-2" width="4" height="3" rx="0.5" className="fill-text-white" />
                  <rect x="1" y="-2" width="4" height="3" rx="0.5" className="fill-text-white" />
                </Mover>
              </svg>
              <div className="mt-2 flex items-end justify-between">
                <div>
                  <p className="text-caption-1-medium text-text-white/70">Zermatt 08:52 → St. Moritz 16:45</p>
                  <p className="text-headline-semibold text-text-white tabular-nums">CHF 198</p>
                </div>
                <Button variant="secondary" size="small">Reserve</Button>
              </div>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 26 · Bullet train · 16:9. Exaggeration: speed lines streak past faster
   than any real train, and the speed counter rolls up on reveal. */
export function BulletTrain() {
  return (
    <FxCard label="Shinkansen Nozomi, Tokyo to Kyoto" className="relative aspect-video">
      {(play) => (
        <>
          <Shot slug="shinkansen" />
          <div className="tr-speed pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            {[18, 34, 52, 66, 80].map((y, i) => <i key={y} style={vars({ "--y": `${y}%`, "--i": i, "--w": `${20 + (i % 3) * 12}%`, "--d": `${700 + (i % 2) * 300}ms` })} />)}
          </div>
          <div className="fx-scrim-s absolute inset-0" />
          <div className="relative flex h-full flex-col justify-between p-5">
            <Chip color="cyan" variant="caption" className="self-start">Nozomi 225 · Car 7</Chip>
            <div>
              <p className="text-display-3-semibold text-text-white tabular-nums"><CountUp to={285} play={play} duration={1600} /><span className="ms-1 text-title-3-medium text-text-white/70">km/h</span></p>
              <p className="text-body-semibold text-text-white">Tokyo → Kyoto in 2 h 15 m</p>
              <p className="text-caption-1-medium text-text-white/70">Seat E for Fuji · ¥14,170</p>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 27 · Sleeper berth · 4:5. Slow in / out: the dim switch cross-fades the
   cabin into night mode over 700ms, eased both ends like a real dimmer. */
export function SleeperBerth() {
  const [night, setNight] = useState(false);
  return (
    <FxCard label="Nightjet sleeper cabin, Vienna to Paris" className="relative aspect-[4/5]">
      <Shot slug="sleeper-train" />
      <div className={cx("absolute inset-0 bg-chart-6-active mix-blend-multiply transition-opacity duration-700 [transition-timing-function:var(--fx-in-out)]", night ? "opacity-70" : "opacity-0")} aria-hidden />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-background-primary-default p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow>Nightjet NJ 468 · Cabin 34</Eyebrow>
            <p className="mt-1 text-headline-semibold text-text-primary">Vienna → Paris</p>
            <p className="text-caption-1-medium text-text-tertiary">Dep 19:40 · Arr 09:52 · breakfast in bed</p>
          </div>
          <RiTrainLine className="size-6 shrink-0 text-foreground-icon-secondary" aria-hidden />
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-background-secondary-default p-3">
          <span className="text-body-2-medium text-text-secondary">{night ? "Night mode · do not disturb" : "Cabin lights"}</span>
          <Switch isSelected={night} onChange={setNight} aria-label="Night mode" />
        </div>
      </div>
    </FxCard>
  );
}

/* 28 · Ferry · 3:2. Follow-through: the boat bobs on a swell and its bow
   lags a beat behind; two wave layers run at different speeds. */
const WAVE = "M0 10 Q 12.5 0 25 10 T 50 10 T 75 10 T 100 10 T 125 10 T 150 10 T 175 10 T 200 10 V 20 H 0 Z";
export function FerryCrossing() {
  return (
    <FxCard label="Ferry Piraeus to Milos" className="flex flex-col">
      <Media slug="ferry" ratio="3 / 2">
        <span className="absolute end-3 top-3"><Chip color="cyan" variant="caption"><RiWindyLine className="me-1 size-3.5" aria-hidden />Beaufort 3 · calm</Chip></span>
      </Media>
      <div className="p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <Eyebrow>Seajets · Champion Jet 2</Eyebrow>
            <p className="mt-1 text-title-3-semibold text-text-primary">Piraeus → Milos</p>
          </div>
          <p className="text-headline-semibold text-text-primary tabular-nums">{price(68)}</p>
        </div>
        <div className="relative mt-4 h-14 overflow-hidden rounded-xl bg-status-cyan-background" aria-hidden>
          <div className="absolute inset-x-0 bottom-0 h-5 w-[200%] tr-wave text-chart-2/40" style={vars({ "--d": "9s" })}>
            <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="size-full fill-current"><path d={WAVE} /></svg>
          </div>
          <div className="tr-bob absolute bottom-2.5 start-[38%]">
            <RiShipLine className="size-8 text-text-primary" />
          </div>
          <div className="absolute inset-x-0 -bottom-1 h-4 w-[200%] tr-wave text-chart-2" style={vars({ "--d": "5s" })}>
            <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="size-full fill-current"><path d={WAVE} /></svg>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Stat label="Departs" value="07:15" />
          <Stat label="Duration" value="3h 10m" />
          <Stat label="Deck" value="Upper" />
        </div>
      </div>
    </FxCard>
  );
}

/* 29 · Road trip rental · 4:3. Anticipation: the CTA arrow pulls back before
   it goes; picking a car cross-fades the spec row a beat later. */
const CARS = {
  spider: { name: "Fiat 124 Spider", spec: "2 seats · manual · soft top", day: 89 },
  cinq: { name: "Fiat 500e", spec: "4 seats · electric · 190 km", day: 54 },
} as const;
export function CoastRental() {
  const [car, setCar] = useState<keyof typeof CARS>("spider");
  return (
    <FxCard label="Amalfi coast car rental" className="relative aspect-[4/5] sm:aspect-[4/3]">
      <Shot slug="amalfi-car" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 top-0 p-4">
        <Seg label="Car" value={car} onChange={setCar} options={[["spider", "Convertible"], ["cinq", "Electric"]]} />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <Eyebrow className="text-text-white/70">Sorrento → Positano → Amalfi</Eyebrow>
        <div key={car} className="fx-pop">
          <p className="mt-1 text-title-2-semibold text-text-white">{CARS[car].name}</p>
          <p className="text-body-2-medium text-text-white/75">{CARS[car].spec}</p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-headline-semibold text-text-white tabular-nums">{price(CARS[car].day)}<span className="text-caption-1-medium text-text-white/70"> /day</span></p>
          <Button variant="primary" trailingIcon={RiArrowRightLine} className="fx-cta">Pick up 10:00</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 30 · EV charging · 3:2 split. Timing: the stripes run at clock pace while
   the battery fill eases up; range rolls up with it. */
export function EvCharging() {
  const reduced = usePrefersReducedMotion();
  const [pct, setPct] = useState(34);
  useEffect(() => {
    if (reduced) return setPct(68);
    const id = setInterval(() => setPct((p) => (p >= 92 ? 34 : p + 2)), 600);
    return () => clearInterval(id);
  }, [reduced]);
  return (
    <FxCard label="EV charging session" className="grid sm:grid-cols-[1fr_1.1fr]">
      <div className="relative min-h-52">
        <Shot slug="ev-charge" />
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between">
          <div>
            <Eyebrow>Ionity · Lago di Braies</Eyebrow>
            <p className="mt-1 text-headline-semibold text-text-primary">Charging · 150 kW</p>
          </div>
          <RiChargingPile2Line className="size-6 text-chart-2" aria-hidden />
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <p className="text-display-4-semibold text-text-primary tabular-nums" aria-live="off">{pct}%</p>
            <p className="text-body-2-medium text-text-tertiary tabular-nums">{Math.round(pct * 4.6)} km range</p>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <div className="relative h-8 flex-1 overflow-hidden rounded-lg bg-background-tertiary-default" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Battery">
              <div className="tr-charge absolute inset-y-0 start-0 rounded-lg bg-chart-2 transition-[width] duration-500 [transition-timing-function:var(--fx-out)]" style={{ width: `${pct}%` }} />
              <RiFlashlightFill className="absolute end-2 top-1/2 size-4 -translate-y-1/2 text-foreground-icon-tertiary" aria-hidden />
            </div>
            <span className="h-3 w-1 rounded-e-sm bg-background-tertiary-default" aria-hidden />
          </div>
        </div>
        <div className="mt-auto grid grid-cols-3 gap-2">
          <Stat label="To 80%" value="14" unit="min" />
          <Stat label="Cost" value="€0.59" unit="/kWh" />
          <Stat label="Added" value="31" unit="kWh" />
        </div>
      </div>
    </FxCard>
  );
}

/* 31 · Bike share · 4:5. Secondary action: the wheels spin while the dock
   map is still; the number of bikes nearby is the only big type. */
export function BikeShare() {
  return (
    <FxCard label="Bike share dock nearby" className="relative aspect-[4/5]">
      <Shot slug="city-bike" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow className="text-text-white/70">Prinsengracht dock · 120 m</Eyebrow>
            <p className="mt-1 text-display-3-semibold text-text-white tabular-nums">7 <span className="text-title-3-medium text-text-white/70">bikes</span></p>
          </div>
          <svg viewBox="0 0 64 36" className="w-20 text-text-white" aria-hidden>
            <g className="tr-spin" style={vars({ "--d": "1.4s" })}><circle cx="12" cy="24" r="10" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 14 V34 M2 24 H22 M5 17 L19 31 M19 17 L5 31" stroke="currentColor" strokeWidth="0.8" /></g>
            <g className="tr-spin" style={vars({ "--d": "1.4s" })}><circle cx="52" cy="24" r="10" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M52 14 V34 M42 24 H62 M45 17 L59 31 M59 17 L45 31" stroke="currentColor" strokeWidth="0.8" /></g>
            <path d="M12 24 L24 10 H40 L52 24 M24 10 L32 24 H52 M38 4 H44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="secondary" leadingIcon={RiBikeLine} className="flex-1">Unlock · €1</Button>
          <Button variant="primary" className="flex-1">Day pass €12</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 32 · Scooter · 1:1. Squash & stretch: hover the card and the scooter
   hops — it squashes before take-off and on landing. */
export function ScooterRent() {
  return (
    <FxCard label="Vespa rental in Rome" className="relative aspect-square">
      <div className="tr-scoot absolute inset-0"><Shot slug="vespa" /></div>
      <div className="fx-scrim-t absolute inset-x-0 top-0 h-1/2" />
      <div className="relative flex items-start justify-between p-5">
        <div>
          <p className="text-title-2-semibold text-text-white">La Dolce Vespa</p>
          <p className="text-body-2-medium text-text-white/80">Primavera 125 · helmet ×2</p>
        </div>
        <span className="fx-glass rounded-full px-3 py-1.5 text-body-2-semibold text-text-white tabular-nums">€45/day</span>
      </div>
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-background-primary-default p-3 ps-4">
        <p className="text-body-2-medium text-text-secondary"><span className="text-text-primary">Trastevere</span> · open till 20:00</p>
        <Button variant="primary" size="small">Rent</Button>
      </div>
    </FxCard>
  );
}

/* 33 · Taxi · 9:16. Slow in / out: the driver dot glides along the route on
   an eased path and stops at the pickup; the ETA ticks down. */
const CAB = "M 20 220 L 20 160 Q 20 140 40 140 L 100 140 Q 120 140 120 120 L 120 40";
export function TaxiArriving() {
  const reduced = usePrefersReducedMotion();
  const [eta, setEta] = useState(4);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setEta((e) => (e <= 1 ? 4 : e - 1)), 2500);
    return () => clearInterval(id);
  }, [reduced]);
  return (
    <FxCard label="Taxi arriving" className="relative aspect-[9/16]">
      {(play) => (
        <>
          <Shot slug="nyc-taxi" />
          <div className="fx-scrim-b absolute inset-0" />
          <div className="absolute inset-x-3 top-3 fx-glass flex items-center gap-3 rounded-2xl p-3">
            <span className="grid size-9 place-items-center rounded-xl bg-chart-8 text-text-primary"><RiTaxiLine className="size-5" aria-hidden /></span>
            <div className="min-w-0 flex-1">
              <p className="text-caption-1-medium text-text-white/70">Arriving in</p>
              <p key={eta} className="tr-boing text-headline-semibold text-text-white tabular-nums" aria-live="polite">{eta} min</p>
            </div>
            <span className="rounded-md bg-background-primary-default px-1.5 py-1 text-caption-1-bold tracking-wider text-text-primary" dir="ltr">7J42</span>
          </div>
          <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-background-primary-default p-4">
            <div className="flex gap-3">
              <svg viewBox="0 0 140 240" className="h-28 w-16 shrink-0" aria-hidden>
                <path d={CAB} fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="stroke-background-tertiary-default" />
                <path d={CAB} fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="fx-draw stroke-chart-8" style={vars({ "--len": 1, "--to": 0 })} />
                <circle cx="120" cy="40" r="9" className="fill-text-primary" />
                <Mover path={CAB} play={play} dur={3} to={0.85} delay={600}>
                  <circle r="11" className="fill-chart-8 stroke-background-primary-default" strokeWidth="3" />
                </Mover>
              </svg>
              <div className="min-w-0">
                <p className="text-headline-semibold text-text-primary">Marcus · Toyota Camry</p>
                <p className="text-caption-1-medium text-text-tertiary">4.97 · 3,210 rides</p>
                <p className="mt-2 flex items-center gap-1 text-body-2-medium text-text-secondary"><RiMapPinLine className="size-4" aria-hidden />W 44th St & 8th Ave</p>
                <p className="mt-1 text-body-2-semibold text-text-primary tabular-nums">{price(24)} fixed</p>
              </div>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 34 · Metro line. Slow in / out: the train glides between stations and
   waits at each — dwell is part of the timing. */
const STATIONS = ["Rossio", "Baixa", "Cais", "Belém", "Algés"];
export function MetroLine() {
  return (
    <FxCard label="Metro line status" className="flex flex-col">
      <Media slug="metro" ratio="16 / 7">
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
          <p className="flex items-center gap-2 text-title-3-semibold text-text-white"><RiSubwayLine className="size-5" aria-hidden />Green line</p>
          <Chip color="lime" variant="caption">Every 4 min</Chip>
        </div>
      </Media>
      <div className="p-5">
        <div className="relative mx-2 mt-2 h-6">
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-chart-2/30" />
          {STATIONS.map((s, i) => (
            <span key={s} className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-chart-2 bg-background-primary-default rtl:translate-x-1/2" style={{ insetInlineStart: `${(i / (STATIONS.length - 1)) * 100}%` }} />
          ))}
          <span className="tr-train absolute top-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-chart-2 text-text-white shadow-md rtl:translate-x-1/2" aria-hidden>
            <RiSubwayLine className="size-3.5" />
          </span>
        </div>
        <div className="mt-2 flex justify-between text-caption-1-medium text-text-tertiary">
          {STATIONS.map((s) => <span key={s}>{s}</span>)}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-background-secondary-default p-3">
          <span className="text-body-2-medium text-text-secondary">Next to Algés</span>
          <span className="text-body-semibold text-text-primary tabular-nums">2 min · 6 min</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 35 · Mode compare. Overlapping action: rows enter staggered; the greenest
   option is called out with its own colour, never by colour alone. */
const MODES = [
  { k: "Train", icon: RiTrainLine, t: "2h 58m", p: 39, co2: 4, tone: 2 },
  { k: "Bus", icon: RiBusLine, t: "4h 10m", p: 19, co2: 11, tone: 5 },
  { k: "Car", icon: RiSteering2Line, t: "3h 05m", p: 64, co2: 58, tone: 8 },
  { k: "Flight", icon: RiNavigationFill, t: "1h 05m + 2h", p: 92, co2: 96, tone: 3 },
];
export function ModeCompare() {
  return (
    <FxCard label="Compare ways to travel from Lisbon to Porto" className="flex flex-col p-5">
      <div className="flex items-start justify-between">
        <div>
          <Eyebrow>Lisbon → Porto · 313 km</Eyebrow>
          <p className="mt-1 text-headline-semibold text-text-primary">Four ways to get there</p>
        </div>
        <Chip color="lime" variant="caption"><RiLeafLine className="me-1 size-3.5" aria-hidden />CO₂ shown</Chip>
      </div>
      <ul className="fx-stagger mt-4 grid gap-2" role="list">
        {MODES.map((m, i) => (
          <li key={m.k} style={vars({ "--i": i })} className={cx("grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-xl p-2.5", i === 0 ? "bg-status-lime-background" : "bg-background-secondary-default")}>
            <span className="grid size-9 place-items-center rounded-lg" style={tint(m.tone, 30)}><m.icon className="size-5 text-foreground-icon-primary" aria-hidden /></span>
            <div className="min-w-0">
              <p className="text-body-semibold text-text-primary">{m.k}{i === 0 ? <span className="ms-2 text-caption-1-semibold text-status-lime-text">Greenest</span> : null}</p>
              <div className="mt-1 flex items-center gap-2">
                <span className={cx("h-1 flex-1 overflow-hidden rounded-full", i === 0 ? "bg-background-primary-default" : "bg-background-tertiary-default")}><span className={cx("fx-bar block h-full rounded-full", i === 0 ? "bg-status-lime-text" : "bg-text-tertiary")} style={{ width: `${m.co2}%`, ...vars({ "--i": i }) }} /></span>
                <span className="w-14 text-caption-1-medium text-text-tertiary tabular-nums">{m.co2} kg</span>
              </div>
            </div>
            <div className="text-end">
              <p className="text-body-semibold text-text-primary tabular-nums">{price(m.p)}</p>
              <p className="text-caption-1-medium text-text-tertiary">{m.t}</p>
            </div>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 36 · Cruise · 16:9. Anticipation: boarding is a hold; the cabin deck list
   is static on purpose so the hold is the one thing that moves. */
export function CruiseBoarding() {
  const [boarded, setBoarded] = useState(false);
  return (
    <FxCard label="Caribbean cruise boarding" className="grid md:grid-cols-[1.4fr_1fr]">
      <div className="relative min-h-60">
        <Shot slug="cruise" />
        <span className="absolute start-3 top-3"><Chip color="cyan" variant="caption">Day 3 · Grand Cayman</Chip></span>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div>
          <Eyebrow>All-aboard 17:30</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Tender back to the ship</p>
        </div>
        <dl className="grid grid-cols-2 gap-3">
          <Stat label="Cabin" value="9214" />
          <Stat label="Deck" value="9 · Aft" />
          <Stat label="Tender" value="Every 20m" />
          <Stat label="Guests" value="2" />
        </dl>
        <HoldButton onDone={() => setBoarded(true)} done="Welcome aboard" className="mt-auto w-full" fillClassName="bg-chart-2">
          {boarded ? "Boarded · 16:52" : "Hold to scan SeaPass"}
        </HoldButton>
      </div>
    </FxCard>
  );
}

