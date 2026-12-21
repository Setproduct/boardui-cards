"use client";

import { useEffect, useRef, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowLeftSLine } from "@/components/foundations/icons/remix/RiArrowLeftSLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiHeadphoneLine } from "@/components/foundations/icons/remix/RiHeadphoneLine";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiHeart3Line } from "@/components/foundations/icons/remix/RiHeart3Line";
import { RiMicFill } from "@/components/foundations/icons/remix/RiMicFill";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRepeatLine } from "@/components/foundations/icons/remix/RiRepeatLine";
import { RiShuffleLine } from "@/components/foundations/icons/remix/RiShuffleLine";
import { RiSkipBackFill } from "@/components/foundations/icons/remix/RiSkipBackFill";
import { RiSkipForwardFill } from "@/components/foundations/icons/remix/RiSkipForwardFill";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Faces, Photo, vars } from "@/components/application/gallery/fx-kit";
import { ENT } from "./ent-art";
import { FOCUS } from "./ent-screen";
import { Img } from "@/components/foundations/image/img";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Ticks once a second while `on`, wrapping at `max`. */
function useTicker(on: boolean, max: number, start = 0) {
  const [t, setT] = useState(start);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setT((v) => (v + 1) % max), 1000);
    return () => clearInterval(id);
  }, [on, max]);
  return [t, setT] as const;
}

/* 10 — Turntable, 1:1. Anticipation: the tonearm swings over on a spring and the
   platter only starts turning once the needle is down. */
export function Turntable() {
  const [on, setOn] = useState(false);
  return (
    <FxCard label="Turntable: Kind of Amber" className="flex aspect-square flex-col !bg-background-secondary-default p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Side A · 33⅓</p>
          <p className="mt-0.5 text-headline-semibold text-text-primary">Kind of Amber</p>
          <p className="text-body-2-regular text-text-secondary">The Low Lamps</p>
        </div>
        <Button size="small" iconOnly aria-label={on ? "Stop" : "Play"} leadingIcon={on ? RiPauseFill : RiPlayFill} onClick={() => setOn((v) => !v)} />
      </div>
      <div className="relative mx-auto my-auto aspect-square w-[70%]" data-on={on}>
        <div className="ent-platter ent-ink absolute inset-0 rounded-full shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)]">
          <div className="absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle,transparent_0_3px,rgb(255_255_255/0.05)_3px_4px)]" />
          <div className="absolute inset-[34%] overflow-hidden rounded-full ring-4 ring-black/80">
            <Photo src={ENT.vinyl} />
          </div>
          <span className="absolute start-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background-secondary-default" />
          <span className="absolute inset-[6%] rounded-full bg-[conic-gradient(from_20deg,transparent_0_40deg,rgb(255_255_255/0.12)_60deg,transparent_80deg_220deg,rgb(255_255_255/0.08)_240deg,transparent_260deg)]" />
        </div>
        <svg viewBox="0 0 60 140" className="ent-tonearm absolute -end-[12%] -top-[4%] h-[82%]" aria-hidden>
          <circle cx="44" cy="14" r="11" className="fill-background-tertiary-default stroke-border-button-hover" strokeWidth="2" />
          <path d="M44 14 L44 96 L24 124" fill="none" strokeWidth="4" strokeLinecap="round" className="stroke-foreground-icon-secondary" />
          <rect x="14" y="118" width="16" height="12" rx="2" className="fill-foreground-icon-primary" transform="rotate(-35 22 124)" />
        </svg>
      </div>
      <p className="text-center text-caption-1-medium text-text-tertiary tabular-nums">{on ? "Playing · 3:12 / 6:48" : "Needle up"}</p>
    </FxCard>
  );
}

/* 11 — Artist story, 9:16. Secondary action: the spotlight slowly sweeps while the
   follow button does the main job; the follower count rolls on tap. */
