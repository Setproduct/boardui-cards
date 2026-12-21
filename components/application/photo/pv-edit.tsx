"use client";

import { useEffect, useRef, useState } from "react";
import { RiArrowLeftRightLine } from "@/components/foundations/icons/remix/RiArrowLeftRightLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiContrast2Line } from "@/components/foundations/icons/remix/RiContrast2Line";
import { RiCropLine } from "@/components/foundations/icons/remix/RiCropLine";
import { RiMagicLine } from "@/components/foundations/icons/remix/RiMagicLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiScissorsCutLine } from "@/components/foundations/icons/remix/RiScissorsCutLine";
import { RiSearchLine } from "@/components/foundations/icons/remix/RiSearchLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  Eyebrow,
  FOCUS,
  FxCard,
  Readout,
  Seg,
  Shot,
  clock,
  img,
  useTicker,
  vars,
} from "@/components/application/photo/pv-kit";
import { Img } from "@/components/foundations/image/img";

/* 11 · Before / after · 4:3. Follow-through: on reveal the handle nudges right,
   swings back past centre and settles, so you learn it moves before you touch
   it. The divider is a real range input — arrows work too. */
export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  return (
    <FxCard label="Before and after edit" className="relative aspect-[4/3]">
      <Shot slug="sunflower" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Shot slug="sunflower" className="!transform-none saturate-[0.35] brightness-[0.82] contrast-[0.85]" />
      </div>
      <div className="pv-split-hint pointer-events-none absolute inset-y-0 w-0" style={{ left: `${pos}%` }} aria-hidden>
        <span className="absolute inset-y-0 -ml-px w-0.5 bg-text-white shadow-[0_0_12px_rgb(0_0_0/0.4)]" />
        <span className="absolute top-1/2 -ml-5 -mt-5 grid size-10 place-items-center rounded-full bg-text-white shadow-lg">
          <RiArrowLeftRightLine className="size-5 pv-ink-text" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after"
        className={cx("absolute inset-0 size-full cursor-ew-resize opacity-0", FOCUS)}
      />
      <Readout className="pointer-events-none absolute left-3 top-3">Before</Readout>
      <Readout className="pointer-events-none absolute right-3 top-3">After · Warm Film</Readout>
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center">
        <Readout>+0.4 EV · +18 warmth · −12 highlights</Readout>
      </div>
    </FxCard>
  );
}

/* 12 · Colour grade · 16:9. Slow in / slow out: switching a look crossfades
   the grade over 600ms instead of cutting — the eye reads it as one image
   changing mood, not two images swapping. */
