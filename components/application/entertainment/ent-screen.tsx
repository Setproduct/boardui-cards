"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiFullscreenLine } from "@/components/foundations/icons/remix/RiFullscreenLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRestartLine } from "@/components/foundations/icons/remix/RiRestartLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiVolumeUpLine } from "@/components/foundations/icons/remix/RiVolumeUpLine";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, FxReveal, Photo, vars } from "@/components/application/gallery/fx-kit";
import { ENT } from "./ent-art";
import { Img } from "@/components/foundations/image/img";

export const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring";
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/* 01 — Now showing, 21:9. Staging: the room is the hero, one row of marquee bulbs
   chases (secondary action), and the picked showtime squashes into place. */
export function NowShowing() {
  const times = ["13:40", "16:20", "19:00", "21:45"];
  const [time, setTime] = useState(2);
  return (
    <FxCard label="Now showing: Halcyon Drift" className="flex aspect-[21/9] min-h-[25rem] w-full text-text-white">
      <Photo src={ENT.cinema} alt="An audience in a dark cinema lit by the projector beam" />
      <div className="fx-scrim-s absolute inset-0" />
      <div className="ent-flicker pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative flex max-w-xl flex-col p-6 sm:p-8">
        <div className="flex w-fit items-center gap-2 rounded-full fx-glass px-3 py-1.5">
          <span className="ent-bulbs flex gap-1" aria-hidden>
            {Array.from({ length: 6 }, (_, i) => <i key={i} style={vars({ "--i": i })} />)}
          </span>
          <span className="text-caption-1-semibold uppercase tracking-wider">Now showing</span>
        </div>
        <div className="mt-auto">
          <p className="text-caption-1-semibold uppercase tracking-wider opacity-80">Opening weekend · IMAX 70mm · PG-13</p>
          <h3 className="mt-2 text-title-1-bold text-balance sm:text-display-3-bold">Halcyon Drift</h3>
          <p className="mt-2 max-w-md text-body-regular opacity-85">
            A salvage pilot picks up a signal from a ship that vanished three hundred years ago.
          </p>
          <div role="radiogroup" aria-label="Showtime today" className="mt-5 flex flex-wrap gap-2">
            {times.map((t, i) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={i === time}
                onClick={() => setTime(i)}
                className={cx(
                  "ent-press rounded-full px-3.5 py-1.5 text-body-2-semibold tabular-nums",
                  FOCUS,
                  i === time ? "ent-boing bg-background-primary-default text-text-primary" : "fx-glass",
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <Button className="fx-cta mt-4" trailingIcon={RiArrowRightLine}>Tickets for {times[time]} · $18</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 02 — Top 3 shelf, three 2:3 posters. Staging: point at one and the other two step
   back — desaturate, shrink — so only one thing is asking for attention. */
const TOP = [
  { src: ENT.scifi, title: "Halcyon Drift", meta: "Sci-fi · 2h 21m" },
  { src: ENT.thriller, title: "The Fog Hours", meta: "Noir · 1h 58m" },
  { src: ENT.roadtrip, title: "Mint Condition", meta: "Comedy · 1h 44m" },
];

export function TopShelf() {
  return (
    <FxCard label="Top 3 in cinemas this week" className="p-5" lift={false}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-title-3-semibold text-text-primary">Top 3 in cinemas</p>
        <p className="text-body-2-medium text-text-tertiary">Week 48</p>
      </div>
      <ol className="ent-shelf mt-4 grid grid-cols-3 gap-3" role="list">
        {TOP.map((film, i) => (
          <li key={film.title} tabIndex={0} aria-label={`${i + 1}. ${film.title}, ${film.meta}`} className={cx("ent-poster relative aspect-[2/3] overflow-hidden rounded-2xl text-text-white", FOCUS)}>
            <Photo src={film.src} />
            <div className="fx-scrim-b absolute inset-0" />
            <span className="ent-numeral absolute start-1 top-2 text-display-1-bold" aria-hidden>{i + 1}</span>
            <div className="absolute inset-x-3 bottom-3">
              <p className="text-body-2-semibold leading-tight">{film.title}</p>
              <p className="text-caption-2-medium opacity-75">{film.meta}</p>
            </div>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 03 — Booking flip, 2:3. Anticipation: the poster leans back before it turns, and
   overshoots on landing — one curve (a back-in-out) does both. */
export function TicketFlip() {
  const [flipped, setFlipped] = useState(false);
  const bars = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2];
  return (
    <FxReveal>
      <div className="ent-flip aspect-[2/3] w-full" data-flipped={flipped}>
        <div className="ent-flip-inner">
          <article aria-label="Keeper of Grey Point — midnight premiere" aria-hidden={flipped} className="fx-card ent-face flex flex-col text-text-white">
            <Photo src={ENT.horror} alt="A lighthouse on a cliff in a storm" />
            <div className="fx-scrim-b absolute inset-0" />
            <span className="relative m-4 w-fit rounded-full bg-text-error-primary px-2.5 py-1 text-caption-1-bold">Midnight premiere</span>
            <div className="relative mt-auto p-5">
              <p className="text-caption-1-semibold uppercase tracking-wider opacity-75">Horror · R · 1h 49m</p>
              <h3 className="mt-1 text-title-1-bold">Keeper of Grey Point</h3>
              <Button className="mt-4 w-full" onClick={() => setFlipped(true)} disabled={flipped}>Book a seat</Button>
            </div>
          </article>
          <article aria-label="Your booking" aria-hidden={!flipped} className="fx-card ent-face ent-face-back flex flex-col p-5">
            <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Your seat</p>
            <p className="mt-1 text-display-3-bold text-text-primary tabular-nums">H · 12</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-body-2-regular">
              {[["Date", "Fri, Dec 13"], ["Doors", "23:40"], ["Hall", "4 · Dolby Atmos"], ["Price", "$16.50"]].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-caption-1-medium text-text-tertiary">{k}</dt>
                  <dd className="text-body-2-semibold text-text-primary">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="my-5 border-t-2 border-dashed border-separator-border" aria-hidden />
            <div className="flex h-14 items-stretch gap-[2px]" aria-label="Ticket barcode" role="img">
              {bars.map((w, i) => <span key={i} className="bg-text-primary" style={{ width: w * 2 }} />)}
            </div>
            <p className="mt-2 text-caption-2-medium text-text-tertiary tabular-nums">GP-1213-H12-0094</p>
            <Button variant="secondary" className="mt-auto" leadingIcon={RiRestartLine} onClick={() => setFlipped(false)} disabled={!flipped}>Back to poster</Button>
          </article>
        </div>
      </div>
    </FxReveal>
  );
}

/* 04 — Trailer, 16:9. Staging: on play, letterbox bars slide in and the chrome steps
   back, so the film is the only thing left on stage. */
const TRAILER = 134;

export function TrailerPlayer() {
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((v) => (v >= TRAILER ? 0 : v + 1)), 1000);
    return () => clearInterval(id);
  }, [playing]);
  return (
    // 16:9 is the shape the film wants, but the card carries three stacked zones —
    // a title bar, the centre button, a control row. At 320 the card is 288 wide and
    // 162 tall, and the bars alone measure 82 + 76 = 158 of it: the title ran under
    // the play circle and the photo was a 4px sliver. Same rule as the rest of the
    // lab (DESIGN.md 17): keep the ratio where the content fits, and let a measured
    // floor grow the box where it does not. 13.5rem puts the button's top edge 5px
    // below the baseline of «Neon Rain».
    <FxCard label="Trailer: Neon Rain" className="ent-trailer aspect-video min-h-[13.5rem] w-full text-text-white" lift={false}>
      <div data-playing={playing} className="contents">
        <Photo src={ENT.drama} alt="A woman in a red coat on a rainy neon street" className="ent-trailer-photo" />
        <div className="ent-letterbox ent-letterbox-t" aria-hidden />
        <div className="ent-letterbox ent-letterbox-b" aria-hidden />
        <div className="ent-chrome fx-scrim-t absolute inset-x-0 top-0 flex items-center justify-between p-5">
          <div>
            <p className="text-caption-1-semibold uppercase tracking-wider opacity-75">Official trailer 2</p>
            <p className="text-title-3-semibold">Neon Rain</p>
          </div>
          <span className="rounded-md fx-glass px-1.5 py-0.5 text-caption-1-bold">4K HDR</span>
        </div>
        <button
          type="button"
          aria-label={playing ? "Pause trailer" : "Play trailer"}
          onClick={() => setPlaying((v) => !v)}
          className={cx("ent-bigplay absolute start-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full fx-glass", FOCUS)}
        >
          {playing ? <RiPauseFill className="size-9" aria-hidden /> : <RiPlayFill className="size-9 translate-x-0.5" aria-hidden />}
        </button>
        <div className="ent-chrome ent-chrome-bottom absolute inset-x-0 bottom-0 flex items-center gap-3 bg-[linear-gradient(to_top,var(--fx-scrim),transparent)] p-4 pt-10">
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((v) => !v)} className={cx("ent-press rounded-md", FOCUS)}>
            {playing ? <RiPauseFill className="size-5" aria-hidden /> : <RiPlayFill className="size-5" aria-hidden />}
          </button>
          <span className="text-caption-1-semibold tabular-nums">{clock(t)} / {clock(TRAILER)}</span>
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-text-white/25" role="progressbar" aria-label="Trailer progress" aria-valuemin={0} aria-valuemax={TRAILER} aria-valuenow={t}>
            <div className="ent-progress h-full origin-left rounded-full bg-text-white" style={{ transform: `scaleX(${t / TRAILER})` }} />
          </div>
          <RiVolumeUpLine className="size-5" aria-hidden />
          <RiFullscreenLine className="size-5" aria-hidden />
        </div>
      </div>
    </FxCard>
  );
}

/* 05 — Up next. Timing: a ten-second ring runs linear, because a countdown is the one
   place where an ease would lie about how much time is left. */
const NEXT = 10;

export function UpNext() {
  return (
    <FxCard label="Up next: Brigade season 2 episode 4" className="flex flex-col p-4">
      {(play) => <UpNextBody play={play} />}
    </FxCard>
  );
}

function UpNextBody({ play }: { play: boolean }) {
  const [left, setLeft] = useState(NEXT);
  const [state, setState] = useState<"counting" | "playing" | "cancelled">("counting");
  useEffect(() => {
    if (!play || state !== "counting") return;
    const id = setInterval(() => setLeft((s) => {
      if (s <= 1) { setState("playing"); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [play, state]);
  const r = 26;
  const len = 2 * Math.PI * r;
  const restart = () => { setLeft(NEXT); setState("counting"); };
  return (
    <>
      <div className="relative aspect-video overflow-hidden rounded-2xl text-text-white">
        <Photo src={ENT.kitchen} alt="A chef plating a dish in a busy kitchen" />
        <div className="absolute inset-0 bg-[var(--fx-scrim)] opacity-50" />
        <div className="absolute inset-0 grid place-items-center">
          {state === "counting" ? (
            <div className="relative grid size-16 place-items-center">
              <svg viewBox="0 0 60 60" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="30" cy="30" r={r} fill="none" strokeWidth="4" className="stroke-text-white/25" />
                <circle cx="30" cy="30" r={r} fill="none" strokeWidth="4" strokeLinecap="round" className="ent-countdown stroke-text-white" strokeDasharray={len} strokeDashoffset={len * (1 - left / NEXT)} />
              </svg>
              <span key={left} className="ent-tick text-title-2-bold tabular-nums" aria-live="polite">{left}</span>
            </div>
          ) : state === "playing" ? (
            <span className="ent-boing flex items-center gap-2 rounded-full fx-glass px-3 py-1.5 text-body-2-semibold">
              <span className="fx-wave flex h-3.5 items-center gap-[2px]" aria-hidden>
                {[0, 1, 2, 3].map((i) => <span key={i} className="h-full" style={vars({ "--i": i })} />)}
              </span>
              Now playing
            </span>
          ) : (
            <span className="rounded-full fx-glass px-3 py-1.5 text-body-2-semibold">Autoplay off</span>
          )}
        </div>
        <span className="absolute bottom-2 end-2 rounded-md bg-[var(--fx-scrim)] px-1.5 py-0.5 text-caption-2-bold tabular-nums">47:12</span>
      </div>
      <p className="mt-4 text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Up next · S2 · E4</p>
      <p className="mt-1 text-title-3-semibold text-text-primary">Brigade — “Family Meal”</p>
      <p className="mt-1 text-body-2-regular text-text-secondary">Service is in an hour, the fish never arrived, and Mo has a plan nobody likes.</p>
      <div className="mt-4 flex gap-2">
        {state === "counting" ? (
          <>
            <Button className="flex-1" leadingIcon={RiPlayFill} onClick={() => { setLeft(0); setState("playing"); }}>Play now</Button>
            <Button variant="secondary" leadingIcon={RiCloseLine} onClick={() => setState("cancelled")}>Cancel</Button>
          </>
        ) : (
          <Button variant="secondary" className="flex-1" leadingIcon={RiRestartLine} onClick={restart}>Replay countdown</Button>
        )}
      </div>
    </>
  );
}

/* 06 — Rate it, 1:1. Squash & stretch: stars fill one after another and each lands
   with a squash; the verdict word drops in after them. */
const VERDICT = ["Tap to rate", "Skip it", "Meh", "Good", "Great", "Masterpiece"];

export function RateIt() {
  const [value, setValue] = useState(0);
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <FxCard label="Rate The Fog Hours" className="flex aspect-square flex-col p-5">
      <div className="flex items-center gap-3">
        <div className="relative aspect-[2/3] w-14 shrink-0 overflow-hidden rounded-lg"><Photo src={ENT.thriller} /></div>
        <div className="min-w-0">
          <p className="text-caption-1-medium text-text-tertiary">You watched</p>
          <p className="text-headline-semibold text-text-primary">The Fog Hours</p>
          <p className="text-caption-1-medium text-text-tertiary">Last night · 1h 58m</p>
        </div>
      </div>
      <div className="my-auto flex flex-col items-center">
        <div key={value} role="radiogroup" aria-label="Your rating" className="flex gap-1" onPointerLeave={() => setHover(0)}>
          {Array.from({ length: 5 }, (_, i) => (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={value === i + 1}
              aria-label={`${i + 1} star${i ? "s" : ""}`}
              onPointerEnter={() => setHover(i + 1)}
              onClick={() => setValue(i + 1)}
              className={cx("rounded-lg p-0.5", FOCUS)}
            >
              <RiStarFill
                aria-hidden
                style={vars({ "--i": i })}
                className={cx(
                  "size-10 transition-[color,transform] duration-200",
                  i < shown ? "text-chart-8" : "text-background-tertiary-default",
                  i < value && "ent-star-land",
                  hover > 0 && i < hover && "scale-110",
                )}
              />
            </button>
          ))}
        </div>
        <p key={`v${shown}`} className={cx("ent-drop mt-3 text-title-3-semibold", shown ? "text-text-primary" : "text-text-tertiary")}>{VERDICT[shown]}</p>
      </div>
      <p className="text-center text-caption-1-medium text-text-tertiary">Ratings tune your Friday picks.</p>
    </FxCard>
  );
}

/* 07 — Seat map. Squash & stretch: a picked seat squashes like a cushion; the screen
   glows along an arc so the room has a direction. */
const ROWS = ["A", "B", "C", "D", "E", "F"];
const TAKEN = new Set(["A3", "A4", "B5", "B6", "B7", "C1", "C2", "D5", "D6", "E8", "E9", "F4", "F5", "F6", "F7"]);

export function SeatPicker() {
  const [picked, setPicked] = useState<string[]>(["D3", "D4"]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id].slice(-6)));
  return (
    <FxCard label="Pick your seats" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-3-semibold text-text-primary">Pick your seats</p>
        <p className="text-body-2-medium text-text-tertiary">Hall 2 · 19:00</p>
      </div>
      <svg viewBox="0 0 300 36" className="mt-4 w-full" aria-hidden>
        <defs>
          <linearGradient id="ent-screen-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-accent-500)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--color-accent-500)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M20 14 Q150 -4 280 14 L268 36 Q150 20 32 36 Z" fill="url(#ent-screen-glow)" />
        <path d="M20 14 Q150 -4 280 14" fill="none" strokeWidth="3" strokeLinecap="round" className="fx-draw stroke-accent-500" style={vars({ "--len": 280 })} />
      </svg>
      <p className="-mt-2 text-center text-caption-2-semibold uppercase tracking-[0.3em] text-text-tertiary">Screen</p>
      {/* Ten seats per row at 20px plus two aisles is 288px, wider than the card
          once `p-5` is taken off. The row shrinks instead: a 16px seat and a
          tighter gap below `sm`, which is where the 320–390px screens live. */}
      <div dir="ltr" className="mx-auto mt-3 grid w-full grid-cols-1 gap-1.5" role="group" aria-label="Seats">
        {ROWS.map((row) => (
          <div key={row} className="flex items-center gap-1 sm:gap-1.5">
            <span className="w-3 shrink-0 text-caption-2-semibold text-text-tertiary">{row}</span>
            {Array.from({ length: 10 }, (_, i) => {
              const id = `${row}${i + 1}`;
              const taken = TAKEN.has(id);
              const on = picked.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  disabled={taken}
                  aria-pressed={on}
                  aria-label={`Seat ${id}${taken ? ", taken" : ""}`}
                  onClick={() => toggle(id)}
                  className={cx(
                    "size-4 rounded-t-md rounded-b-sm transition-colors duration-150 sm:size-6",
                    FOCUS,
                    (i === 2 || i === 8) && "ms-1 sm:ms-2",
                    taken && "cursor-not-allowed bg-separator-border",
                    !taken && !on && "bg-background-tertiary-default hover:bg-accent-200",
                    on && "ent-seat bg-accent-500",
                  )}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-separator-border pt-4 mt-5">
        <div>
          <p className="text-body-2-semibold text-text-primary">{picked.length ? picked.join(", ") : "No seats yet"}</p>
          <p key={picked.length} className="ent-drop text-caption-1-medium text-text-tertiary tabular-nums">{picked.length} × $14.50 = ${(picked.length * 14.5).toFixed(2)}</p>
        </div>
        <Button disabled={!picked.length}>Continue</Button>
      </div>
    </FxCard>
  );
}

/* 08 — Docuseries, 4:5. Slow in / slow out: a twenty-second Ken Burns push that never
   starts or stops abruptly. */
export function Documentary() {
  return (
    <FxCard label="Docuseries: Leviathan Blue" className="flex aspect-[4/5] w-full flex-col text-text-white">
      <Photo src={ENT.whale} alt="A humpback whale breaching at sunset" className="ent-kenburns" />
      <div className="fx-scrim-b absolute inset-0" />
      <span className="relative m-4 w-fit rounded-full fx-glass px-2.5 py-1 text-caption-1-semibold">Original docuseries</span>
      <div className="relative mt-auto p-5">
        <h3 className="text-title-1-bold">Leviathan Blue</h3>
        <p className="mt-1 text-body-2-medium opacity-85">Episode 3 · The Long Song</p>
        <div className="mt-3 flex items-center gap-2">
          <Img src={AVATARS.michael} alt="" className="size-6 rounded-full object-cover" />
          <p className="text-caption-1-medium opacity-80">Narrated by Michael Ekström</p>
        </div>
        <ol className="mt-4 flex gap-1" aria-label="Episode 3 of 6">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className={cx("h-1 flex-1 rounded-full", i < 2 ? "bg-text-white" : i === 2 ? "bg-text-white/60" : "bg-text-white/25")} />
          ))}
        </ol>
        <Button className="mt-4 w-full" leadingIcon={RiPlayFill}>Resume · 34 min left</Button>
      </div>
    </FxCard>
  );
}

/* 09 — Popcorn combo. Arcs + squash: the bucket grows on a spring when you size up,
   and every add fires kernels out on parabolic arcs. */
const SIZES = [
  { id: "S", label: "Small", price: 5.5, scale: 0.8 },
  { id: "M", label: "Medium", price: 7, scale: 0.9 },
  { id: "L", label: "Large", price: 8.5, scale: 1 },
];
const KERNELS = [
  { dx: -70, dy: -90 }, { dx: -40, dy: -120 }, { dx: -10, dy: -140 }, { dx: 25, dy: -125 },
  { dx: 55, dy: -100 }, { dx: 80, dy: -70 }, { dx: -85, dy: -50 }, { dx: 10, dy: -105 },
];

export function PopcornCombo() {
  const [size, setSize] = useState(1);
  const [adds, setAdds] = useState(0);
  const s = SIZES[size];
  return (
    <FxCard label="Popcorn combo" className="flex flex-col p-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <div className="ent-bucket absolute inset-0" style={{ transform: `scale(${s.scale})` }}>
          <Photo src={ENT.popcorn} alt="A striped bucket overflowing with popcorn" className="rounded-2xl" />
        </div>
        <div key={adds} className="pointer-events-none absolute start-1/2 top-1/2" aria-hidden>
          {adds > 0 && KERNELS.map((k, i) => (
            <i key={i} className="ent-kernel" style={vars({ "--dx": `${k.dx}px`, "--dy": `${k.dy}px`, "--i": i })} />
          ))}
        </div>
        {adds > 0 && (
          <span key={`b${adds}`} className="ent-boing absolute end-3 top-3 grid size-8 place-items-center rounded-full bg-background-primary-default text-body-2-bold text-text-primary tabular-nums">{adds}</span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-headline-semibold text-text-primary">Salted butter popcorn</p>
          <p className="text-caption-1-medium text-text-tertiary">+ any fountain drink</p>
        </div>
        <p key={s.id} className="ent-drop text-title-3-bold text-text-primary tabular-nums">${s.price.toFixed(2)}</p>
      </div>
      <div className="mt-3 flex gap-2">
        <div role="radiogroup" aria-label="Size" className="flex flex-1 gap-1 rounded-xl bg-background-secondary-default p-1">
          {SIZES.map((opt, i) => (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={i === size}
              aria-label={opt.label}
              onClick={() => setSize(i)}
              className={cx("ent-press flex-1 rounded-lg py-1.5 text-body-2-semibold", FOCUS, i === size ? "bg-background-primary-default text-text-primary shadow-xs" : "text-text-secondary")}
            >
              {opt.id}
            </button>
          ))}
        </div>
        <Button leadingIcon={adds ? RiCheckLine : RiAddLine} onClick={() => setAdds((n) => n + 1)}>Add</Button>
      </div>
    </FxCard>
  );
}