export function ArtistSpotlight() {
  const [following, setFollowing] = useState(false);
  const count = 2_481_903 + (following ? 1 : 0);
  return (
    <FxCard label="Artist: Mira Vale" className="flex aspect-[9/16] w-full flex-col text-text-white">
      <Photo src={ENT.singer} alt="A singer performing under a pink spotlight" />
      <div className="ent-sweep pointer-events-none absolute inset-0" aria-hidden />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex items-center gap-2 p-4">
        <span className="ent-paper flex size-7 items-center justify-center rounded-full"><RiMicFill className="size-4" aria-hidden /></span>
        <span className="text-caption-1-semibold">Artist of the week</span>
      </div>
      <div className="relative mt-auto p-5">
        <p className="text-caption-1-semibold uppercase tracking-wider opacity-75">Pop · Lisbon</p>
        <h3 className="mt-1 text-display-4-bold">Mira Vale</h3>
        <p className="mt-1 text-body-2-medium tabular-nums opacity-85">
          <span key={count} className="ent-drop inline-block">{count.toLocaleString("en-US")}</span> monthly listeners
        </p>
        <div className="mt-4 flex gap-2">
          <Button className={cx("flex-1", following && "ent-boing")} variant={following ? "secondary" : "primary"} leadingIcon={following ? RiCheckLine : RiAddLine} onClick={() => setFollowing((v) => !v)} aria-pressed={following}>
            {following ? "Following" : "Follow"}
          </Button>
          <Button variant="secondary" iconOnly aria-label="Play top tracks" leadingIcon={RiPlayFill} />
        </div>
      </div>
    </FxCard>
  );
}

/* 12 — Now playing, wide. Follow-through: the cover tilts in the direction you skip
   and settles; the heart squashes and bursts. */
const QUEUE = [
  { title: "Paper Moons", artist: "Mira Vale", src: ENT.singer, len: 204 },
  { title: "Night Shift", artist: "Okto & Rue", src: ENT.dj, len: 241 },
  { title: "Amber Static", artist: "The Low Lamps", src: ENT.vinyl, len: 188 },
];

export function NowPlaying() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState<number[]>([]);
  const track = QUEUE[i];
  const [t, setT] = useTicker(playing, track.len, 48);
  const go = (d: 1 | -1) => {
    setDir(d > 0 ? "next" : "prev");
    setI((v) => (v + d + QUEUE.length) % QUEUE.length);
    setT(0);
  };
  const isLiked = liked.includes(i);
  return (
    <FxCard label={`Now playing: ${track.title}`} className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
      <div key={i} data-dir={dir} className="ent-cover relative aspect-square w-full shrink-0 overflow-hidden rounded-2xl shadow-[0_18px_40px_-20px_rgb(0_0_0/0.5)] sm:w-44">
        <Photo src={track.src} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Playing from · Late-night drive</p>
            <p className="mt-1 truncate text-title-2-semibold text-text-primary">{track.title}</p>
            <p className="text-body-regular text-text-secondary">{track.artist}</p>
          </div>
          <button
            type="button"
            aria-pressed={isLiked}
            aria-label={isLiked ? "Remove from liked" : "Like"}
            onClick={() => setLiked((l) => (isLiked ? l.filter((x) => x !== i) : [...l, i]))}
            className={cx("ent-like relative grid size-9 shrink-0 place-items-center rounded-full", FOCUS, isLiked ? "text-status-rose-text" : "text-foreground-icon-tertiary")}
          >
            {isLiked ? <RiHeart3Fill key="on" className="ent-heart size-6" aria-hidden /> : <RiHeart3Line className="size-6" aria-hidden />}
          </button>
        </div>
        <div className="mt-4">
          <div className="h-1.5 overflow-hidden rounded-full bg-background-tertiary-default" role="progressbar" aria-label="Track position" aria-valuemin={0} aria-valuemax={track.len} aria-valuenow={t}>
            <div className="ent-progress h-full origin-left rounded-full bg-text-primary" style={{ transform: `scaleX(${t / track.len})` }} />
          </div>
          <div className="mt-1 flex justify-between text-caption-2-semibold text-text-tertiary tabular-nums">
            <span>{clock(t)}</span><span>-{clock(track.len - t)}</span>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <IconTap label="Shuffle" icon={RiShuffleLine} small />
          <div className="flex items-center gap-2">
            <IconTap label="Previous" icon={RiSkipBackFill} onClick={() => go(-1)} />
            <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((v) => !v)} className={cx("ent-press grid size-12 place-items-center rounded-full bg-text-primary text-background-primary-default", FOCUS)}>
              {playing ? <RiPauseFill className="size-6" aria-hidden /> : <RiPlayFill className="size-6 translate-x-px" aria-hidden />}
            </button>
            <IconTap label="Next" icon={RiSkipForwardFill} onClick={() => go(1)} />
          </div>
          <IconTap label="Repeat" icon={RiRepeatLine} small />
        </div>
      </div>
    </FxCard>
  );
}

