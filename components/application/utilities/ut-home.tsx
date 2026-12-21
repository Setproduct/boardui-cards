"use client";

import { useEffect, useState } from "react";
import { RiCloudLine } from "@/components/foundations/icons/remix/RiCloudLine";
import { RiDropLine } from "@/components/foundations/icons/remix/RiDropLine";
import { RiFileImageLine } from "@/components/foundations/icons/remix/RiFileImageLine";
import { RiFileTextLine } from "@/components/foundations/icons/remix/RiFileTextLine";
import { RiHome5Line } from "@/components/foundations/icons/remix/RiHome5Line";
import { RiMoonClearLine } from "@/components/foundations/icons/remix/RiMoonClearLine";
import { RiMovie2Line } from "@/components/foundations/icons/remix/RiMovie2Line";
import { RiPauseLine } from "@/components/foundations/icons/remix/RiPauseLine";
import { RiPlayLine } from "@/components/foundations/icons/remix/RiPlayLine";
import { RiSunLine } from "@/components/foundations/icons/remix/RiSunLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  Media,
  Odometer,
  Seg,
  Shot,
  Stat,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/utilities/ut-kit";

/* 17 · Home energy · 21:9. Timing: dashes march along each wire at the speed
   of the power it carries — fast from the roof, slow into the car. */
