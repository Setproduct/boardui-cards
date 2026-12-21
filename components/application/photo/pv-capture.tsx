"use client";

import { useState, type CSSProperties } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCameraFill } from "@/components/foundations/icons/remix/RiCameraFill";
import { RiCameraLensLine } from "@/components/foundations/icons/remix/RiCameraLensLine";
import { RiFlashlightLine } from "@/components/foundations/icons/remix/RiFlashlightLine";
import { RiMapPinLine } from "@/components/foundations/icons/remix/RiMapPinLine";
import { RiSunLine } from "@/components/foundations/icons/remix/RiSunLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Switch } from "@/components/base/switch/switch";
import { cx } from "@/utils/cx";
import {
  Eyebrow,
  FOCUS,
  FocusBox,
  FxCard,
  Media,
  Readout,
  ROLL,
  Ring,
  Seg,
  Shot,
  clock,
  img,
  useTicker,
  vars,
} from "@/components/application/photo/pv-kit";
import { Img } from "@/components/foundations/image/img";

/* 01 · Workshop hero · 21:9. Slow in / slow out: the cliff creeps in on a
   26-second Ken Burns so the frame feels alive without ever moving "at" you. */
export function WorkshopHero() {
  return (
    <FxCard label="Golden hour workshop" className="relative aspect-[4/5] min-h-[40rem] sm:aspect-[21/9] sm:min-h-[21.5rem]">
      <Shot slug="hero-cliff" className="pv-burns" />
      <div className="fx-scrim-s absolute inset-0 rtl:-scale-x-100" />
      <div className="relative flex h-full max-w-xl flex-col justify-between gap-6 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <Readout><span className="size-1.5 rounded-full bg-chart-8" />Big Sur · Apr 18–20</Readout>
          <Readout>12 seats left</Readout>
        </div>
        <div>
          <Eyebrow className="text-text-white/70">Three-day field workshop</Eyebrow>
          <h3 className="mt-2 text-display-4-bold text-balance text-text-white sm:text-display-3-bold">Chase the last ten minutes of light</h3>
          <p className="mt-3 max-w-[46ch] text-body-regular text-text-white/80">
            Cliffs at dusk, tide pools at dawn and a night of stars. Small group, one mentor, every exposure reviewed by hand.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button trailingIcon={RiArrowRightLine} className="fx-cta">Reserve a seat · $890</Button>
            <span className="text-caption-1-medium text-text-white/70">with Mara Ilić · 6 frames in Nat Geo</span>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 02 · Viewfinder · 3:2. Anticipation → squash & stretch: tap to focus and the
   brackets hunt wide before they lock; press the shutter and it squashes, the
   iris closes, a flash fires and the counter drops by one. */
export function Viewfinder() {
  const [focus, setFocus] = useState({ x: 58, y: 38, n: 0 });
  const [shots, setShots] = useState(0);
  const [firing, setFiring] = useState(false);
  const fire = () => {
    setShots((n) => n + 1);
    setFiring(true);
    setTimeout(() => setFiring(false), 420);
  };
  return (
    <FxCard label="Camera viewfinder" className="relative aspect-[3/2] pv-dark">
      <Shot slug="studio-portrait" />
      <button
        type="button"
        aria-label="Set focus point"
        className={cx("absolute inset-0 cursor-crosshair", FOCUS)}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const x = e.clientX ? ((e.clientX - r.left) / r.width) * 100 : 50;
          const y = e.clientY ? ((e.clientY - r.top) / r.height) * 100 : 50;
          setFocus((f) => ({ x, y, n: f.n + 1 }));
        }}
      />
      <span className="pv-thirds pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <span className="pointer-events-none absolute size-16 -translate-x-1/2 -translate-y-1/2" style={{ left: `${focus.x}%`, top: `${focus.y}%` }} aria-hidden>
        <FocusBox key={focus.n} className="inset-0" />
      </span>
      <span key={`i${shots}`} className="pv-iris" data-fire={shots ? "" : undefined} aria-hidden />
      <span key={`f${shots}`} className="pv-flash" data-fire={shots ? "" : undefined} aria-hidden />
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
        <Readout><span className="pv-rec size-2 rounded-full bg-chart-3-active" />RAW+J</Readout>
        <Readout>
          <span>ISO 400</span>
          <span className="opacity-50">·</span>
          <span>1/250</span>
          <span className="opacity-50">·</span>
          <span>ƒ2.8</span>
        </Readout>
      </div>
      <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
        <Readout className="pointer-events-none">
          <span aria-live="polite">{(1284 - shots).toLocaleString("en-US")}</span> left
        </Readout>
        <button
          type="button"
          aria-label="Take photo"
          onClick={fire}
          data-fire={firing ? "" : undefined}
          className={cx("pv-shutter grid size-14 cursor-pointer place-items-center rounded-full border-4 border-text-white/80 bg-text-white/30 backdrop-blur", FOCUS)}
        >
          <span className="size-10 rounded-full bg-text-white" />
        </button>
        <Readout className="pointer-events-none">AF-C · Eye</Readout>
      </div>
    </FxCard>
  );
}

