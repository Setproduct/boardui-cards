"use client";

import { useEffect, useRef, useState } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiMapPin2Line } from "@/components/foundations/icons/remix/RiMapPin2Line";
import { RiNotification3Fill } from "@/components/foundations/icons/remix/RiNotification3Fill";
import { RiNotification3Line } from "@/components/foundations/icons/remix/RiNotification3Line";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiUserAddLine } from "@/components/foundations/icons/remix/RiUserAddLine";
import { RiVerifiedBadgeFill } from "@/components/foundations/icons/remix/RiVerifiedBadgeFill";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  Bars,
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  GlassButton,
  HoldButton,
  Media,
  Odometer,
  Seg,
  Shot,
  tint,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/music/mu-kit";
import { Faces } from "@/components/application/gallery/fx-kit";

/* 01 · Tour hero · 21:9. Staging: one bright singer, everything else dark, and
   three stage beams sweeping at their own tempo so the eye lands on the title. */
export function TourHero() {
  return (
    <FxCard label="The Neon Hours world tour" className="relative aspect-[4/5] text-text-white sm:aspect-[21/9]">
      <Shot slug="hero-stage" className="mu-drift" />
      <div className="fx-scrim-s absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {[
          { x: "52%", tone: 3, d: "7s", r: -18 },
          { x: "66%", tone: 8, d: "9s", r: 10 },
          { x: "82%", tone: 5, d: "8s", r: 22 },
        ].map((b, i) => (
          <span key={i} className="mu-beam" style={vars({ "--x": b.x, "--tone": `var(--color-chart-${b.tone})`, "--d": b.d, "--r": `${b.r}deg`, "--i": i })} />
        ))}
      </div>
      <div className="relative flex h-full max-w-lg flex-col justify-end gap-4 p-6 sm:justify-center sm:p-10">
        <Eyebrow className="text-text-white/70">World tour · 2027 · 42 cities</Eyebrow>
        <h3 className="text-title-1-bold sm:text-display-4-bold">
          The Neon <span className="mu-glow">Hours</span>
        </h3>
        <p className="max-w-[40ch] text-body-regular text-text-white/80">
          Mira Vale takes the new record to arenas. Presale opens Friday for fans who pre-saved the album.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button trailingIcon={RiArrowRightLine} className="fx-cta">Get presale code</Button>
          <GlassButton icon={RiPlayFill}>Watch trailer</GlassButton>
        </div>
        <div className="flex items-center gap-2 text-caption-1-medium text-text-white/75">
          <Faces people={[AVATARS.ann, AVATARS.kianna, AVATARS.jaydon]} size="size-6" ring="ring-text-white/40" />
          18,204 fans going
        </div>
      </div>
    </FxCard>
  );
}

/* 02 · Artist profile · 4:5. Exaggeration: follow, and the hearts burst far
   further than any real button would; the follower count rolls one digit. */