const LOOKS = {
  none: { label: "Original", f: "none", tone: "gray" },
  teal: { label: "Teal & Orange", f: "saturate(1.35) contrast(1.12) hue-rotate(-8deg)", tone: "cyan" },
  noir: { label: "Noir", f: "grayscale(1) contrast(1.35) brightness(0.9)", tone: "neutral" },
  fade: { label: "Faded 70s", f: "sepia(0.45) saturate(0.8) contrast(0.88) brightness(1.08)", tone: "orange" },
} as const;
export function ColorGrade() {
  const [look, setLook] = useState<keyof typeof LOOKS>("teal");
  return (
    <FxCard label="Colour grading looks" className="relative aspect-[4/5] sm:aspect-video">
      <Shot slug="city-dusk" className="pv-grade" style={{ filter: LOOKS[look].f }} />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow className="text-text-white/70">LUT pack · Night City</Eyebrow>
          <p className="text-title-2-bold text-text-white" aria-live="polite">{LOOKS[look].label}</p>
        </div>
        <div className="flex gap-2" role="radiogroup" aria-label="Look">
          {(Object.keys(LOOKS) as (keyof typeof LOOKS)[]).map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={look === k}
              aria-label={LOOKS[k].label}
              onClick={() => setLook(k)}
              className={cx(
                "relative size-14 shrink-0 cursor-pointer overflow-hidden rounded-xl ring-2 transition-[box-shadow,transform] duration-200 active:scale-95",
                look === k ? "ring-text-white" : "ring-transparent",
                FOCUS,
              )}
            >
              <Img src={img("city-dusk")} alt="" className="size-full object-cover" style={{ filter: LOOKS[k].f }} />
            </button>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 13 · Crop · 1:1. Squash & stretch: the crop frame overshoots its new ratio
   and springs back, like a rubber band snapping to shape. */
const RATIOS = {
  free: [92, 92],
  "1:1": [80, 80],
  "4:5": [68, 85],
  "16:9": [92, 52],
  "9:16": [46, 82],
} as const;
export function CropTool() {
  const [ratio, setRatio] = useState<keyof typeof RATIOS>("4:5");
  const [w, h] = RATIOS[ratio];
  return (
    <FxCard label="Crop tool" className="flex aspect-square flex-col pv-dark">
      <div className="relative flex-1 overflow-hidden">
        <Shot slug="skater" className="opacity-40" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="pv-crop relative overflow-hidden rounded-sm outline outline-2 outline-text-white" style={{ width: `${w}%`, height: `${h}%` }}>
            <Img src={img("skater")} alt="" className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 object-cover" style={{ width: `${(100 / w) * 100}%`, height: `${(100 / h) * 100}%` }} />
            <span className="pv-thirds absolute inset-0" aria-hidden />
            {["left-0 top-0 border-l-4 border-t-4", "right-0 top-0 border-r-4 border-t-4", "left-0 bottom-0 border-l-4 border-b-4", "right-0 bottom-0 border-r-4 border-b-4"].map((c) => (
              <span key={c} className={cx("absolute size-5 border-text-white", c)} aria-hidden />
            ))}
          </div>
        </div>
        <Readout className="absolute start-3 top-3"><RiCropLine className="size-3.5" />{ratio === "free" ? "Freeform" : ratio}</Readout>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5 bg-background-primary-default p-3" role="radiogroup" aria-label="Aspect ratio">
        {(Object.keys(RATIOS) as (keyof typeof RATIOS)[]).map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={ratio === r}
            onClick={() => setRatio(r)}
            className={cx(
              "h-8 cursor-pointer rounded-full px-3 text-caption-1-semibold transition-colors",
              ratio === r ? "bg-accent-500 text-text-white" : "bg-background-secondary-default text-text-secondary hover:bg-background-secondary-hover",
              FOCUS,
            )}
          >
            {r === "free" ? "Free" : r}
          </button>
        ))}
      </div>
    </FxCard>
  );
}

/* 14 · Histogram · split 3:2. Follow-through: bars grow in with a spring on
   reveal; drag exposure and the whole distribution slides left or right as
   the photo brightens — you see the data and the picture agree. */
const HIST = Array.from({ length: 40 }, (_, i) => {
  const a = Math.exp(-((i - 12) ** 2) / 40);
  const b = Math.exp(-((i - 28) ** 2) / 22) * 0.8;
  return 0.08 + (a + b) * 0.9;
});
export function Histogram() {
  const [ev, setEv] = useState(0);
  const shift = Math.round(ev * 4);
  return (
    <FxCard label="Exposure and histogram" className="grid md:grid-cols-[1fr_1.1fr]">
      <div className="relative aspect-[3/2] md:aspect-auto">
        <Shot slug="dunes" className="pv-grade" style={{ filter: `brightness(${1 + ev * 0.28})` }} />
        <Readout className="absolute start-3 top-3">{ev > 0 ? "+" : ""}{ev.toFixed(1)} EV</Readout>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow>Light</Eyebrow>
            <p className="text-headline-semibold text-text-primary">Dunes at 19:02</p>
          </div>
          <Chip color={Math.abs(ev) > 1.2 ? "rose" : "lime"} variant="caption">{Math.abs(ev) > 1.2 ? "Clipping" : "Balanced"}</Chip>
        </div>
        <div className="flex h-24 items-end gap-[2px] rounded-xl bg-background-secondary-default p-2" aria-hidden>
          {HIST.map((_, i) => {
            const v = HIST[Math.min(39, Math.max(0, i - shift))] ?? 0.05;
            return (
              <span
                key={i}
                className="fx-bar-y flex-1 rounded-t-[2px] transition-[height] duration-500"
                style={{ height: `${Math.min(100, v * 100)}%`, background: i < 8 ? "var(--color-chart-6)" : i > 31 ? "var(--color-chart-8)" : "var(--color-chart-5)", ...vars({ "--i": i }) }}
              />
            );
          })}
        </div>
        <Slider label="Exposure" thumbLabel="Exposure" value={ev} onChange={(v) => setEv(v as number)} minValue={-2} maxValue={2} step={0.1} formatValue={(v) => `${v > 0 ? "+" : ""}${v.toFixed(1)}`} />
        <dl className="grid grid-cols-3 gap-2">
          {[
            ["Shadows", `${Math.max(0, 6 - shift)}%`],
            ["Mids", "61%"],
            ["Highlights", `${Math.max(0, 12 + shift * 2)}%`],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-caption-1-medium text-text-tertiary">{k}</dt>
              <dd className="text-body-2-semibold text-text-primary tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </FxCard>
  );
}

/* 15 · Preset deck · 4:5. Arcs: tossing a preset throws the top card off on a
   curve (it rises first, then falls away rotating), and the deck rises up. */
const PRESETS = [
  { name: "Seaside Pastel", f: "saturate(0.85) brightness(1.08) hue-rotate(-6deg)", by: "by Juno" },
  { name: "Kodak Gold", f: "sepia(0.25) saturate(1.3) contrast(1.05)", by: "by Field Notes" },
  { name: "Cold Morning", f: "saturate(0.7) hue-rotate(14deg) brightness(1.05)", by: "by Ostra" },
  { name: "Punchy", f: "saturate(1.6) contrast(1.15)", by: "by Lumen" },
] as const;
export function PresetDeck() {
  const [top, setTop] = useState(0);
  const [tossing, setTossing] = useState(false);
  const next = () => {
    if (tossing) return;
    setTossing(true);
    setTimeout(() => {
      setTop((t) => (t + 1) % PRESETS.length);
      setTossing(false);
    }, 480);
  };
  const order = [0, 1, 2].map((d) => (top + d) % PRESETS.length);
  return (
    <FxCard label="Preset deck" className="flex aspect-[4/5] flex-col bg-background-secondary-default">
      <div className="flex items-center justify-between gap-3 p-5 pb-0">
        <div>
          <Eyebrow>Presets · 24 in pack</Eyebrow>
          <p className="text-headline-semibold text-text-primary" aria-live="polite">{PRESETS[top].name}</p>
        </div>
        <span className="text-caption-1-semibold text-text-tertiary tabular-nums">{top + 1}/{PRESETS.length}</span>
      </div>
      <div className="pv-deck relative mx-auto my-4 w-[70%] flex-1">
        {order
          .slice()
          .reverse()
          .map((p, revI) => {
            const depth = 2 - revI;
            return (
              <div
                key={`${p}-${depth}`}
                className={cx("absolute inset-0 overflow-hidden rounded-2xl border-4 border-background-primary-default shadow-[0_18px_30px_-18px_rgb(0_0_0/0.45)]", depth === 0 && tossing && "pv-toss")}
                style={{ transform: `translateY(${depth * -10}px) scale(${1 - depth * 0.05}) rotate(${depth === 0 ? 0 : depth % 2 ? 3 : -3}deg)`, zIndex: 3 - depth }}
              >
                <Img src={img("lone-beach")} alt="" className="size-full object-cover" style={{ filter: PRESETS[p].f }} />
                <span className="absolute bottom-2 start-2 rounded-md pv-ink-60 px-1.5 py-0.5 text-caption-2-semibold text-text-white">{PRESETS[p].by}</span>
              </div>
            );
          })}
      </div>
      <div className="grid grid-cols-2 gap-2 p-5 pt-0">
        <Button variant="secondary" onClick={next}>Next</Button>
        <Button leadingIcon={RiCheckLine}>Apply</Button>
      </div>
    </FxCard>
  );
}

/* 16 · Select subject · 1:1. Staging: the lasso draws itself around the fox,
   then the world around it dims so the subject is the only thing you see. */
const FOX = "M34 96 C 30 70, 36 46, 42 32 L 40 14 L 52 26 C 56 24, 62 24, 66 26 L 78 14 L 76 34 C 82 48, 82 70, 74 96 Z";
export function SelectSubject() {
  const [on, setOn] = useState(false);
  return (
    <FxCard label="AI select subject" className="relative aspect-square">
      <Shot slug="fox-snow" />
      <svg viewBox="0 0 110 110" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <mask id="pv-fox-mask">
            <rect width="110" height="110" fill="white" />
            <path d={FOX} fill="black" />
          </mask>
        </defs>
        <rect width="110" height="110" className="pv-mask pv-ink-fill" mask="url(#pv-fox-mask)" style={{ opacity: on ? 0.62 : 0 }} />
        <path key={String(on)} d={FOX} fill="none" stroke="white" strokeWidth="0.8" className={on ? "pv-lasso" : "pv-ants"} data-on={on} style={vars({ "--len": 260 })} opacity={on ? 1 : 0.0001} />
        {on ? <path d={FOX} fill="none" stroke="black" strokeOpacity="0.5" strokeWidth="0.8" className="pv-ants" /> : null}
      </svg>
      <div className="lf-veil-t absolute inset-0 opacity-80" />
      <div className="relative flex items-center justify-between gap-3 p-4">
        <Chip color="purple" variant="caption"><RiMagicLine className="me-1 size-3.5" aria-hidden />AI mask</Chip>
        <span className="text-caption-1-semibold text-text-primary" aria-live="polite">{on ? "Subject · 1 found" : "Ready"}</span>
      </div>
      <div className="absolute inset-x-3 bottom-3 flex justify-center">
        <Button onClick={() => setOn((v) => !v)} variant={on ? "secondary" : "primary"}>{on ? "Clear selection" : "Select subject"}</Button>
      </div>
    </FxCard>
  );
}

/* 17 · Video timeline · 21:9. Overlapping action: clips drop onto the track
   one after another, each still settling as the next lands; the playhead is
   the one thing that never eases — constant speed, like real playback. */
const CLIPS = [
  { s: "surfer", w: 22, label: "Barrel" },
  { s: "drone-coast", w: 16, label: "Lagoon" },
  { s: "beach-friends", w: 18, label: "Run" },
  { s: "dunes", w: 14, label: "Ridge" },
  { s: "hero-cliff", w: 30, label: "Sunset" },
] as const;
export function VideoTimeline() {
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useTicker(playing, 48, 0, 1000 / 6);
  const sec = t / 6;
  const at = (sec / 8) * 100;
  let acc = 0;
  const current = CLIPS.find((c) => (acc += c.w) >= at) ?? CLIPS[0];
  return (
    <FxCard label="Video timeline editor" className="grid pv-dark lg:grid-cols-[1.1fr_2fr]">
      <div className="relative aspect-video lg:aspect-auto">
        <Shot slug={current.s} />
        <Readout className="absolute start-3 top-3">Preview · {current.label}</Readout>
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2">
          <IconButton
            icon={playing ? RiPauseFill : RiPlayFill}
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => {
              if (!playing && t >= 47) setT(0);
              setPlaying((v) => !v);
            }}
          />
          <Readout>{clock(sec)} / 0:08</Readout>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-4 p-5 text-text-white">
        <div className="flex items-center justify-between gap-3">
          <div>
            <Eyebrow className="text-text-white/60">Reel · 9:16 export</Eyebrow>
            <p className="text-headline-semibold text-text-white">Summer cut v3</p>
          </div>
          <div className="flex gap-2">
            <Readout><RiScissorsCutLine className="size-3.5" />Split</Readout>
            <Readout>24 fps</Readout>
          </div>
        </div>
        <div className="flex flex-col gap-2" dir="ltr">
          <div className="flex justify-between text-caption-2-semibold text-text-white/50 tabular-nums">
            {Array.from({ length: 9 }, (_, i) => <span key={i}>0:0{i}</span>)}
          </div>
          <div className="relative">
            <div className="flex h-14 gap-1">
              {CLIPS.map((c, i) => (
                <div key={c.s} className="pv-clip relative overflow-hidden rounded-lg ring-1 ring-text-white/20" style={{ flexBasis: `${c.w}%`, ...vars({ "--i": i }) }}>
                  <Img src={img(c.s)} alt="" className="size-full object-cover" />
                  <span className="absolute bottom-1 left-1.5 text-caption-2-semibold text-text-white drop-shadow">{c.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-1 flex h-7 items-center gap-[2px] rounded-lg bg-chart-7/25 px-2" aria-hidden>
              {Array.from({ length: 80 }, (_, i) => (
                <span key={i} className="flex-1 rounded-full bg-chart-7" style={{ height: `${20 + ((i * 37) % 70)}%` }} />
              ))}
            </div>
            <span className="pointer-events-none absolute -inset-y-1 w-0.5 rounded-full bg-chart-8 transition-[left] duration-150 ease-linear" style={{ left: `${at}%` }} aria-hidden>
              <span className="absolute -left-1.5 -top-1 size-3.5 rotate-45 rounded-sm bg-chart-8" />
            </span>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 18 · Colour mixer · 3:4. Slow in / slow out: three sliders, one photo, and
   every change eases in over 600ms so a jump reads as a smooth turn. */
export function ColorMixer() {
  const [warm, setWarm] = useState(20);
  const [vib, setVib] = useState(30);
  const [fade, setFade] = useState(0);
  const filter = `sepia(${Math.max(0, warm) / 200}) hue-rotate(${-warm / 6}deg) saturate(${1 + vib / 100}) contrast(${1 - fade / 300}) brightness(${1 + fade / 400})`;
  return (
    <FxCard label="Colour mixer" className="flex aspect-[3/4] flex-col">
      <div className="relative min-h-0 flex-1">
        <Shot slug="still-life" className="pv-grade" style={{ filter }} />
        <Readout className="absolute start-3 top-3"><RiContrast2Line className="size-3.5" />Still life · 001</Readout>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <Slider label="Temperature" thumbLabel="Temperature" value={warm} onChange={(v) => setWarm(v as number)} minValue={-60} maxValue={60} showTooltip={false} />
        <Slider label="Vibrance" thumbLabel="Vibrance" value={vib} onChange={(v) => setVib(v as number)} minValue={-60} maxValue={80} showTooltip={false} />
        <Slider label="Fade" thumbLabel="Fade" value={fade} onChange={(v) => setFade(v as number)} minValue={0} maxValue={100} showTooltip={false} />
      </div>
    </FxCard>
  );
}

/* 19 · RAW develop · 16:9. Appeal: a scan line sweeps the flat RAW file and
   leaves colour behind it — progress you can actually see, not just a bar. */
export function RawDevelop() {
  const [pct, setPct] = useState(0);
  const [run, setRun] = useState(true);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setPct((p) => (p >= 100 ? 100 : p + 2)), 90);
    return () => clearInterval(id);
  }, [run]);
  useEffect(() => {
    if (pct >= 100) setRun(false);
  }, [pct]);
  return (
    <FxCard label="RAW processing" className="relative aspect-[4/5] sm:aspect-video">
      <Shot slug="kingfisher" className="!transform-none saturate-0 contrast-75 brightness-110" />
      <div className="pv-raw absolute inset-0" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}>
        <Shot slug="kingfisher" className="!transform-none" />
      </div>
      {pct < 100 ? <span className="pointer-events-none absolute inset-y-0 w-0.5 bg-text-white shadow-[0_0_24px_6px_rgb(255_255_255/0.6)]" style={{ left: `${pct}%` }} aria-hidden /> : null}
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5">
        <div>
          <Eyebrow className="text-text-white/70">DSC_0482.NEF · 45.7 MP</Eyebrow>
          <p className="text-title-2-bold text-text-white" aria-live="polite">{pct < 100 ? `Developing · ${pct}%` : "Developed"}</p>
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            setPct(0);
            setRun(true);
          }}
        >
          {pct < 100 ? "Processing…" : "Develop again"}
        </Button>
      </div>
    </FxCard>
  );
}

/* 20 · Loupe · 16:9. Staging: a 2.5× loupe follows the pointer (or arrows) so
   the one star cluster you care about is the only sharp, big thing. */
export function Loupe() {
  const [p, setP] = useState({ x: 62, y: 38 });
  const ref = useRef<HTMLDivElement>(null);
  return (
    <FxCard label="Detail loupe" className="relative aspect-video">
      <div
        ref={ref}
        role="slider"
        tabIndex={0}
        aria-label="Loupe position"
        aria-valuetext={`${Math.round(p.x)}% across, ${Math.round(p.y)}% down`}
        aria-valuenow={Math.round(p.x)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setP({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onKeyDown={(e) => {
          const d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key];
          if (!d) return;
          e.preventDefault();
          setP((q) => ({ x: Math.min(100, Math.max(0, q.x + d[0])), y: Math.min(100, Math.max(0, q.y + d[1])) }));
        }}
        className={cx("absolute inset-0 cursor-none", FOCUS)}
      >
        <Shot slug="milky-way" />
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="pv-star absolute size-1 rounded-full bg-text-white" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 45}%`, ...vars({ "--i": i, "--d": `${2 + (i % 3)}s` }) }} aria-hidden />
        ))}
        <span
          className="pointer-events-none absolute size-36 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-text-white shadow-2xl"
          style={{ left: `${p.x}%`, top: `${p.y}%`, backgroundImage: `url(${img("milky-way")})`, backgroundSize: "250% auto", backgroundPosition: `${p.x}% ${p.y}%` }}
          aria-hidden
        />
      </div>
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
        <Readout><RiSearchLine className="size-3.5" />250% · 1:1 pixels</Readout>
        <Readout>ISO 6400 · 20s · ƒ1.8</Readout>
      </div>
    </FxCard>
  );
}