/* 03 · Lens · 1:1. Follow-through: pick a focal length and the field-of-view
   cone swings past its new angle on a spring before it settles. */
const FOCALS = [
  ["24", 84],
  ["35", 63],
  ["50", 47],
  ["85", 28],
] as const;
export function LensCard() {
  const [mm, setMm] = useState<(typeof FOCALS)[number][0]>("35");
  const angle = FOCALS.find(([f]) => f === mm)?.[1] ?? 63;
  return (
    <FxCard label="Lens: Prime 35 f/1.4" className="relative aspect-square">
      <Shot slug="lens-product" />
      <div className="lf-veil-t absolute inset-0" />
      <div className="relative flex items-start justify-between gap-3 p-5">
        <div>
          <Eyebrow>Prime series · ƒ1.4</Eyebrow>
          <p className="text-title-3-semibold text-text-primary">{mm} mm, wide open</p>
        </div>
        <p className="text-headline-semibold text-text-primary tabular-nums">$1,199</p>
      </div>
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid flex flex-col gap-3 rounded-2xl p-3">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 80 44" className="h-11 w-20 shrink-0 overflow-visible" aria-hidden>
              <circle cx="4" cy="22" r="3" className="fill-text-primary" />
              <g transform="translate(4 22)">
                <line x1="0" y1="0" x2="34" y2="0" className="pv-zoom stroke-chart-6-active" strokeWidth="2" strokeLinecap="round" style={{ transform: `rotate(${-angle / 2}deg)` }} />
                <line x1="0" y1="0" x2="34" y2="0" className="pv-zoom stroke-chart-6-active" strokeWidth="2" strokeLinecap="round" style={{ transform: `rotate(${angle / 2}deg)` }} />
              </g>
            </svg>
            <div className="min-w-0">
              <p className="text-headline-semibold text-text-primary tabular-nums">{angle}°</p>
              <p className="text-caption-1-medium text-text-tertiary">Angle of view</p>
            </div>
          </div>
          <Seg label="Focal length" value={mm} onChange={setMm} options={FOCALS.map(([f]) => [f, `${f}`] as const)} className="w-full" />
        </div>
      </div>
    </FxCard>
  );
}

/* 04 · Film camera · 9:16. Timing: the advance lever whips back fast and the
   strip slides one frame with a slow settle — the rhythm of a real wind-on. */