export function ArtistProfile() {
  const [following, setFollowing] = useState(false);
  const [burst, setBurst] = useState(0);
  return (
    <FxCard label="Artist profile: Theo Rhodes" className="relative aspect-[4/5] text-text-white">
      {(play) => (
        <>
          <Shot slug="vocalist" />
          <div className="fx-scrim-b absolute inset-0" />
          <Chip color="purple" variant="caption" className="absolute start-4 top-4">#4 R&amp;B · global</Chip>
          <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3">
            <div>
              <p className="flex items-center gap-1.5 text-title-2-bold">
                Theo Rhodes <RiVerifiedBadgeFill className="size-5 text-accent-300" aria-label="Verified artist" />
              </p>
              <p className="text-body-2-medium text-text-white/75">
                <CountUp to={12_840_331} play={play} duration={1400} /> monthly listeners
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Button
                  variant={following ? "secondary" : "primary"}
                  leadingIcon={following ? RiCheckLine : RiUserAddLine}
                  aria-pressed={following}
                  onClick={() => {
                    setFollowing((f) => !f);
                    if (!following) setBurst((b) => b + 1);
                  }}
                >
                  {following ? "Following" : "Follow"}
                </Button>
                {burst > 0 && following ? (
                  <span key={burst} className="pointer-events-none absolute start-1/2 top-0" aria-hidden>
                    {[-34, -16, 0, 18, 36].map((dx, i) => (
                      <RiHeart3Fill key={i} className="mu-heart-pop absolute size-4 text-chart-3" style={vars({ "--dx": `${dx}px`, "--i": i })} />
                    ))}
                  </span>
                ) : null}
              </div>
              <GlassButton icon={RiPlayFill} label="Play top tracks" />
              <span className="ms-auto text-caption-1-medium text-text-white/75">
                <Odometer value={(2_481_309 + (following ? 1 : 0)).toLocaleString("en-US")} /> followers
              </span>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 03 · Chord of the day · 3:4. Follow-through: strum a chord and each string
   keeps ringing a beat after the one before, decaying to rest. */
const CHORDS: Record<string, number[]> = {
  C: [-1, 3, 2, 0, 1, 0],
  G: [3, 2, 0, 0, 0, 3],
  Am: [-1, 0, 2, 2, 1, 0],
  Em: [0, 2, 2, 0, 0, 0],
};
export function ChordLesson() {
  const [chord, setChord] = useState("G");
  const [strum, setStrum] = useState(0);
  const frets = CHORDS[chord]!;
  return (
    <FxCard label="Chord lesson" className="flex aspect-[3/4] min-h-[27rem] flex-col">
      <Media slug="guitarist" ratio="16/10" className="shrink-0">
        <Chip color="lime" variant="caption" className="absolute start-4 top-4">Lesson 3 of 12</Chip>
      </Media>
      <div className="flex flex-1 items-center gap-4 p-5">
        <svg viewBox="0 0 120 140" className="h-full max-h-40 w-auto shrink-0" role="img" aria-label={`${chord} chord diagram`}>
          <rect x="15" y="18" width="90" height="4" rx="1" className="fill-foreground-icon-primary" />
          {[1, 2, 3, 4].map((f) => <line key={f} x1="15" x2="105" y1={20 + f * 28} y2={20 + f * 28} strokeWidth="1.5" className="stroke-border-button-hover" />)}
          <g key={strum}>
            {frets.map((_, i) => (
              <line key={i} x1={15 + i * 18} x2={15 + i * 18} y1="20" y2="132" strokeWidth={2.4 - i * 0.3} className="mu-string stroke-foreground-icon-secondary" data-strum={strum ? "" : undefined} style={vars({ "--i": i })} />
            ))}
          </g>
          {frets.map((f, i) =>
            f === -1 ? (
              <text key={i} x={15 + i * 18} y="12" textAnchor="middle" className="fill-text-tertiary text-caption-2-semibold">×</text>
            ) : f === 0 ? (
              <circle key={i} cx={15 + i * 18} cy="9" r="3.5" fill="none" strokeWidth="1.5" className="stroke-text-tertiary" />
            ) : (
              <circle key={`${chord}-${i}`} cx={15 + i * 18} cy={20 + (f - 0.5) * 28} r="7" className="mu-dot fill-chart-2-active" style={vars({ "--i": i })} />
            ),
          )}
        </svg>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div>
            <Eyebrow>Chord of the day</Eyebrow>
            <p className="text-display-4-bold text-text-primary">{chord}</p>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {Object.keys(CHORDS).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === chord}
                onClick={() => {
                  setChord(c);
                  setStrum((s) => s + 1);
                }}
                className={cx(
                  "h-9 cursor-pointer rounded-lg text-body-2-semibold transition-[transform,background-color] duration-150 ease-out active:scale-95",
                  c === chord ? "bg-button-primary text-text-white" : "bg-background-secondary-default text-text-primary hover:bg-background-secondary-hover",
                  FOCUS,
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <Button variant="secondary" size="small" onClick={() => setStrum((s) => s + 1)}>Strum it</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 05 · Concert ticket · stub. Anticipation: hold to check in, the fill builds
   slowly, then the stub tears off along the perforation and drops. */
export function ConcertTicket() {
  const [torn, setTorn] = useState(false);
  return (
    <FxCard label="Ticket: Philharmonic Night" lift={false} className="mu-notch flex flex-col">
      <div className="flex gap-4 p-4">
        <div className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-2xl">
          <Shot slug="violinist" />
        </div>
        <div className="flex min-w-0 flex-col justify-between py-1">
          <div>
            <Eyebrow>Sat 14 Mar · 19:30</Eyebrow>
            <p className="mt-1 text-headline-semibold text-text-primary">Philharmonic Night: Sibelius &amp; Bruch</p>
            <p className="mt-0.5 flex items-center gap-1 text-body-2-medium text-text-tertiary">
              <RiMapPin2Line className="size-4" aria-hidden /> Konzerthaus, Grand Hall
            </p>
          </div>
          <div className="flex gap-5 text-caption-1-medium text-text-tertiary">
            {[["Door", "B"], ["Row", "F"], ["Seat", "12"]].map(([k, v]) => (
              <p key={k}>{k}<span className="block text-headline-semibold text-text-primary">{v}</span></p>
            ))}
          </div>
        </div>
      </div>
      <div className="mu-stub flex h-[5.5rem] items-center gap-4 border-t-2 border-dashed border-separator-border px-5" data-torn={torn}>
        <div className="grid shrink-0 grid-cols-6 gap-0.5" aria-hidden>
          {Array.from({ length: 36 }, (_, i) => (
            <span key={i} className={cx("size-1.5 rounded-[1px]", (i * 7 + (i >> 2)) % 3 ? "bg-text-primary" : "bg-transparent")} />
          ))}
        </div>
        {torn ? (
          <div className="flex flex-1 items-center justify-between gap-2" aria-live="polite">
            <p className="text-body-2-semibold text-text-primary">Checked in · enjoy the show</p>
            <Button variant="ghost" size="small" onClick={() => setTorn(false)}>Undo</Button>
          </div>
        ) : (
          <HoldButton className="flex-1" onDone={() => setTorn(true)}>Hold to check in</HoldButton>
        )}
      </div>
    </FxCard>
  );
}

/* 04 · Live DJ set · 9:16. Timing: the whole card breathes on the beat. Tap
   the tempo yourself and every pulse re-times to your hand. */
export function DjLive() {
  const [bpm, setBpm] = useState(128);
  const taps = useRef<number[]>([]);
  const tap = () => {
    const now = performance.now();
    const recent = [...taps.current.filter((t) => now - t < 2500), now].slice(-5);
    taps.current = recent;
    if (recent.length > 1) {
      const gap = (recent[recent.length - 1]! - recent[0]!) / (recent.length - 1);
      setBpm(Math.max(60, Math.min(200, Math.round(60000 / gap))));
    }
  };
  return (
    <FxCard label="Live DJ set" className="relative aspect-[9/16] text-text-white xl:aspect-auto xl:min-h-[36rem] xl:flex-1">
      <div className="absolute inset-0" style={vars({ "--beat": `${60 / bpm}s` })}>
        <Shot slug="dj-booth" />
        <div className="fx-scrim-b absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          {[0, 1, 2, 3].map((i) => <span key={i} className="mu-laser" style={vars({ "--i": i })} />)}
        </div>
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-button-danger px-2.5 py-1 text-caption-1-bold">
            <span className="fx-pulse size-1.5 rounded-full bg-text-white" aria-hidden /> LIVE
          </span>
          <span className="fx-glass rounded-full px-2.5 py-1 text-caption-1-semibold tabular-nums">3.2k watching</span>
        </div>
        <div className="absolute inset-x-5 bottom-5 flex flex-col gap-4">
          <div>
            <Eyebrow className="text-text-white/70">Warehouse sessions</Eyebrow>
            <p className="text-title-2-bold">OKTO b2b Saint Halo</p>
          </div>
          <div className="flex items-end justify-between gap-3">
            <p className="flex items-baseline gap-1.5">
              <span className="mu-beat inline-block text-display-3-bold tabular-nums">{bpm}</span>
              <span className="text-caption-1-semibold text-text-white/70">BPM</span>
            </p>
            <div className="flex gap-1 pb-3" aria-hidden>
              {[0, 1, 2, 3].map((i) => <span key={i} className="mu-tick size-2.5 rounded-full bg-text-white" style={vars({ "--i": i })} />)}
            </div>
          </div>
          <GlassButton onClick={tap} className="w-full">Tap the tempo</GlassButton>
        </div>
      </div>
    </FxCard>
  );
}

/* 07 · Jazz club · 21:9. Secondary action: pick a table and its candle starts
   to flicker while the booking total does the real work. */
const TABLES = [
  { id: 1, seats: 2, x: 14, y: 44, taken: false },
  { id: 2, seats: 4, x: 50, y: 48, taken: true },
  { id: 3, seats: 2, x: 86, y: 44, taken: false },
  { id: 4, seats: 4, x: 30, y: 78, taken: false },
  { id: 5, seats: 2, x: 66, y: 80, taken: true },
  { id: 6, seats: 2, x: 88, y: 80, taken: false },
];
export function JazzNight() {
  const [table, setTable] = useState(3);
  const t = TABLES.find((x) => x.id === table)!;
  return (
    <FxCard label="Jazz night table booking" className="relative aspect-[4/5] text-text-white sm:aspect-[21/9]">
      <Shot slug="jazz-club" />
      <div className="mu-scrim-e absolute inset-0" />
      <div className="relative ms-auto flex h-full w-full flex-col justify-end gap-4 p-6 sm:w-[46%] sm:justify-center sm:p-8">
        <div>
          <Eyebrow className="text-text-white/70">Tonight · 21:00 · The Blue Room</Eyebrow>
          <p className="mt-1 text-title-2-bold">Elias Moreno Quartet</p>
          <p className="text-body-2-medium text-text-white/75">Two sets of late-night standards. Dinner from 19:30.</p>
        </div>
        <div className="fx-glass relative h-36 rounded-2xl" role="radiogroup" aria-label="Choose a table">
          <span className="absolute inset-x-[30%] top-2 rounded-full bg-text-white/15 py-0.5 text-center text-caption-2-semibold uppercase tracking-wider">Stage</span>
          {TABLES.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={x.id === table}
              aria-label={`Table ${x.id}, ${x.seats} seats${x.taken ? ", taken" : ""}`}
              disabled={x.taken}
              onClick={() => setTable(x.id)}
              className={cx(
                "absolute grid -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border transition-[transform,background-color,border-color] duration-200 ease-out active:scale-90 disabled:cursor-not-allowed disabled:opacity-35",
                x.seats === 4 ? "size-10" : "size-8",
                x.id === table ? "border-chart-8 bg-chart-8/25" : "border-text-white/40 bg-text-white/10 hover:bg-text-white/20",
                FOCUS,
              )}
              style={{ left: `${x.x}%`, top: `${x.y}%` }}
            >
              {x.id === table ? <span className="mu-candle size-2 rounded-full bg-chart-8" aria-hidden /> : <span className="text-caption-2-semibold">{x.id}</span>}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-body-2-medium text-text-white/80">
            Table {t.id} · {t.seats} seats · <span className="text-text-white">${t.seats * 35} cover</span>
          </p>
          <Button size="small">Reserve</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 08 · Festival lineup · 16:9. Overlapping action: switch the day and the
   names arrive in a cascade, headliner first, small print last. */
const LINEUP = {
  fri: { head: "Mira Vale", mid: ["The Low Lamps", "OKTO", "Juniper Coast"], low: ["Saint Halo", "Velvet Era", "Paper Moons", "Kilo Kid", "Atlas Bloom"] },
  sat: { head: "Theo Rhodes", mid: ["Golden Static", "Rue Marlo", "Polar Sun"], low: ["Ivy Lanes", "Bramble", "Neon Tigers", "Halcyon", "Cass & Co"] },
  sun: { head: "The Driftwood Band", mid: ["Luna Park", "Ferro", "Sea of Hands"], low: ["Mellow Era", "Orchard", "Twin Kites", "Daybreak", "Lumen"] },
} as const;
type Day = keyof typeof LINEUP;
export function FestivalLineup() {
  const [day, setDay] = useState<Day>("fri");
  const l = LINEUP[day];
  let n = 0;
  return (
    <FxCard label="Summer Static festival lineup" className="relative aspect-[4/5] text-text-white sm:aspect-video">
      <Shot slug="festival" />
      <div className="fx-scrim-s absolute inset-0" />
      <div className="relative flex h-full max-w-md flex-col justify-between gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Eyebrow className="text-text-white/70">Summer Static · 18–20 Jul</Eyebrow>
            <p className="text-headline-semibold">Lisbon riverside</p>
          </div>
        </div>
        <div key={day} className="flex flex-col gap-1">
          <p className="mu-in text-title-1-bold uppercase" style={vars({ "--i": n++ })}>{l.head}</p>
          <p className="flex flex-wrap gap-x-3 text-headline-semibold">
            {l.mid.map((m) => <span key={m} className="mu-in" style={vars({ "--i": n++ })}>{m}</span>)}
          </p>
          <p className="flex flex-wrap gap-x-2.5 text-body-2-medium text-text-white/75">
            {l.low.map((m) => <span key={m} className="mu-in" style={vars({ "--i": n++ })}>{m}</span>)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Seg label="Festival day" value={day} onChange={setDay} options={[["fri", "Fri"], ["sat", "Sat"], ["sun", "Sun"]] as const} />
          <Button size="small">Day pass · €89</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 06 · Drum pads · split. Squash & stretch: every hit flattens the pad like a
   drum skin, then it rebounds tall before it settles. */
const PADS = [
  { k: "Kick", tone: 3 },
  { k: "Snare", tone: 8 },
  { k: "Hi-hat", tone: 4 },
  { k: "Crash", tone: 5 },
];
export function DrumPads() {
  const [hits, setHits] = useState([0, 0, 0, 0]);
  const total = hits.reduce((a, b) => a + b, 0);
  return (
    <FxCard label="Drum pads" className="grid sm:grid-cols-[1.1fr_1fr]">
      <Media slug="drummer" className="aspect-[16/10] min-w-0 sm:aspect-auto sm:h-full">
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-4 text-text-white">
          <p className="text-headline-semibold">Groove builder</p>
          <p className="text-body-2-medium text-text-white/75">Play along with Dex Rowe</p>
        </div>
      </Media>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <Eyebrow>Pads</Eyebrow>
          <span className="text-caption-1-semibold text-text-tertiary tabular-nums" aria-live="polite">{total} hits</span>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2.5">
          {PADS.map((p, i) => (
            <button
              key={p.k}
              type="button"
              onPointerDown={() => setHits((h) => h.map((v, j) => (j === i ? v + 1 : v)))}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setHits((h) => h.map((v, j) => (j === i ? v + 1 : v)));
                }
              }}
              className={cx("relative min-h-20 cursor-pointer overflow-hidden rounded-2xl text-start", FOCUS)}
              style={tint(p.tone, 34)}
            >
              <span key={hits[i]} className={cx("absolute inset-0 rounded-2xl", hits[i] ? "mu-hit" : "")} style={tint(p.tone, 70)} aria-hidden />
              <span className="relative flex h-full flex-col justify-between p-3">
                <span className="text-body-2-semibold text-text-primary">{p.k}</span>
                <span className="text-caption-1-medium text-text-secondary tabular-nums">{hits[i]}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 09 · Tip the busker · 4:3. Arcs: a coin never travels in a straight line —
   it rises, turns over and drops into the open case. */
export function BuskerTip() {
  const [coins, setCoins] = useState<{ id: number; v: number }[]>([]);
  const [total, setTotal] = useState(42);
  const id = useRef(0);
  const tip = (v: number) => {
    const c = { id: ++id.current, v };
    setCoins((cs) => [...cs, c]);
    setTimeout(() => {
      setCoins((cs) => cs.filter((x) => x.id !== c.id));
      setTotal((t) => t + v);
    }, 760);
  };
  return (
    <FxCard label="Tip a street musician" className="mu-cq relative aspect-[4/3]">
      <Shot slug="busker" />
      <div className="lf-veil-b absolute inset-0" />
      {coins.map((c) => (
        <span key={c.id} className="mu-coin-x pointer-events-none absolute" aria-hidden>
          <span className="mu-coin-y block size-6 rounded-full border-2 border-chart-8-active bg-chart-8 shadow-sm" />
        </span>
      ))}
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid flex flex-wrap items-center gap-3 rounded-2xl p-3">
          <div className="min-w-0 flex-1">
            <p className="text-body-2-semibold text-text-primary">Leo · Praça do Comércio</p>
            <p className="text-caption-1-medium text-text-tertiary" aria-live="polite">
              <span className="tabular-nums">${total}</span> from 31 listeners today
            </p>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 5].map((v) => (
              <Button key={v} variant="secondary" size="small" onClick={() => tip(v)}>${v}</Button>
            ))}
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 11 · Setlist · follow live. Timing: songs advance at the band's pace; the
   current row eases, finished rows dim, and the encore waits behind a rule. */
const SETLIST = [
  ["Static Bloom", "3:41"],
  ["Paper Planes Home", "4:12"],
  ["Low Tide", "3:28"],
  ["Neon Hours", "5:02"],
  ["Glasshouse", "3:55"],
  ["After the Rain", "4:30"],
  ["Golden", "3:47"],
  ["Last Train", "6:10"],
] as const;
export function Setlist() {
  const [live, setLive] = useState(true);
  const [at, setAt] = useState(2);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setAt((a) => (a + 1) % SETLIST.length), 3200);
    return () => clearInterval(t);
  }, [live]);
  return (
    <FxCard label="Tonight's setlist" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Setlist · O2 Arena</Eyebrow>
          <p className="text-headline-semibold text-text-primary">The Low Lamps</p>
        </div>
        <Button variant={live ? "primary" : "secondary"} size="small" aria-pressed={live} onClick={() => setLive((v) => !v)}>
          {live ? "Following" : "Follow live"}
        </Button>
      </div>
      <ol className="mt-3 flex flex-col">
        {SETLIST.map(([song, len], i) => (
          <li key={song}>
            {i === 6 ? <p className="my-1.5 flex items-center gap-2 text-caption-2-semibold uppercase tracking-wider text-text-tertiary"><span className="h-px flex-1 bg-separator-border" />Encore<span className="h-px flex-1 bg-separator-border" /></p> : null}
            <div className={cx("flex items-center gap-3 rounded-xl px-2.5 py-1.5 transition-colors duration-300 ease-out", i === at && "bg-accent-50")} aria-current={i === at ? "true" : undefined}>
              <span className="w-4 text-caption-1-semibold text-text-tertiary tabular-nums">
                {i < at ? <RiCheckLine className="size-4" aria-label="Played" /> : i + 1}
              </span>
              <span className={cx("flex-1 truncate text-body-2-semibold transition-colors duration-300", i < at ? "text-text-tertiary" : "text-text-primary")}>{song}</span>
              {i === at ? <Bars playing={live && !reduced} className="text-accent-500" /> : <span className="text-caption-1-medium text-text-tertiary tabular-nums">{len}</span>}
            </div>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 12 · Tour dates · list. Exaggeration: "Sold out" lands as an oversized
   stamp; the reminder bell rings hard enough to swing. */
const DATES = [
  { d: "14", m: "Mar", city: "Berlin", venue: "Uber Arena", state: "on" },
  { d: "16", m: "Mar", city: "Paris", venue: "Accor Arena", state: "sold" },
  { d: "19", m: "Mar", city: "London", venue: "The O2", state: "few" },
  { d: "22", m: "Mar", city: "Madrid", venue: "WiZink Center", state: "soon" },
] as const;
export function TourDates() {
  const [notify, setNotify] = useState(false);
  return (
    <FxCard label="Tour dates" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <div>
          <Eyebrow>Mira Vale · Europe</Eyebrow>
          <p className="text-headline-semibold text-text-primary">Tour dates</p>
        </div>
        <Chip color="soft" variant="caption">4 of 42</Chip>
      </div>
      <ul className="mt-3 flex flex-col divide-y divide-separator-border">
        {DATES.map((x) => (
          <li key={x.city} className="relative flex items-center gap-3 py-2.5">
            <span className="flex w-10 shrink-0 flex-col items-center rounded-lg bg-background-secondary-default py-1">
              <span className="text-caption-2-semibold uppercase text-text-tertiary">{x.m}</span>
              <span className="text-body-semibold text-text-primary tabular-nums">{x.d}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-body-2-semibold text-text-primary">{x.city}</span>
              <span className="block truncate text-caption-1-medium text-text-tertiary">{x.venue}</span>
            </span>
            {x.state === "on" ? <Button variant="secondary" size="small">Tickets</Button> : null}
            {x.state === "few" ? <Chip color="rose" variant="caption">Few left</Chip> : null}
            {x.state === "sold" ? (
              <span className="fx-stamp rounded-md border-2 border-text-error-primary px-1.5 py-0.5 text-caption-1-bold uppercase text-text-error-primary">Sold out</span>
            ) : null}
            {x.state === "soon" ? (
              <button
                type="button"
                aria-pressed={notify}
                aria-label="Remind me when tickets go on sale"
                onClick={() => setNotify((v) => !v)}
                className={cx("grid size-8 cursor-pointer place-items-center rounded-lg transition-colors duration-200", notify ? "bg-accent-50 text-accent-600" : "bg-background-secondary-default text-foreground-icon-secondary", FOCUS)}
              >
                {notify ? <RiNotification3Fill className="mu-ring size-4" aria-hidden /> : <RiNotification3Line className="size-4" aria-hidden />}
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 10 · Album drop · 1:1. Timing: the countdown is clock time, so digits roll
   on a fixed one-second beat — only the column that changes moves. */
export function AlbumDrop() {
  const [left, setLeft] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const target = Date.now() + (4 * 86400 + 12 * 3600 + 33 * 60 + 9) * 1000;
    const tick = () => setLeft(Math.max(0, Math.round((target - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const s = left ?? 0;
  const pad = (v: number) => String(v).padStart(2, "0");
  const units = [
    ["Days", Math.floor(s / 86400)],
    ["Hrs", Math.floor((s % 86400) / 3600)],
    ["Min", Math.floor((s % 3600) / 60)],
    ["Sec", s % 60],
  ] as const;
  return (
    <FxCard label="Album release countdown" className="relative aspect-square text-text-white">
      <Shot slug="album-c" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3">
        <div>
          <Eyebrow className="text-text-white/70">New album · Friday 00:00</Eyebrow>
          <p className="text-title-2-bold">Palm Static — Juniper Coast</p>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div className="flex gap-1" role="timer" aria-label="Time until release">
            {units.map(([k, v], i) => (
              <div key={k} className="flex items-start gap-1">
                {i ? <span className="text-title-1-bold text-text-white/50" aria-hidden>:</span> : null}
                <div className="flex flex-col items-center">
                  <Odometer value={pad(v)} className="text-title-1-bold" />
                  <span className="text-caption-2-semibold uppercase text-text-white/60">{k}</span>
                </div>
              </div>
            ))}
          </div>
          <Button variant={saved ? "secondary" : "primary"} size="small" leadingIcon={saved ? RiCheckLine : undefined} aria-pressed={saved} onClick={() => setSaved((v) => !v)}>
            {saved ? "Pre-saved" : "Pre-save"}
          </Button>
        </div>
      </div>
    </FxCard>
  );
}