/** Bare transport icon — no fill, just a hover wash, like a real player. */
function IconTap({ label, icon: Icon, onClick, small }: { label: string; icon: typeof RiPlayFill; onClick?: () => void; small?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cx("ent-press grid place-items-center rounded-full text-foreground-icon-secondary hover:bg-background-secondary-default hover:text-foreground-icon-primary", small ? "size-8" : "size-10", FOCUS)}
    >
      <Icon className={small ? "size-[18px]" : "size-6"} aria-hidden />
    </button>
  );
}

/* 13 — Podcast episode. Timing: the waveform fills as it plays; speed changes are
   felt, not only read — the bars breathe faster at 2×. */
/* Rounded so the server and client serialise the same height string. */
const WAVE = Array.from({ length: 56 }, (_, i) => Math.round((0.25 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)) * 0.75) * 100));
const SPEEDS = [1, 1.5, 2];
const EP_LEN = 2730;

export function PodcastEpisode() {
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [t, setT] = useState(812);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((v) => Math.min(EP_LEN, v + 6 * SPEEDS[speed])), 250);
    return () => clearInterval(id);
  }, [playing, speed]);
  const at = t / EP_LEN;
  return (
    <FxCard label="Podcast: Second Act, episode 112" className="flex flex-col p-5">
      <div className="flex gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl"><Photo src={ENT.podcast} alt="Two hosts laughing into microphones" /></div>
        <div className="min-w-0">
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Second Act · Ep. 112</p>
          <p className="mt-1 text-headline-semibold text-text-primary text-balance">Quitting a band at 40 and starting a bakery</p>
          <div className="fx-fan-host mt-2 flex items-center gap-2">
            <Faces people={[AVATARS.aspen, AVATARS.jaydon, AVATARS.maria]} size="size-6" />
            <span className="text-caption-1-medium text-text-tertiary">with Maria Lubin</span>
          </div>
        </div>
      </div>
      <div className="mt-5 flex h-14 items-center gap-[3px]" data-playing={playing} style={vars({ "--speed": SPEEDS[speed] })} aria-hidden>
        {WAVE.map((h, i) => (
          <span
            key={i}
            className={cx("ent-wavebar flex-1 rounded-full transition-colors duration-300", i / WAVE.length < at ? "bg-accent-500" : "bg-border-button-hover")}
            style={vars({ height: `${h}%`, "--i": i })}
          />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-caption-2-semibold text-text-tertiary tabular-nums">
        <span>{clock(t)}</span><span>-{clock(EP_LEN - t)}</span>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Button leadingIcon={playing ? RiPauseFill : RiPlayFill} onClick={() => setPlaying((v) => !v)}>{playing ? "Pause" : "Resume"}</Button>
        <button
          type="button"
          onClick={() => setSpeed((s) => (s + 1) % SPEEDS.length)}
          aria-label={`Playback speed ${SPEEDS[speed]}×`}
          className={cx("ent-press h-9 min-w-14 rounded-xl border border-border-button-default px-2 text-body-2-bold text-text-primary tabular-nums", FOCUS)}
        >
          <span key={speed} className="ent-drop inline-block">{SPEEDS[speed]}×</span>
        </button>
        <span className="ms-auto text-caption-1-medium text-text-tertiary">45 min · Dec 1</span>
      </div>
    </FxCard>
  );
}

/* 14 — Mixtape. Follow-through: the reels spin at different speeds because tape moves
   from one to the other — the full reel shrinks, the empty one grows. */
export function Mixtape() {
  const [playing, setPlaying] = useState(false);
  const [t] = useTicker(playing, 100, 30);
  const left = 34 - (t / 100) * 16;
  const right = 18 + (t / 100) * 16;
  return (
    <FxCard label="Mixtape: Summer '09" className="flex flex-col !bg-status-orange-background p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-caption-1-semibold uppercase tracking-wider text-status-orange-text">Shared mixtape</p>
        <p className="text-caption-1-semibold text-status-orange-text tabular-nums">C-60 · 14 tracks</p>
      </div>
      <div className="ent-ink relative mt-4 aspect-[1.6/1] rounded-2xl p-[6%] shadow-[0_18px_30px_-20px_rgb(0_0_0/0.6)]" data-playing={playing}>
        {/* Solid gold with fixed dark ink: `ent-ink` is black in both themes and
            `chart-8` is yellow-400 in both, so a 28% wash painted rgb(78 63 7)
            and the theme-following ink landed at 1.92:1 in light mode. */}
        <div className="flex h-[42%] flex-col justify-center rounded-lg bg-chart-8 px-3 text-accent-950">
          <p className="font-serif text-title-3-regular italic">Summer &rsquo;09 ♥</p>
          <p className="text-caption-2-semibold opacity-70">for Kianna — side A</p>
        </div>
        <svg viewBox="0 0 200 64" className="mt-[4%] w-full" aria-hidden>
          <rect x="34" y="6" width="132" height="52" rx="26" fill="white" opacity="0.12" />
          <circle cx="62" cy="32" r={left} className="fill-neutral-500 transition-[r] duration-1000" opacity="0.55" />
          <circle cx="138" cy="32" r={right} className="fill-neutral-500 transition-[r] duration-1000" opacity="0.55" />
          {[62, 138].map((cx_, k) => (
            <g key={cx_} className={k ? "ent-reel ent-reel-fast" : "ent-reel"} style={{ transformOrigin: `${cx_}px 32px` }}>
              <circle cx={cx_} cy="32" r="11" fill="white" />
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <rect key={a} x={cx_ - 1.5} y="22" width="3" height="6" rx="1" fill="black" transform={`rotate(${a} ${cx_} 32)`} />
              ))}
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-headline-semibold text-text-primary">Track 4 · Paper Moons</p>
          <p className="text-caption-1-medium text-text-secondary">Made by Aspen · 2009</p>
        </div>
        <Button iconOnly aria-label={playing ? "Stop" : "Play"} leadingIcon={playing ? RiPauseFill : RiPlayFill} onClick={() => setPlaying((v) => !v)} />
      </div>
    </FxCard>
  );
}

/* 15 — Year in sound, 9:16 story. Staging + pose to pose: one stat per slide; the
   number pops on with exaggeration, progress segments tell you where you are. */
const SLIDES = [
  { kicker: "Your 2026 in sound", big: "48,210", label: "minutes listened", note: "That's 33 days. More than 94% of listeners.", tone: "!bg-accent-950", glow: "bg-chart-5" },
  { kicker: "Top artist", big: "Mira Vale", label: "312 hours together", note: "You were in her top 0.5% of fans.", tone: "!bg-status-rose-text", glow: "bg-chart-8" },
  { kicker: "Top genre", big: "Dream pop", label: "followed by synthwave", note: "You discovered 214 new artists.", tone: "!bg-status-cyan-text", glow: "bg-chart-2" },
  { kicker: "Your era", big: "Night owl", label: "peak at 23:40", note: "Most of your listening happened after dark.", tone: "!bg-status-purple-text", glow: "bg-chart-3" },
];

export function YearInSound() {
  const [i, setI] = useState(0);
  const s = SLIDES[i];
  return (
    <FxCard label="Your year in sound" className={cx("flex aspect-[9/16] w-full flex-col overflow-hidden p-5 text-text-white transition-colors duration-500", s.tone)}>
      <span key={`g${i}`} className={cx("ent-blob pointer-events-none absolute -end-16 -top-10 size-64 rounded-full opacity-60 blur-3xl", s.glow)} aria-hidden />
      <span className={cx("ent-blob ent-blob-2 pointer-events-none absolute -bottom-16 -start-10 size-56 rounded-full opacity-40 blur-3xl", s.glow)} aria-hidden />
      <ol className="relative flex gap-1" aria-label={`Slide ${i + 1} of ${SLIDES.length}`}>
        {SLIDES.map((_, k) => (
          <li key={k} className="h-1 flex-1 overflow-hidden rounded-full bg-text-white/30">
            <span className={cx("block h-full origin-left bg-text-white transition-transform duration-500", k <= i ? "scale-x-100" : "scale-x-0")} />
          </li>
        ))}
      </ol>
      <div key={i} className="relative my-auto">
        <p className="ent-rise text-caption-1-semibold uppercase tracking-wider opacity-80" style={vars({ "--i": 0 })}>{s.kicker}</p>
        <p className="ent-pop mt-2 text-display-3-bold leading-none text-balance">{s.big}</p>
        <p className="ent-rise mt-2 text-title-3-semibold" style={vars({ "--i": 2 })}>{s.label}</p>
        <p className="ent-rise mt-4 text-body-regular opacity-80" style={vars({ "--i": 3 })}>{s.note}</p>
      </div>
      <div className="relative flex items-center justify-between">
        <button type="button" aria-label="Previous slide" disabled={i === 0} onClick={() => setI((v) => v - 1)} className={cx("ent-press grid size-10 place-items-center rounded-full fx-glass disabled:opacity-30", FOCUS)}>
          <RiArrowLeftSLine className="size-5 rtl:rotate-180" aria-hidden />
        </button>
        <span className="text-caption-1-semibold opacity-80">Tap to continue</span>
        <button type="button" aria-label="Next slide" onClick={() => setI((v) => (v + 1) % SLIDES.length)} className={cx("ent-press ent-paper grid size-10 place-items-center rounded-full", FOCUS)}>
          <RiArrowRightSLine className="size-5 rtl:rotate-180" aria-hidden />
        </button>
      </div>
    </FxCard>
  );
}

/* 16 — Live DJ set, 4:5. Timing: everything pulses on one 124 BPM clock — the ring,
   the BPM chip, the dancers count. Tempo is the animation. */
export function DjSet() {
  const [bpm, setBpm] = useState(124);
  return (
    <FxCard label="Live DJ set: Okto" className="flex aspect-[4/5] w-full flex-col text-text-white">
      <Photo src={ENT.dj} alt="A DJ mixing in a neon nightclub" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex items-center justify-between p-4" style={vars({ "--beat": `${60 / bpm}s` })}>
        <span className="flex items-center gap-1.5 rounded-full bg-text-error-primary px-2.5 py-1 text-caption-1-bold">
          <span className="ent-beat size-1.5 rounded-full bg-text-white" aria-hidden /> LIVE
        </span>
        <span className="ent-beat-chip rounded-full fx-glass px-2.5 py-1 text-caption-1-bold tabular-nums">{bpm} BPM</span>
      </div>
      <div className="relative mt-auto p-5" style={vars({ "--beat": `${60 / bpm}s` })}>
        <div className="flex items-center gap-3">
          <span className="relative grid size-12 place-items-center">
            <span className="ent-beat-ring absolute inset-0 rounded-full border-2 border-text-white" aria-hidden />
            <Img src={AVATARS.jaydon} alt="" className="size-12 rounded-full object-cover" />
          </span>
          <div>
            <p className="text-title-3-semibold">Okto — Warehouse sessions</p>
            <p className="text-caption-1-medium opacity-80 tabular-nums">12,408 dancing from home</p>
          </div>
        </div>
        <label className="mt-4 flex items-center gap-3 text-caption-1-semibold">
          <span className="shrink-0 opacity-80">Tempo</span>
          <input type="range" min={90} max={150} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className={cx("ent-range w-full", FOCUS)} aria-label="Tempo in BPM" />
        </label>
        <Button className="mt-4 w-full" leadingIcon={RiHeadphoneLine}>Join the set</Button>
      </div>
    </FxCard>
  );
}

/* 17 — Playlist stack. Arcs: three covers fan out on hover like a hand of cards; the
   track list follows with overlapping action. */
const TRACKS = [
  { title: "Paper Moons", artist: "Mira Vale", len: "3:24" },
  { title: "Night Shift", artist: "Okto & Rue", len: "4:01" },
  { title: "Amber Static", artist: "The Low Lamps", len: "3:08" },
  { title: "Glasshouse", artist: "Sun Archive", len: "3:51" },
  { title: "Overpass", artist: "Lowtide", len: "2:59" },
];

export function PlaylistStack() {
  const [current, setCurrent] = useState(0);
  return (
    <FxCard label="Playlist: Late-night drive" className="ent-fan-host flex flex-col p-5">
      <div className="flex items-center gap-4">
        <div className="relative h-24 w-28 shrink-0" aria-hidden>
          {[ENT.festival, ENT.dj, ENT.singer].map((src, k) => (
            <div key={src} className="ent-fan absolute start-2 top-0 size-24 overflow-hidden rounded-xl shadow-[0_10px_20px_-10px_rgb(0_0_0/0.5)]" style={vars({ "--k": k - 1 })}>
              <Photo src={src} />
            </div>
          ))}
        </div>
        <div className="min-w-0">
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Playlist</p>
          <p className="text-title-3-semibold text-text-primary">Late-night drive</p>
          <p className="text-caption-1-medium text-text-tertiary">42 songs · 2 h 51 min</p>
        </div>
      </div>
      <ol className="fx-stagger mt-4 flex flex-col" role="list">
        {TRACKS.map((track, k) => (
          <li key={track.title} style={vars({ "--i": k })}>
            <button
              type="button"
              onClick={() => setCurrent(k)}
              aria-current={k === current ? "true" : undefined}
              className={cx("flex w-full items-center gap-3 rounded-xl px-2 py-2 text-start transition-colors duration-150 hover:bg-background-secondary-default", FOCUS)}
            >
              <span className="grid w-5 place-items-center text-caption-1-semibold text-text-tertiary tabular-nums">
                {k === current ? (
                  <span className="fx-wave flex h-3.5 items-center gap-[2px] text-accent-500" aria-hidden>
                    {[0, 1, 2].map((b) => <span key={b} className="h-full" style={vars({ "--i": b })} />)}
                  </span>
                ) : k + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={cx("block truncate text-body-2-semibold", k === current ? "text-accent-600" : "text-text-primary")}>{track.title}</span>
                <span className="block truncate text-caption-1-medium text-text-tertiary">{track.artist}</span>
              </span>
              <span className="text-caption-1-medium text-text-tertiary tabular-nums">{track.len}</span>
            </button>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 18 — Karaoke line. Timing + overlapping action: each word fills left-to-right on
   its own beat; the next line waits below, dim, until it is its turn. */
const LYRICS = [
  ["We", "were", "paper", "moons"],
  ["hung", "over", "the", "harbour"],
  ["burning", "too", "bright", "to", "keep"],
];

export function KaraokeLyrics() {
  const [running, setRunning] = useState(true);
  const [step, setStep] = useState(0);
  const ref = useRef(0);
  const total = LYRICS.flat().length;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      ref.current = (ref.current + 1) % (total + 2);
      setStep(ref.current);
    }, 520);
    return () => clearInterval(id);
  }, [running, total]);
  let n = 0;
  return (
    <FxCard label="Sing-along lyrics" className="flex flex-col !bg-accent-950 p-6 text-text-white">
      <div className="flex items-center justify-between">
        <p className="text-caption-1-semibold uppercase tracking-wider opacity-70">Sing-along · Paper Moons</p>
        <Button size="small" variant="secondary" iconOnly aria-label={running ? "Pause lyrics" : "Play lyrics"} leadingIcon={running ? RiPauseFill : RiPlayFill} onClick={() => setRunning((v) => !v)} />
      </div>
      <div className="mt-6 flex flex-col gap-2" aria-live="off">
        {LYRICS.map((line, li) => {
          const start = n;
          n += line.length;
          const active = step >= start && step < start + line.length + 1;
          return (
            <p key={li} className={cx("text-title-1-bold transition-[opacity,transform] duration-500 [transition-timing-function:var(--fx-out)]", active ? "opacity-100" : step > start ? "opacity-40" : "translate-y-1 opacity-25")}>
              {line.map((word, wi) => {
                const lit = active && step > start + wi;
                return (
                  <span key={wi} className="ent-word me-[0.3em] inline-block" data-lit={lit}>{word}</span>
                );
              })}
            </p>
          );
        })}
      </div>
      <p className="mt-6 text-caption-1-medium opacity-60">Lyrics synced · 1:12</p>
    </FxCard>
  );
}