export function FilmRoll() {
  const [frame, setFrame] = useState(11);
  const [pull, setPull] = useState(0);
  const advance = () => {
    setFrame((f) => (f >= 36 ? 1 : f + 1));
    setPull((p) => p + 1);
  };
  const offset = (frame - 1) % ROLL.length;
  return (
    <FxCard label="Film roll: Portra 400" className="relative aspect-[9/16]">
      <Shot slug="film-camera" />
      <div className="fx-scrim-call absolute inset-0" />
      <div className="relative flex items-start justify-between gap-3 p-5">
        <Chip color="orange" variant="caption">Colour negative</Chip>
        <Readout>ISO 400</Readout>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5">
        <div>
          <Eyebrow className="text-text-white/70">Roll 03 · Portra 400</Eyebrow>
          <p className="mt-1 flex items-baseline gap-1 text-display-3-bold text-text-white tabular-nums">
            <span aria-live="polite">{String(frame).padStart(2, "0")}</span>
            <span className="text-title-2-semibold text-text-white/50">/36</span>
          </p>
        </div>
        <div className="overflow-hidden rounded-md pv-ink-90 py-1" aria-hidden>
          <div className="pv-sprockets h-2.5" />
          <div className="pv-film flex gap-1.5 px-1.5" style={{ transform: `translateX(calc(${-offset} * (4.5rem + 0.375rem)))` }}>
            {[...ROLL, ...ROLL].map((s, i) => (
              <Img key={i} src={img(s)} alt="" className={cx("h-12 w-[4.5rem] shrink-0 rounded-sm object-cover", i === offset ? "opacity-100" : "opacity-45 saturate-50")} />
            ))}
          </div>
          <div className="pv-sprockets h-2.5" />
        </div>
        <button
          type="button"
          onClick={advance}
          className={cx("fx-glass flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full text-body-2-semibold text-text-white", FOCUS)}
        >
          <svg key={pull} viewBox="0 0 24 24" className="pv-lever size-5" data-pull={pull ? "" : undefined} aria-hidden>
            <path d="M3 12h13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="19" cy="12" r="3" fill="currentColor" />
          </svg>
          Advance frame
        </button>
      </div>
    </FxCard>
  );
}

/* 05 · Lighting setup · 4:5. Secondary action: flip a switch and its lamp
   blooms and throws a beam while the preview brightens — the switch is the
   main action, the glow is the supporting one. */
