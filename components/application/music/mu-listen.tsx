"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiBatteryChargeLine } from "@/components/foundations/icons/remix/RiBatteryChargeLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiHeadphoneLine } from "@/components/foundations/icons/remix/RiHeadphoneLine";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiHeart3Line } from "@/components/foundations/icons/remix/RiHeart3Line";
import { RiMusic2Line } from "@/components/foundations/icons/remix/RiMusic2Line";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiSkipBackFill } from "@/components/foundations/icons/remix/RiSkipBackFill";
import { RiSkipForwardFill } from "@/components/foundations/icons/remix/RiSkipForwardFill";
import { RiVolumeDownLine } from "@/components/foundations/icons/remix/RiVolumeDownLine";
import { RiVolumeUpLine } from "@/components/foundations/icons/remix/RiVolumeUpLine";
import { RiWifiOffLine } from "@/components/foundations/icons/remix/RiWifiOffLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  Bars,
  clock,
  CountUp,
  Cover,
  Eyebrow,
  FOCUS,
  FxCard,
  GlassButton,
  Media,
  Seg,
  Shot,
  tint,
  usePrefersReducedMotion,
  useTicker,
  vars,
} from "@/components/application/music/mu-kit";
import { Img } from "@/components/foundations/image/img";

/* 25 · Headphones · 1:1. Staging: noise cancelling is shown, not told — the
   outside rings stop at the cup when ANC is on and pass through when off. */
export function HeadphonesAnc() {
  const [mode, setMode] = useState<"anc" | "aware">("anc");
  return (
    <FxCard label="Headphones: Aura One" className="relative aspect-square">
      <Shot slug="headphones" />
      <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span key={i} className="mu-noise absolute aspect-square w-[30%] rounded-full border-2 border-text-white" data-mode={mode} style={vars({ "--i": i })} />
        ))}
      </div>
      <div className="lf-veil-t absolute inset-0" />
      <div className="relative flex items-start justify-between gap-3 p-5">
        <div>
          <Eyebrow>Aura One · Sand</Eyebrow>
          <p className="text-title-3-semibold text-text-primary">Quiet, on cue</p>
        </div>
        <p className="text-headline-semibold text-text-primary">$349</p>
      </div>
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid flex items-center justify-between gap-3 rounded-2xl p-2.5">
          <Seg label="Listening mode" value={mode} onChange={setMode} options={[["anc", "Noise cancel"], ["aware", "Aware"]] as const} />
          <Button size="small">Buy</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 26 · Earbuds battery · 1:1. Follow-through: open the case and the three
   bars fill one after another, each overshooting a hair before it settles. */