const NODES = [
  { k: "Solar", v: "5.8 kW", x: 12, y: 22, tone: 8 },
  { k: "Home", v: "1.9 kW", x: 50, y: 50, tone: 1 },
  { k: "Battery", v: "78%", x: 12, y: 80, tone: 2 },
  { k: "Car", v: "3.1 kW", x: 88, y: 80, tone: 4 },
];
export function EnergyFlow() {
  return (
    <FxCard label="Home energy flow" className="relative aspect-[4/5] sm:aspect-[21/9]">
      {(play) => (
        <>
          <Shot slug="solar-home" />
          <div className="fx-scrim-s absolute inset-0" />
          <div className="relative grid h-full gap-4 p-5 sm:grid-cols-[1fr_1.1fr] sm:p-8">
            <div className="flex flex-col justify-end">
              <Eyebrow className="text-text-white/70">Right now · sunny, 21°</Eyebrow>
              <h3 className="mt-2 text-title-1-semibold text-balance text-text-white sm:text-display-4-semibold">Your roof is paying for dinner</h3>
              <div className="mt-5 flex gap-6">
                <Stat onPhoto label="Made today" value={<CountUp to={31} play={play} />} unit="kWh" />
                <Stat onPhoto label="Sent to grid" value={<CountUp to={12} play={play} />} unit="kWh" />
                <Stat onPhoto label="Saved" value={<>€<CountUp to={7} play={play} /></>} />
              </div>
            </div>
            <div className="fx-glass relative hidden rounded-3xl sm:block" aria-hidden>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
                {[
                  ["M12 22 Q 30 22 50 50", "0.5s"],
                  ["M50 50 Q 30 78 12 80", "1.1s"],
                  ["M50 50 Q 70 78 88 80", "0.8s"],
                ].map(([d, dur]) => (
                  <g key={d}>
                    <path d={d} fill="none" stroke="rgb(255 255 255 / 0.2)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                    <path d={d} fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="ut-flow" style={vars({ "--d": dur })} />
                  </g>
                ))}
              </svg>
              {NODES.map((n) => (
                <span key={n.k} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rtl:translate-x-1/2" style={{ insetInlineStart: `${n.x}%`, top: `${n.y}%` }}>
                  {/* Wash, not fill: `chart-*` is fixed across themes while
                      `text-text-primary` flips, so an opaque chip turned into
                      white ink on yellow in dark mode. */}
                  <span className="grid size-10 place-items-center rounded-full text-caption-1-bold text-text-primary shadow-lg" style={{ background: `color-mix(in srgb, var(--color-chart-${n.tone}) 26%, transparent)` }}>{n.k[0]}</span>
                  <span className="rounded-md bg-[rgb(0_0_0/0.5)] px-1.5 text-caption-2-semibold whitespace-nowrap text-text-white">{n.k} · {n.v}</span>
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 18 · Spirit level · 1:1. Follow-through: tilt the phone and the bubble
   overshoots the new position, then wobbles back to it. */
export function SpiritLevel() {
  const [tilt, setTilt] = useState(3.5);
  const level = Math.abs(tilt) < 0.3;
  return (
    <FxCard label="Spirit level" className="relative aspect-square">
      <Shot slug="shelf-level" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.7),transparent_60%)]" />
      <div className="relative flex h-full flex-col justify-end gap-3 p-5">
        <div className="flex items-end justify-between">
          <p className="text-display-4-semibold text-text-white tabular-nums" dir="ltr">{tilt > 0 ? "+" : ""}{tilt.toFixed(1)}°</p>
          <Chip color={level ? "lime" : "yellow"} variant="caption">{level ? "Level" : tilt > 0 ? "Lower the right" : "Lower the left"}</Chip>
        </div>
        <div className="relative h-9 overflow-hidden rounded-full border-2 border-text-white/80 bg-[color-mix(in_srgb,var(--color-chart-2)_55%,transparent)]" aria-hidden>
          <span className="absolute inset-y-1 start-1/2 w-12 -translate-x-1/2 rounded-md border-x-2 border-text-white/70 rtl:translate-x-1/2" />
          <span
            className="ut-bubble absolute top-1/2 start-1/2 h-5 w-10 rounded-full bg-text-white/90 shadow-[inset_0_-3px_6px_rgb(0_0_0/0.15)]"
            style={{ transform: `translate(calc(-50% + ${tilt * -14}px), -50%)` }}
          />
        </div>
        <div className="fx-glass rounded-2xl p-3">
          <Slider aria-label="Tilt" thumbLabel="Tilt" value={tilt} onChange={(v) => setTilt(v as number)} minValue={-6} maxValue={6} step={0.5} showTooltip={false} />
        </div>
      </div>
    </FxCard>
  );
}

/* 19 · Water · 4:5. Squash & stretch: a drop stretches as it falls and
   squashes flat into a splash — the leak warning, told without words. */
export function WaterMonitor() {
  return (
    <FxCard label="Water usage and leak alert" className="relative aspect-[4/5]">
      {(play) => (
        <>
          <Shot slug="faucet" />
          <div className="fx-scrim-b absolute inset-0" />
          {/* Anchored beside the stream, not to the frame centre: the spout sits
              at ~35% of the frame in `faucet.webp`, so a drop anywhere left of
              31% reads as a second tap leaking from the tile. The shadow is what
              makes it legible against the pale marble splash. */}
          <div
            className="absolute start-[31%] top-[28%] text-chart-4 drop-shadow-[0_1px_2px_rgb(0_0_0/0.55)]"
            style={vars({ "--fall": "96px" })}
            aria-hidden
          >
            <RiDropLine className="ut-drop size-6 fill-current" />
            <span className="ut-splash absolute start-1/2 top-[104px] block h-1.5 w-10 -translate-x-1/2 rounded-full border-2 border-current" />
          </div>
          <div className="relative flex h-full flex-col justify-between p-5">
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-status-rose-background px-3 py-1.5 text-caption-1-semibold text-status-rose-text">
              <span className="size-1.5 animate-pulse rounded-full bg-current" aria-hidden /> Slow drip · kitchen tap
            </span>
            <div>
              <p className="text-caption-1-medium text-text-white/70">Today</p>
              <p className="text-display-4-semibold text-text-white"><CountUp to={186} play={play} /><span className="ms-1 text-title-3-medium text-text-white/70">L</span></p>
              <p className="text-body-2-medium text-text-white/80">The drip alone wastes about 14 L a day.</p>
              <div className="mt-4 flex gap-2">
                <Button size="small" className="flex-1">Shut off valve</Button>
                <Button size="small" variant="secondary" className="flex-1">It&apos;s fine</Button>
              </div>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 20 · Compass · 21:9 strip. Follow-through: the heading tape swings past
   the new bearing and settles, like a needle in liquid. */
const MARKS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
export function CompassStrip() {
  const [heading, setHeading] = useState(312);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setHeading((h) => (h + (Math.random() > 0.5 ? 3 : -2) + 360) % 360), 2400);
    return () => clearInterval(id);
  }, [reduced]);
  const label = MARKS[Math.round(heading / 45) % 8];
  return (
    <FxCard label="Compass heading" className="relative aspect-[16/9] sm:aspect-[21/9]">
      <Shot slug="peaks-compass" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.55),transparent_45%,rgb(0_0_0/0.65))]" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Eyebrow className="text-text-white/70">Compass · true north</Eyebrow>
            <p className="mt-1 text-display-3-semibold text-text-white" aria-live="off" dir="ltr">
              <Odometer value={String(heading).padStart(3, "0")} />° <span className="text-title-2-medium text-text-white/75">{label}</span>
            </p>
          </div>
          <div className="hidden gap-6 sm:flex">
            <Stat onPhoto label="Altitude" value="2,184" unit="m" />
            <Stat onPhoto label="Pressure" value="781" unit="hPa" />
          </div>
        </div>
        <div className="relative h-12 overflow-hidden" dir="ltr" aria-hidden>
          <span className="absolute start-1/2 top-0 z-10 h-full w-0.5 -translate-x-1/2 bg-chart-3" />
          <div className="ut-compass absolute inset-y-0 start-1/2 flex" style={{ transform: `translateX(${-(heading + 360) * 4}px)` }}>
            {Array.from({ length: 1080 / 15 + 1 }, (_, i) => {
              const deg = i * 15;
              const major = deg % 45 === 0;
              return (
                <span key={i} className="relative w-[60px] shrink-0 -translate-x-[30px]">
                  <span className={cx("absolute start-1/2 top-0 w-px bg-text-white", major ? "h-4" : "h-2 opacity-60")} />
                  {major ? <span className="absolute top-5 start-1/2 -translate-x-1/2 text-caption-1-semibold text-text-white">{MARKS[(deg / 45) % 8]}</span> : null}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 21 · Unit converter. Follow-through: switching the unit rolls every digit
   column on a spring, a beat apart — the number feels mechanical. */
const UNITS = {
  length: { label: "Length", from: "km", to: "mi", f: 0.621371, step: 1, max: 100 },
  weight: { label: "Weight", from: "kg", to: "lb", f: 2.20462, step: 1, max: 100 },
  temp: { label: "Temp", from: "°C", to: "°F", f: 0, step: 1, max: 100 },
} as const;
type Unit = keyof typeof UNITS;
export function UnitConverter() {
  const [unit, setUnit] = useState<Unit>("length");
  const [v, setV] = useState(42);
  const u = UNITS[unit];
  const out = unit === "temp" ? v * 1.8 + 32 : v * u.f;
  return (
    <FxCard label="Unit converter" className="flex flex-col gap-4 p-5">
      <Seg label="Quantity" value={unit} onChange={setUnit} options={Object.entries(UNITS).map(([k, x]) => [k as Unit, x.label] as const)} />
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-background-secondary-default p-4">
          <p className="text-caption-1-medium text-text-tertiary">{u.from}</p>
          <p className="text-title-1-semibold text-text-primary tabular-nums" dir="ltr">{v}</p>
        </div>
        <div className="rounded-2xl border border-border-button-default p-4">
          <p className="text-caption-1-medium text-text-tertiary">{u.to}</p>
          <p className="text-title-1-semibold text-text-primary" dir="ltr"><Odometer value={out.toFixed(1)} /></p>
        </div>
      </div>
      <Slider aria-label={`Value in ${u.from}`} thumbLabel="Value" value={v} onChange={(x) => setV(x as number)} minValue={0} maxValue={u.max} step={u.step} showTooltip={false} />
      <p className="text-caption-1-medium text-text-tertiary">A marathon is 42.2 km — about 26.2 miles.</p>
    </FxCard>
  );
}

/* 22 · World clock. Follow-through: each second hand overshoots its tick
   and settles back, like a real quartz movement. */
const CITIES = [
  { k: "Moscow", tz: "Europe/Moscow" },
  { k: "New York", tz: "America/New_York" },
  { k: "Tokyo", tz: "Asia/Tokyo" },
];
function partsIn(tz: string, now: Date) {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(now);
  const get = (t: string) => Number(p.find((x) => x.type === t)?.value ?? 0);
  return { h: get("hour") % 24, m: get("minute"), s: get("second") };
}
export function WorldClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <FxCard label="World clock" className="flex flex-col p-5">
      <Eyebrow>World clock</Eyebrow>
      <ul className="mt-4 grid grid-cols-3 gap-3" role="list">
        {CITIES.map((c) => {
          const t = now ? partsIn(c.tz, now) : { h: 10, m: 10, s: 0 };
          const night = t.h < 7 || t.h >= 20;
          return (
            <li key={c.k} className="flex flex-col items-center gap-2 text-center">
              <svg viewBox="0 0 100 100" className={cx("w-full max-w-24 rounded-full", night ? "bg-text-primary" : "bg-background-secondary-default")} aria-hidden>
                {Array.from({ length: 12 }, (_, i) => (
                  <line key={i} x1="50" y1="8" x2="50" y2={i % 3 ? 12 : 15} strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${i * 30} 50 50)`} className={night ? "stroke-background-primary-default/60" : "stroke-text-tertiary"} />
                ))}
                <line x1="50" y1="50" x2="50" y2="28" strokeWidth="5" strokeLinecap="round" transform={`rotate(${(t.h % 12) * 30 + t.m / 2} 50 50)`} className={night ? "stroke-background-primary-default" : "stroke-text-primary"} />
                <line x1="50" y1="50" x2="50" y2="18" strokeWidth="3.5" strokeLinecap="round" transform={`rotate(${t.m * 6} 50 50)`} className={night ? "stroke-background-primary-default" : "stroke-text-primary"} />
                <g className="ut-hand" data-wrap={t.s === 0 ? "" : undefined} style={{ transform: `rotate(${t.s * 6}deg)` }}>
                  <line x1="50" y1="60" x2="50" y2="14" strokeWidth="1.5" strokeLinecap="round" className="stroke-chart-3" />
                </g>
                <circle cx="50" cy="50" r="3" className="fill-chart-3" />
              </svg>
              <div>
                <p className="flex items-center justify-center gap-1 text-body-2-semibold text-text-primary">
                  {night ? <RiMoonClearLine className="size-3.5 text-foreground-icon-tertiary" aria-hidden /> : <RiSunLine className="size-3.5 text-foreground-icon-tertiary" aria-hidden />}
                  {c.k}
                </p>
                <p className="text-caption-1-medium text-text-tertiary tabular-nums" dir="ltr">{String(t.h).padStart(2, "0")}:{String(t.m).padStart(2, "0")}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 23 · Cloud backup · 16:9. Arcs: files rise on a curve — horizontal motion
   is linear, vertical eases out — so each one lobs into the cloud. */
const FILES = [RiFileImageLine, RiFileTextLine, RiMovie2Line];
const DAILY = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
export function CloudBackup() {
  const [paused, setPaused] = useState(false);
  return (
    <FxCard label="Cloud backup progress" className="flex flex-col">
      <Media slug="server-glow" ratio="16 / 9">
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.75),transparent_70%)]" />
        <div data-paused={paused} className="absolute inset-x-0 bottom-10 h-28" style={{ containerType: "inline-size" }} aria-hidden>
          <span className="absolute end-[14%] top-0 grid size-12 place-items-center rounded-2xl bg-text-white text-text-primary shadow-lg"><RiCloudLine className="size-6" /></span>
          {FILES.map((Icon, i) => (
            <span key={i} className="ut-fly-x absolute bottom-0 start-[14%]" style={vars({ "--i": i, "--dx": "72cqw" })}>
              <span className="ut-fly-y grid size-8 place-items-center rounded-lg bg-text-white/90 text-text-primary" style={vars({ "--i": i, "--dy": "-96px" })}>
                <Icon className="size-4" />
              </span>
            </span>
          ))}
        </div>
        <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
          <p className="text-headline-semibold text-text-white">{paused ? "Backup paused" : "Backing up 1,204 items"}</p>
          <span className="text-caption-1-medium text-text-white/75 tabular-nums">68%</span>
        </div>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <div className="h-1.5 overflow-hidden rounded-full bg-background-tertiary-default">
          <div className="fx-bar h-full w-[68%] rounded-full bg-accent-500" />
        </div>
        <div>
          <p className="mb-2 text-caption-1-medium text-text-tertiary">Last 30 days · one miss on the 12th</p>
          <div className="ut-bars flex h-8 items-end gap-0.5" aria-hidden>
            {DAILY.map((ok, i) => (
              <span key={i} className={cx("flex-1 rounded-sm", ok ? "h-full bg-chart-7" : "h-1/2 bg-status-rose-text")} style={vars({ "--i": i })} />
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="small" leadingIcon={paused ? RiPlayLine : RiPauseLine} onClick={() => setPaused((p) => !p)}>{paused ? "Resume" : "Pause"}</Button>
          <span className="ms-auto self-center text-caption-1-medium text-text-tertiary">412 GB of 1 TB</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 24 · Smart home scenes · 4:3. Slow in / out: a scene changes the whole
   room over 1.4 s — nobody wants lights that snap. */
const SCENES = [
  { k: "evening", label: "Evening", f: "none", temp: 21, lights: 6 },
  { k: "movie", label: "Movie", f: "brightness(0.45) saturate(1.2) hue-rotate(-10deg)", temp: 21, lights: 2 },
  { k: "morning", label: "Morning", f: "brightness(1.35) saturate(0.85) sepia(0.15)", temp: 22, lights: 9 },
  { k: "away", label: "Away", f: "brightness(0.2) grayscale(0.6)", temp: 17, lights: 0 },
] as const;
type Scene = (typeof SCENES)[number]["k"];
export function HomeScenes() {
  const [scene, setScene] = useState<Scene>("evening");
  const s = SCENES.find((x) => x.k === scene)!;
  return (
    <FxCard label="Smart home scenes" className="relative aspect-[3/4] sm:aspect-[4/3]">
      <div className="ut-room absolute inset-0" style={{ filter: s.f }}>
        <Shot slug="home-night" />
      </div>
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-3">
          <span className="fx-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-caption-1-semibold text-text-white"><RiHome5Line className="size-4" aria-hidden /> Living room</span>
          <div className="flex gap-5">
            <Stat onPhoto label="Inside" value={<Odometer value={String(s.temp)} />} unit="°C" />
            <Stat onPhoto label="Lights on" value={<Odometer value={String(s.lights)} />} />
          </div>
        </div>
        <div role="radiogroup" aria-label="Scene" className="fx-glass grid grid-cols-4 gap-1 rounded-2xl p-1">
          {SCENES.map((x, index) => (
            <button
              key={x.k}
              type="button"
              role="radio"
              aria-checked={scene === x.k}
              /* A radiogroup is one tab stop, not four: Tab lands on the checked
                 option and arrows move between them, which is what the pattern
                 promises. Four independent tab stops made the card cost four
                 presses and broke the arrow keys. */
              tabIndex={scene === x.k ? 0 : -1}
              onKeyDown={(event) => {
                const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
                if (!step) return;
                event.preventDefault();
                const next = SCENES[(index + step + SCENES.length) % SCENES.length];
                setScene(next.k);
                event.currentTarget.parentElement
                  ?.querySelectorAll<HTMLButtonElement>('[role="radio"]')
                  .item((index + step + SCENES.length) % SCENES.length)
                  ?.focus();
              }}
              onClick={() => setScene(x.k)}
              className={cx("cursor-pointer rounded-xl px-2 py-2.5 text-caption-1-semibold transition-colors duration-200", FOCUS, scene === x.k ? "bg-text-white text-text-primary" : "text-text-white hover:bg-text-white/15")}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>
    </FxCard>
  );
}