const LAMPS = [
  { id: "key", label: "Key", note: "Softbox 120 · 45° left", tone: 8, x: 18, y: 22, r: 40 },
  { id: "fill", label: "Fill", note: "Reflector · right", tone: 4, x: 82, y: 34, r: 160 },
  { id: "rim", label: "Rim", note: "Strip · behind", tone: 3, x: 64, y: 84, r: 250 },
] as const;
export function LightingSetup() {
  const [on, setOn] = useState<Record<string, boolean>>({ key: true, fill: false, rim: true });
  const lit = LAMPS.filter((l) => on[l.id]).length;
  return (
    <FxCard label="Studio lighting setup" className="flex aspect-[4/5] flex-col">
      <div className="fx-dotgrid relative flex-1 overflow-hidden bg-background-secondary-default">
        {LAMPS.map((l) => (
          <span key={l.id} className="absolute" style={{ left: `${l.x}%`, top: `${l.y}%` }} aria-hidden>
            <span
              className="pv-beam absolute start-0 top-0 h-10 w-28 -translate-y-1/2"
              data-on={on[l.id]}
              style={{ rotate: `${l.r}deg`, background: `linear-gradient(to right, var(--color-chart-${l.tone}), transparent)`, clipPath: "polygon(0 45%, 100% 0, 100% 100%, 0 55%)" }}
            />
            <span
              className="pv-lamp relative grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl text-text-primary"
              data-on={on[l.id]}
              style={{ background: `var(--color-chart-${l.tone})`, ...vars({ "--glow": `var(--color-chart-${l.tone})` }) }}
            >
              <RiFlashlightLine className="size-4" />
            </span>
          </span>
        ))}
        <div className="absolute start-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2">
          <Img
            src={img("autumn-portrait")}
            alt="Preview of the lit portrait"
            className="pv-grade size-24 rounded-full object-cover ring-4 ring-background-primary-default"
            style={{ filter: `brightness(${0.45 + lit * 0.22}) contrast(${1 + lit * 0.04})` }}
          />
        </div>
        <Chip color="gray" variant="caption" className="absolute start-4 top-4">Portrait · 3-point</Chip>
      </div>
      <ul className="flex flex-col divide-y divide-separator-border px-5 py-2">
        {LAMPS.map((l) => (
          <li key={l.id} className="flex items-center justify-between gap-3 py-2.5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: `var(--color-chart-${l.tone}-active)` }} />
              <div className="min-w-0">
                <p className="text-body-2-semibold text-text-primary">{l.label}</p>
                <p className="truncate text-caption-1-medium text-text-tertiary">{l.note}</p>
              </div>
            </div>
            <Switch aria-label={`${l.label} light`} isSelected={on[l.id]} onChange={(v) => setOn((s) => ({ ...s, [l.id]: v }))} />
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 06 · Film set slate · 16:9. Anticipation: the clapper arm lifts higher
   before it snaps shut, and the take number only ticks on the clap. */
export function SlateCard() {
  const [take, setTake] = useState(3);
  const [snap, setSnap] = useState(0);
  const [t] = useTicker(true, 3600, 754);
  return (
    <FxCard label="Film set: scene 14" className="relative aspect-[4/5] sm:aspect-video">
      <Shot slug="film-set" />
      <div className="fx-scrim-s absolute inset-0 rtl:-scale-x-100" />
      <div className="relative flex h-full flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Readout><span className="pv-rec size-2 rounded-full bg-chart-3-active" />REC {clock(t)}</Readout>
          <Readout>4K · 24p · LOG</Readout>
        </div>
        <div className="flex flex-col items-start gap-4">
          <div className="w-64 max-w-full" aria-hidden>
            <div key={snap} className="pv-clap pv-slate-stripes h-5 rounded-t-sm" data-snap={snap ? "" : undefined} />
            <div className="pv-slate-stripes mt-0.5 h-5" />
            <div className="grid grid-cols-3 gap-px rounded-b-sm bg-text-white/30 text-text-white">
              {[
                ["Scene", "14"],
                ["Shot", "B"],
                ["Take", String(take)],
              ].map(([k, v]) => (
                <div key={k} className="pv-ink-85 p-2">
                  <p className="text-caption-2-semibold uppercase text-text-white/60">{k}</p>
                  <p className="text-title-2-bold tabular-nums">{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              onClick={() => {
                setSnap((s) => s + 1);
                setTimeout(() => setTake((n) => n + 1), 320);
              }}
            >
              Mark take {take + 1}
            </Button>
            <p className="text-caption-1-medium text-text-white/70" aria-live="polite">Lighthouse · Ext. Dusk · Cam B</p>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 07 · Drone flight · split 16:9. Arcs: the drone flies a curved route nose
   first, because nothing real moves between waypoints in a straight line. */
const ROUTE = "M12 120 C 60 10, 120 130, 170 60 S 240 20, 250 30";
export function DroneFlight() {
  const [mode, setMode] = useState<"photo" | "video" | "lapse">("video");
  return (
    <FxCard label="Drone flight plan" className="grid md:grid-cols-[1.35fr_1fr]">
      <div className="relative aspect-video md:aspect-auto md:min-h-72">
        <Shot slug="drone-coast" />
        <div className="absolute left-1/2 top-1/2 h-[140px] w-[262px] -translate-x-1/2 -translate-y-1/2" aria-hidden>
          <svg viewBox="0 0 262 140" className="absolute inset-0 size-full overflow-visible">
            <path d={ROUTE} fill="none" stroke="white" strokeOpacity="0.9" strokeWidth="2" strokeDasharray="5 6" />
            <circle cx="12" cy="120" r="5" className="fill-chart-7" />
            <circle cx="250" cy="30" r="5" className="fill-chart-3" />
          </svg>
          <span className="pv-path absolute left-0 top-0 -ml-3 -mt-3 grid size-6 place-items-center" style={{ offsetPath: `path("${ROUTE}")` } as CSSProperties}>
            <svg viewBox="0 0 24 24" className="size-6 text-text-white drop-shadow" aria-hidden>
              <g fill="currentColor">
                <rect x="9" y="9" width="6" height="6" rx="1.5" />
                <circle cx="5" cy="5" r="3" opacity="0.8" />
                <circle cx="19" cy="5" r="3" opacity="0.8" />
                <circle cx="5" cy="19" r="3" opacity="0.8" />
                <circle cx="19" cy="19" r="3" opacity="0.8" />
              </g>
            </svg>
          </span>
        </div>
        <Readout className="absolute start-3 top-3"><RiMapPinLine className="size-3.5" />Lagoa Azul · 6 waypoints</Readout>
      </div>
      <div className="flex flex-col justify-between gap-5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow>Mission · Coastline</Eyebrow>
            <p className="text-title-3-semibold text-text-primary">Low pass over the reef</p>
          </div>
          <span className="pv-live grid size-3 shrink-0 place-items-center rounded-full bg-chart-7-active" aria-label="Connected" />
        </div>
        <dl className="grid grid-cols-3 gap-3">
          {[
            ["Altitude", "120", "m"],
            ["Speed", "32", "km/h"],
            ["Distance", "2.4", "km"],
          ].map(([k, v, u]) => (
            <div key={k}>
              <dt className="text-caption-1-medium text-text-tertiary">{k}</dt>
              <dd className="text-headline-semibold text-text-primary tabular-nums">
                {v}<span className="ms-0.5 text-caption-1-medium text-text-tertiary">{u}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center gap-3">
          <Ring pct={0.68} size={52} width={6} stroke="stroke-chart-7-active">
            <span className="text-caption-1-bold text-text-primary">68%</span>
          </Ring>
          <div className="min-w-0 flex-1">
            <p className="text-body-2-semibold text-text-primary">18 min flight left</p>
            <p className="text-caption-1-medium text-text-tertiary">Return home at 25%</p>
          </div>
        </div>
        <Seg label="Capture mode" value={mode} onChange={setMode} options={[["photo", "Photo"], ["video", "Video"], ["lapse", "Hyperlapse"]] as const} className="w-full" />
      </div>
    </FxCard>
  );
}

/* 08 · Golden hour planner · 3:4. Arcs: the sun's x is linear and its y is
   eased up then down, so it travels a real arc instead of a zig-zag. */
export function GoldenHour() {
  return (
    <FxCard label="Golden hour planner" className="flex aspect-[3/4] min-h-[29.5rem] flex-col">
      <Media slug="mountain-lake" ratio="16/10" className="shrink-0">
        <Readout className="absolute start-3 top-3"><RiSunLine className="size-3.5" />Moraine Lake · today</Readout>
      </Media>
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <Eyebrow>Golden hour starts</Eyebrow>
            <p className="text-display-4-bold text-text-primary tabular-nums">18:42</p>
          </div>
          <Chip color="yellow" variant="caption">Clear · 8% cloud</Chip>
        </div>
        <div className="relative mx-auto h-[70px] w-[240px]" aria-hidden>
          <svg viewBox="0 0 240 70" className="absolute inset-0 size-full overflow-visible">
            <path d="M10 66 Q120 -46 230 66" fill="none" strokeWidth="1.5" strokeDasharray="3 5" className="stroke-text-tertiary" />
            <line x1="0" y1="66" x2="240" y2="66" strokeWidth="1" className="stroke-separator-border-strong" />
          </svg>
          <span className="pv-sun-x absolute left-0 top-0" style={vars({ "--w": "220px" })}>
            <span className="pv-sun-y block" style={vars({ "--h": "-56px" })}>
              <span className="block size-5 translate-y-14 rounded-full bg-chart-8 shadow-[0_0_18px_var(--color-chart-8)]" />
            </span>
          </span>
        </div>
        <dl className="grid grid-cols-4 gap-2 text-center">
          {[
            ["Sunrise", "06:12"],
            ["Golden", "18:42"],
            ["Sunset", "19:08"],
            ["Blue", "19:31"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-background-secondary-default px-1 py-2">
              <dt className="text-caption-2-semibold text-text-tertiary">{k}</dt>
              <dd className="text-body-2-semibold text-text-primary tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </FxCard>
  );
}

/* 09 · Shutter speed · 1:1. Timing, literally: a slower shutter smears the
   moment and brightens it; a faster one freezes the splash. */
const SPEEDS = {
  fast: { label: "1/2000", blur: 0, light: 0.92, note: "Freeze the splash" },
  mid: { label: "1/60", blur: 1.6, light: 1.02, note: "A little life in it" },
  slow: { label: "1/8", blur: 5, light: 1.22, note: "Pure motion" },
} as const;
export function ShutterSpeed() {
  const [speed, setSpeed] = useState<keyof typeof SPEEDS>("fast");
  const s = SPEEDS[speed];
  return (
    <FxCard label="Shutter speed lesson" className="relative aspect-square">
      <Shot slug="beach-friends" className="pv-grade" style={{ filter: `blur(${s.blur}px) brightness(${s.light})` }} />
      <div className="fx-scrim-call absolute inset-0" />
      <div className="relative p-5">
        <Chip color="cyan" variant="caption">Lesson 4 · Exposure</Chip>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-display-4-bold text-text-white tabular-nums" aria-live="polite">{s.label}</p>
            <p className="text-body-2-medium text-text-white/75">{s.note}</p>
          </div>
          <RiCameraLensLine className="size-7 text-text-white/70" aria-hidden />
        </div>
        <div className="fx-glass-solid rounded-2xl p-1.5">
          <Seg label="Shutter speed" value={speed} onChange={setSpeed} options={[["fast", "1/2000"], ["mid", "1/60"], ["slow", "1/8"]] as const} className="w-full" />
        </div>
      </div>
    </FxCard>
  );
}

/* 10 · Instant print · 3:4. Slow in / slow out: the print develops from a
   milky wash over three seconds. "Shake it" is exaggeration — it doesn't help
   a real Polaroid either, but it replays the whole thing. */
export function InstantPrint() {
  const [shake, setShake] = useState(0);
  return (
    <FxCard label="Instant print" className="flex aspect-[3/4] flex-col items-center justify-between gap-4 bg-background-secondary-default p-6">
      <div className="flex w-full items-center justify-between gap-3">
        <Eyebrow>Instant · Square</Eyebrow>
        <span className="flex items-center gap-1 text-caption-1-semibold text-text-tertiary"><RiCameraFill className="size-3.5" aria-hidden />8 left</span>
      </div>
      <figure key={shake} className="pv-shake w-[72%] -rotate-3 rounded-sm bg-background-primary-default p-3 pb-10 shadow-[0_24px_40px_-24px_rgb(0_0_0/0.5)]" data-replay={shake ? "" : undefined}>
        <div className="relative aspect-square overflow-hidden">
          <Img src={img("family-picnic")} alt="Picnic at sunset" className="pv-develop absolute inset-0 size-full object-cover" data-replay={shake ? "" : undefined} />
        </div>
        <figcaption className="mt-3 text-center text-body-medium italic text-text-secondary">picnic, june ’26</figcaption>
      </figure>
      <Button variant="secondary" onClick={() => setShake((s) => s + 1)} className="w-full">Shake it</Button>
    </FxCard>
  );
}