export function EarbudsBattery() {
  const [open, setOpen] = useState(true);
  const levels = [
    ["Left", 0.82],
    ["Right", 0.76],
    ["Case", 0.45],
  ] as const;
  return (
    <FxCard label="Earbuds battery" className="flex aspect-square min-h-[20rem] flex-col">
      <Media slug="earbuds" ratio="16/9" className="shrink-0">
        <Chip color="purple" variant="caption" className="absolute start-4 top-4">Connected</Chip>
      </Media>
      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-headline-semibold text-text-primary">Pods Mini</p>
          <Button variant="secondary" size="small" onClick={() => setOpen((v) => !v)}>{open ? "Close lid" : "Open lid"}</Button>
        </div>
        <ul className="flex flex-col gap-2">
          {levels.map(([k, v], i) => (
            <li key={k} className="flex items-center gap-3">
              <span className="w-10 text-caption-1-semibold text-text-tertiary">{k}</span>
              <span className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-background-tertiary-default">
                <span className="mu-fill absolute inset-y-0 start-0 w-full rounded-full" data-open={open} style={{ background: v < 0.5 ? "var(--color-chart-8-active)" : "var(--color-chart-7-active)", ...vars({ "--v": v, "--i": i }) }} />
              </span>
              <span className="flex w-12 items-center justify-end gap-0.5 text-caption-1-semibold text-text-primary tabular-nums">
                {k === "Case" && open ? <RiBatteryChargeLine className="size-3.5 text-chart-7-active" aria-label="Charging" /> : null}
                {open ? `${Math.round(v * 100)}%` : "—"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 27 · Pool speaker · 4:5. Squash & stretch: the cone pumps with the bass;
   turn it up and the push gets wider, louder, and a ripple spreads. */
export function PoolSpeaker() {
  const [vol, setVol] = useState(60);
  const [on, setOn] = useState(true);
  const reduced = usePrefersReducedMotion();
  return (
    <FxCard label="Portable speaker: Splash" className="relative aspect-[4/5]">
      <Shot slug="speaker" />
      <div className="lf-veil-t absolute inset-0" />
      <div className="relative flex items-start justify-between gap-3 p-5">
        <div>
          <Eyebrow>Splash · IP67</Eyebrow>
          <p className="text-title-3-semibold text-text-primary">It floats. It thumps.</p>
        </div>
        <div className="relative grid size-14 shrink-0 place-items-center" aria-hidden style={vars({ "--amp": 0.04 + (vol / 100) * 0.16 })}>
          {on && !reduced ? <span className="mu-ripple absolute inset-0 rounded-full border-2 border-chart-1-active" /> : null}
          <span className="mu-cone grid size-12 place-items-center rounded-full bg-text-primary" data-on={on}>
            <span className="size-5 rounded-full bg-background-tertiary-default" />
          </span>
        </div>
      </div>
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid flex items-center gap-3 rounded-2xl p-3">
          <IconButton icon={on ? RiPauseFill : RiPlayFill} aria-label={on ? "Pause" : "Play"} onClick={() => setOn((v) => !v)} />
          <RiVolumeDownLine className="size-4 shrink-0 text-foreground-icon-tertiary" aria-hidden />
          <Slider aria-label="Volume" thumbLabel="Volume" value={vol} onChange={(v) => setVol(v as number)} minValue={0} maxValue={100} showTooltip={false} className="flex-1" />
          <RiVolumeUpLine className="size-4 shrink-0 text-foreground-icon-tertiary" aria-hidden />
        </div>
      </div>
    </FxCard>
  );
}

/* 28 · Mixtape · cassette. Secondary action: both reels turn while you pick
   a song — and the take-up reel visibly fills as the tape runs. */
const TAPE = [
  ["Summer Static", "Juniper Coast", 212],
  ["Rollerblades", "Paper Moons", 187],
  ["Peach Fuzz", "Velvet Era", 241],
  ["Drive-In", "Kilo Kid", 199],
] as const;
export function Mixtape() {
  const [on, setOn] = useState(false);
  const [i, setI] = useState(0);
  const [t, setT] = useTicker(on, TAPE[i]![2]);
  const progress = (i + t / TAPE[i]![2]) / TAPE.length;
  return (
    <FxCard label="Mixtape for June" className="grid sm:grid-cols-2">
      <Media slug="cassette" className="aspect-square min-w-0 sm:aspect-auto sm:h-full" />
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-24 shrink-0 items-center justify-between rounded-xl bg-text-primary px-2.5" aria-hidden>
            {[1 - progress, progress].map((p, k) => (
              <span key={k} className="grid size-8 place-items-center">
                <span className="mu-reel grid place-items-center rounded-full bg-chart-8" data-on={on} style={{ width: `${55 + p * 45}%`, height: `${55 + p * 45}%` }}>
                  <span className="size-2.5 rounded-full border-2 border-dashed border-text-primary" />
                </span>
              </span>
            ))}
          </div>
          <div className="min-w-0">
            <Eyebrow>Side A · for June</Eyebrow>
            <p className="text-headline-semibold text-text-primary">Rollerblades &amp; Lemonade</p>
          </div>
        </div>
        <ol className="flex flex-col gap-0.5">
          {TAPE.map(([song, artist], k) => (
            <li key={song}>
              <button type="button" onClick={() => { setI(k); setT(0); setOn(true); }} aria-current={k === i ? "true" : undefined} className={cx("flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-start transition-colors hover:bg-background-secondary-default", k === i && "bg-background-secondary-default", FOCUS)}>
                <span className="w-4 text-caption-1-semibold text-text-tertiary tabular-nums">{k + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-body-2-semibold text-text-primary">{song}</span>
                  <span className="block truncate text-caption-1-medium text-text-tertiary">{artist}</span>
                </span>
                {k === i && on ? <Bars n={3} className="text-chart-8-active" /> : null}
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-auto flex items-center gap-3">
          <IconButton icon={on ? RiPauseFill : RiPlayFill} aria-label={on ? "Pause" : "Play"} onClick={() => setOn((v) => !v)} />
          <span className="text-caption-1-semibold text-text-tertiary tabular-nums">{clock(t)} / {clock(TAPE[i]![2])}</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 30 · Crate digging · 4:5. Arcs: hover the crate and the sleeves fan up
   from a hinge at the bottom, each on its own arc and delay. */
const SLEEVES = [
  { slug: "album-a", t: "Liquid Chrome", r: -16 },
  { slug: "album-c", t: "Palm Static", r: -4 },
  { slug: "album-b", t: "Wildflower Tapes", r: 9 },
];
export function CrateDigging() {
  const [pick, setPick] = useState(1);
  return (
    <FxCard label="Record store: crate digging" className="relative aspect-[4/5] xl:aspect-auto xl:flex-1">
      <Shot slug="vinyl-stack" />
      <div className="lf-veil-b absolute inset-0" />
      <div className="absolute inset-x-0 top-[12%] flex h-[42%] justify-center" aria-hidden>
        <div className="lf-fan relative h-full w-[46%]">
          {SLEEVES.map((s, i) => (
            <Img key={s.slug} src={`/music/${s.slug}.webp`} alt="" className={cx("absolute inset-0 size-full rounded-lg object-cover shadow-xl ring-2 transition-[outline-color] duration-200", i === pick ? "ring-background-primary-default" : "ring-transparent")} style={vars({ "--r": s.r, "--i": i })} />
          ))}
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3">
        <div>
          <Eyebrow>Crate #7 · Used, VG+</Eyebrow>
          <p className="text-title-3-semibold text-text-primary">{SLEEVES[pick]!.t}</p>
        </div>
        <div className="flex items-center gap-2">
          {SLEEVES.map((s, i) => (
            <button key={s.slug} type="button" aria-pressed={i === pick} aria-label={s.t} onClick={() => setPick(i)} className={cx("size-10 cursor-pointer overflow-hidden rounded-lg ring-2 transition-[transform,box-shadow] duration-150 ease-out active:scale-95", i === pick ? "ring-accent-500" : "ring-transparent", FOCUS)}>
              <Cover slug={s.slug} className="size-full rounded-none" />
            </button>
          ))}
          <Button size="small" className="ms-auto">Add · $24</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 29 · Spatial audio · 3:2. Arcs: the sound source orbits your head on an
   elliptical path; stereo collapses it to a side-to-side line. */
export function SpatialAudio() {
  const [mode, setMode] = useState<"spatial" | "stereo">("spatial");
  return (
    <FxCard label="Spatial audio settings" className="grid sm:grid-cols-2">
      <Media slug="listening-room" className="aspect-[3/2] min-w-0 sm:aspect-auto sm:h-full" />
      <div className="flex flex-col gap-4 p-5">
        <div>
          <Eyebrow>Living room · 2 speakers + sub</Eyebrow>
          <p className="text-headline-semibold text-text-primary">Sound that surrounds</p>
        </div>
        <div className="relative grid h-32 place-items-center overflow-hidden rounded-2xl bg-background-secondary-default" aria-hidden>
          <span className="absolute h-[64%] w-[78%] rounded-[50%] border border-dashed border-border-button-hover" />
          <RiHeadphoneLine className="relative size-8 text-foreground-icon-primary" />
          <span className="mu-orbit absolute inset-0" data-mode={mode}>
            <span className="mu-ox block">
              <span className="mu-src size-4 rounded-full bg-chart-5-active shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-chart-5)_30%,transparent)]" />
            </span>
          </span>
        </div>
        <Seg label="Audio mode" value={mode} onChange={setMode} options={[["spatial", "Spatial"], ["stereo", "Stereo"]] as const} />
      </div>
    </FxCard>
  );
}

/* 31 · Car radio · 16:9. Slow in / out: the dial needle eases between
   stations like a real tuning knob — slow to leave, slow to arrive. */
const STATIONS = [
  { f: 88.4, n: "Coast FM", g: "Soft rock" },
  { f: 94.7, n: "Jazz After Dark", g: "Jazz" },
  { f: 101.2, n: "Sunset Radio", g: "Synthwave" },
  { f: 106.9, n: "Velvet", g: "Soul" },
];
export function CarRadio() {
  const [s, setS] = useState(2);
  const st = STATIONS[s]!;
  const pos = ((st.f - 87.5) / (108 - 87.5)) * 100;
  return (
    <FxCard label="Car radio" className="relative aspect-[4/5] text-text-white sm:aspect-video">
      <Shot slug="car-radio" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-5 bottom-5 flex flex-col gap-4">
        <div className="flex items-end justify-between gap-3">
          <div aria-live="polite">
            <Eyebrow className="text-text-white/70">{st.g}</Eyebrow>
            <p className="text-title-2-bold">{st.n}</p>
          </div>
          <p className="text-display-4-bold tabular-nums">{st.f.toFixed(1)}<span className="ms-1 text-caption-1-semibold text-text-white/70">FM</span></p>
        </div>
        <div className="fx-glass relative h-10 rounded-xl" aria-hidden>
          <div className="absolute inset-x-3 inset-y-2 flex items-end justify-between">
            {Array.from({ length: 41 }, (_, i) => <span key={i} className={cx("w-px bg-text-white/50", i % 5 ? "h-1.5" : "h-3")} />)}
          </div>
          <span className="mu-dial absolute inset-y-1 w-[3px] rounded-full bg-chart-3" style={{ insetInlineStart: `calc(0.75rem + (100% - 1.5rem) * ${pos / 100})` }} />
        </div>
        <div className="flex items-center gap-2">
          <GlassButton icon={RiSkipBackFill} label="Previous station" onClick={() => setS((v) => (v + STATIONS.length - 1) % STATIONS.length)} />
          <div className="flex flex-1 gap-1.5 overflow-x-auto">
            {STATIONS.map((x, i) => (
              <button
                key={x.f}
                type="button"
                aria-pressed={i === s}
                onClick={() => setS(i)}
                className={cx(
                  "h-8 shrink-0 cursor-pointer rounded-full border px-2.5 text-caption-1-semibold tabular-nums transition-[transform,background-color,color] duration-200 ease-out active:scale-95",
                  i === s ? "border-transparent bg-background-primary-default text-text-primary" : "border-text-white/25 bg-text-white/10 text-text-white hover:bg-text-white/20",
                  FOCUS,
                )}
              >
                {x.f.toFixed(1)}
              </button>
            ))}
          </div>
          <GlassButton icon={RiSkipForwardFill} label="Next station" onClick={() => setS((v) => (v + 1) % STATIONS.length)} />
        </div>
      </div>
    </FxCard>
  );
}

/* 33 · Run mix · 9:16. Timing: the beat dots fire at the playlist's BPM, so
   picking a faster pace visibly speeds the whole card up. */
const PACES = { easy: 150, tempo: 165, sprint: 180 } as const;
type Pace = keyof typeof PACES;
export function RunMix() {
  const [pace, setPace] = useState<Pace>("tempo");
  const bpm = PACES[pace];
  return (
    <FxCard label="Run mix matched to cadence" className="relative aspect-[9/16] text-text-white">
      {(play) => (
        <div className="absolute inset-0" style={vars({ "--beat": `${60 / bpm}s` })}>
          <Shot slug="runner" />
          <div className="fx-scrim-b absolute inset-0" />
          <div className="absolute inset-x-5 top-5">
            <Chip color="lime" variant="caption">Matched to your stride</Chip>
          </div>
          <div className="absolute inset-x-5 bottom-5 flex flex-col gap-4">
            <div>
              <Eyebrow className="text-text-white/70">Run mix · 42 min</Eyebrow>
              <p className="text-title-2-bold">Waterfront 10K</p>
            </div>
            <div className="flex items-end gap-4">
              <p>
                <span key={bpm} className="mu-pop inline-block text-display-3-bold tabular-nums">
                  <CountUp to={bpm} play={play} duration={600} />
                </span>
                <span className="ms-1 text-caption-1-semibold text-text-white/70">steps / min</span>
              </p>
              <div className="mb-3 flex gap-1.5" aria-hidden>
                {[0, 1, 2, 3].map((i) => <span key={i} className="mu-tick size-2 rounded-full bg-chart-2" style={vars({ "--i": i })} />)}
              </div>
            </div>
            <div className="fx-glass rounded-2xl p-1">
              <div className="grid grid-cols-3 gap-1" role="radiogroup" aria-label="Pace">
                {(Object.keys(PACES) as Pace[]).map((p) => (
                  <button key={p} type="button" role="radio" aria-checked={p === pace} onClick={() => setPace(p)} className={cx("h-9 cursor-pointer rounded-xl text-body-2-semibold capitalize transition-colors duration-200", p === pace ? "bg-background-primary-default text-text-primary" : "text-text-white/80 hover:bg-text-white/10", FOCUS)}>{p}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </FxCard>
  );
}

/* 32 · Album · flip. Exaggeration: tap the cover and it swings over on a
   springy overshoot to reveal the track list on the back. */
const BACK = ["Wildflower Tapes", "Blue Hour", "Sunday Letters", "Meadowlight", "Paper Crown", "Homeward"];
export function AlbumFlip() {
  const [flipped, setFlipped] = useState(false);
  const [liked, setLiked] = useState(false);
  return (
    <FxCard label="Album: Wildflower Tapes" lift={false} className="aspect-square overflow-visible border-0 bg-transparent">
    <div className="fx-flip h-full" data-flipped={flipped}>
      <div className="fx-flip-inner">
        <div className="fx-flip-face overflow-hidden rounded-3xl border border-border-button-default" inert={flipped}>
          <Shot slug="album-b" />
          <div className="lf-veil-b absolute inset-0" />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
            <div>
              <Eyebrow>Album · 2026 · 6 songs</Eyebrow>
              <p className="text-title-3-semibold text-text-primary">Wildflower Tapes</p>
              <p className="text-body-2-medium text-text-secondary">June Ellery</p>
            </div>
            <Button variant="secondary" size="small" onClick={() => setFlipped(true)} aria-expanded={flipped}>Tracks</Button>
          </div>
        </div>
        <div className="fx-flip-face fx-flip-back flex flex-col rounded-3xl border border-border-button-default bg-background-primary-default p-5" inert={!flipped}>
          <div className="flex items-center gap-3">
            <Cover slug="album-b" className="size-12" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-headline-semibold text-text-primary">Wildflower Tapes</p>
              <p className="text-caption-1-medium text-text-tertiary">24 min · June Ellery</p>
            </div>
            <button type="button" aria-pressed={liked} aria-label="Save album" onClick={() => setLiked((v) => !v)} className={cx("lf-save grid size-9 cursor-pointer place-items-center rounded-full", FOCUS)}>
              {liked ? <RiHeart3Fill className="size-5 text-chart-3-active" aria-hidden /> : <RiHeart3Line className="size-5 text-foreground-icon-secondary" aria-hidden />}
            </button>
          </div>
          <ol className="mt-3 flex flex-1 flex-col justify-between">
            {BACK.map((t, i) => (
              <li key={t} className="flex items-center gap-3 border-b border-separator-border py-1.5 last:border-0">
                <span className="w-4 text-caption-1-semibold text-text-tertiary tabular-nums">{i + 1}</span>
                <span className="flex-1 truncate text-body-2-medium text-text-primary">{t}</span>
                <span className="text-caption-1-medium text-text-tertiary tabular-nums">{clock(180 + ((i * 47) % 90))}</span>
              </li>
            ))}
          </ol>
          <Button variant="ghost" size="small" className="mt-2" onClick={() => setFlipped(false)} tabIndex={flipped ? 0 : -1}>Back to cover</Button>
        </div>
      </div>
    </div>
    </FxCard>
  );
}

/* 34 · Mini player + queue. Overlapping action: skip, and the cover slides
   out while the next one slides in a beat later; the queue shuffles up. */
const QUEUE = [
  { t: "Palm Static", a: "Juniper Coast", slug: "album-c", len: 214 },
  { t: "Liquid Chrome", a: "Saint Halo", slug: "album-a", len: 188 },
  { t: "Wildflower Tapes", a: "June Ellery", slug: "album-b", len: 203 },
  { t: "Warehouse 4am", a: "OKTO", slug: "dj-booth", len: 342 },
];
export function MiniQueue() {
  const [i, setI] = useState(0);
  const [on, setOn] = useState(true);
  const [t, setT] = useTicker(on, QUEUE[i]!.len, 37);
  const reduced = usePrefersReducedMotion();
  const next = () => {
    setI((v) => (v + 1) % QUEUE.length);
    setT(0);
  };
  const now = QUEUE[i]!;
  const up = [1, 2, 3].map((k) => QUEUE[(i + k) % QUEUE.length]!);
  return (
    <FxCard label="Now playing and up next" className="flex flex-col gap-4 p-4">
      <div className="flex items-center gap-3">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl">
          <Cover key={now.slug} slug={now.slug} className="mu-slide size-full rounded-none" />
        </div>
        <div key={now.t} className="mu-in min-w-0 flex-1">
          <p className="truncate text-headline-semibold text-text-primary">{now.t}</p>
          <p className="truncate text-body-2-medium text-text-tertiary">{now.a}</p>
        </div>
        <Bars playing={on && !reduced} className="text-accent-500" />
      </div>
      <div>
        <div className="h-1 overflow-hidden rounded-full bg-chart-track">
          <span className="block h-full origin-left rounded-full bg-accent-500 transition-transform duration-1000 ease-linear" style={{ transform: `scaleX(${t / now.len})` }} />
        </div>
        <div className="mt-1 flex justify-between text-caption-2-semibold text-text-tertiary tabular-nums">
          <span>{clock(t)}</span>
          <span>{clock(now.len)}</span>
        </div>
      </div>
      <div className="flex items-center justify-center gap-3">
        <IconButton icon={RiSkipBackFill} aria-label="Previous" onClick={() => { setI((v) => (v + QUEUE.length - 1) % QUEUE.length); setT(0); }} />
        <Button iconOnly aria-label={on ? "Pause" : "Play"} leadingIcon={on ? RiPauseFill : RiPlayFill} onClick={() => setOn((v) => !v)} />
        <IconButton icon={RiSkipForwardFill} aria-label="Next" onClick={next} />
      </div>
      <div>
        <Eyebrow>Up next</Eyebrow>
        <ul key={i} className="mt-2 flex flex-col gap-1.5">
          {up.map((q, k) => (
            <li key={q.t} className="mu-in flex items-center gap-3" style={vars({ "--i": k })}>
              <Cover slug={q.slug} className="size-8 rounded-md" />
              <span className="min-w-0 flex-1 truncate text-body-2-medium text-text-primary">{q.t}</span>
              <span className="text-caption-1-medium text-text-tertiary tabular-nums">{clock(q.len)}</span>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 35 · Listening week · stats. Follow-through: the bars spring past their
   value and settle; the top genre ring sweeps after them. */
const WEEK = [52, 88, 41, 120, 96, 164, 138];
export function ListeningWeek() {
  const max = Math.max(...WEEK);
  return (
    <FxCard label="Your listening this week" className="flex flex-col gap-4 p-5">
      {(play) => (
        <>
          <div className="flex items-start justify-between gap-3">
            <div>
              <Eyebrow>This week</Eyebrow>
              <p className="text-title-2-bold text-text-primary">
                <CountUp to={WEEK.reduce((a, b) => a + b, 0)} play={play} /> <span className="text-body-2-medium text-text-tertiary">minutes</span>
              </p>
            </div>
            <Chip color="lime" variant="caption">+18% vs last week</Chip>
          </div>
          <div className="flex h-32 items-stretch gap-2" role="img" aria-label="Minutes listened per day, highest on Saturday">
            {WEEK.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="flex w-full flex-1 items-end">
                  <span className="fx-bar-y block w-full rounded-md" style={{ height: `${(v / max) * 100}%`, background: i === 5 ? "var(--color-chart-5-active)" : "var(--color-chart-5)", animationDelay: `${i * 60}ms` }} />
                </span>
                <span className="text-caption-2-semibold text-text-tertiary">{"MTWTFSS"[i]}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-background-secondary-default p-3">
            <span className="grid size-8 place-items-center rounded-lg" style={tint(5, 40)}><RiMusic2Line className="size-4 text-text-primary" aria-hidden /></span>
            <p className="flex-1 text-body-2-medium text-text-secondary">Top genre: <span className="text-text-primary">Bedroom pop</span></p>
            <span className="text-caption-1-semibold text-text-tertiary">38%</span>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 36 · Empty library. Squash & stretch: the note bounces and flattens on
   the line — a small invitation instead of a dead end. */
export function EmptyLibrary() {
  return (
    <FxCard label="Empty library" className="flex flex-col items-center gap-4 p-6 text-center">
      <div className="relative mt-2 flex h-24 w-24 items-end justify-center" aria-hidden>
        <span className="lf-bounce grid size-14 place-items-center rounded-2xl" style={tint(3, 45)}>
          <RiMusic2Line className="size-7 text-text-primary" />
        </span>
        <span className="lf-bounce-shadow absolute -bottom-1 h-2 w-12 rounded-full bg-text-primary/15" />
      </div>
      <div>
        <p className="text-headline-semibold text-text-primary">No saved songs yet</p>
        <p className="mt-1 text-body-2-regular text-text-secondary">Tap the heart on anything you like — it lands here, ready for offline.</p>
      </div>
      <Button leadingIcon={RiAddLine}>Find something to love</Button>
    </FxCard>
  );
}

/* 37 · Offline · downloads. Static on purpose: when the network drops the
   card stops moving and says plainly what still plays. */
export function OfflineDownloads() {
  const [retry, setRetry] = useState(0);
  return (
    <FxCard label="Offline mode" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-background-secondary-default"><RiWifiOffLine className="size-5 text-foreground-icon-secondary" aria-hidden /></span>
        <div className="min-w-0 flex-1">
          <p className="text-headline-semibold text-text-primary">You’re offline</p>
          <p className="text-body-2-medium text-text-tertiary">3 downloads still play</p>
        </div>
      </div>
      <ul className="flex flex-col gap-2">
        {QUEUE.slice(0, 3).map((q) => (
          <li key={q.t} className="flex items-center gap-3">
            <Cover slug={q.slug} className="size-9 rounded-md" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-body-2-semibold text-text-primary">{q.t}</span>
              <span className="block truncate text-caption-1-medium text-text-tertiary">{q.a}</span>
            </span>
            <RiCheckLine className="size-4 text-chart-7-active" aria-label="Downloaded" />
          </li>
        ))}
      </ul>
      <Button variant="secondary" leadingIcon={RiRefreshLine} onClick={() => setRetry((r) => r + 1)}>
        {retry ? `Still offline · tried ${retry}×` : "Try again"}
      </Button>
    </FxCard>
  );
}
