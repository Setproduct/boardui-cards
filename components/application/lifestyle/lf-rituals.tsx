"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCupLine } from "@/components/foundations/icons/remix/RiCupLine";
import { RiFlowerLine } from "@/components/foundations/icons/remix/RiFlowerLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiQuillPenLine } from "@/components/foundations/icons/remix/RiQuillPenLine";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiSkipForwardFill } from "@/components/foundations/icons/remix/RiSkipForwardFill";
import { RiSunLine } from "@/components/foundations/icons/remix/RiSunLine";
import { RiWifiOffLine } from "@/components/foundations/icons/remix/RiWifiOffLine";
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
  img,
  Media,
  Shot,
  Stat,
  tint,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/lifestyle/lf-kit";
import { Img } from "@/components/foundations/image/img";

/* 46 · Pour-over · 4:5. A brew timer: drips fall with ease-in (gravity
   accelerates), steam rises, the ring fills in real time while brewing. */
export function PourOver() {
  const reduced = usePrefersReducedMotion();
  const total = 210;
  const [t, setT] = useState(0);
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setT((v) => Math.min(total, v + 1)), 1000);
    return () => clearInterval(id);
  }, [run]);
  useEffect(() => {
    if (t >= total) setRun(false);
  }, [t]);
  const phase = t < 30 ? "Bloom" : t < 150 ? "Slow pour" : t < total ? "Draw down" : "Ready";
  return (
    <FxCard label="Pour-over timer" className="relative aspect-[4/5]">
      <Shot slug="coffee-ritual" />
      <svg className="fx-steam pointer-events-none absolute" style={{ left: "44%", top: "12%", width: "12%", height: "26%" }} viewBox="0 0 40 100" aria-hidden>
        {[0, 1, 2].map((i) => <path key={i} d={`M${12 + i * 8} 96 C ${4 + i * 8} 70, ${24 + i * 8} 50, ${12 + i * 8} 20`} style={vars({ "--i": i })} />)}
      </svg>
      {run && !reduced ? (
        <div className="pointer-events-none absolute" style={{ left: "50%", top: "40%" }} aria-hidden>
          {[0, 1].map((i) => <span key={i} className="lf-drip absolute block h-2 w-1.5 rounded-full bg-chart-8" style={{ animationDelay: `${i * 600}ms` }} />)}
        </div>
      ) : null}
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid flex items-center gap-4 rounded-2xl p-4">
          <div className="relative grid size-16 shrink-0 place-items-center">
            <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="32" cy="32" r="28" fill="none" strokeWidth="5" className="stroke-chart-track" />
              <circle cx="32" cy="32" r="28" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-chart-8 transition-[stroke-dashoffset] duration-1000 ease-linear" strokeDasharray={176} strokeDashoffset={176 * (1 - t / total)} />
            </svg>
            <span className="text-body-2-semibold text-text-primary tabular-nums">{Math.floor(t / 60)}:{String(t % 60).padStart(2, "0")}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-caption-1-medium text-text-tertiary">Ethiopia · 15 g : 250 ml</p>
            <p className="text-headline-semibold text-text-primary" aria-live="polite">{phase}</p>
          </div>
          <IconButton icon={run ? RiPauseFill : t >= total ? RiRefreshLine : RiPlayFill} aria-label={run ? "Pause" : t >= total ? "Reset" : "Start brew"} onClick={() => (t >= total ? setT(0) : setRun((r) => !r))} />
        </div>
      </div>
    </FxCard>
  );
}

/* 47 · Pottery class · 4:3. The wheel icon spins under the booking —
   secondary action that sets the scene without stealing it. */
export function PotteryClass() {
  const [seats, setSeats] = useState(2);
  return (
    <FxCard label="Wheel-throwing class" className="flex flex-col">
      <Media slug="pottery" ratio="4/3">
        <div className="absolute end-4 top-4 grid size-11 place-items-center rounded-full bg-background-primary-default shadow-sm" aria-hidden>
          <svg viewBox="0 0 40 40" className="size-7">
            <g className="lf-wheel" style={vars({ "--d": "1.6s" })}>
              <circle cx="20" cy="20" r="16" fill="none" strokeWidth="3" className="stroke-chart-3" strokeDasharray="10 6" />
            </g>
            <circle cx="20" cy="20" r="5" className="fill-chart-3-active" />
          </svg>
        </div>
      </Media>
      <div className="flex flex-col gap-3 p-5">
        <div>
          <p className="text-title-3-semibold text-text-primary">Wheel-throwing for beginners</p>
          <p className="text-body-2-medium text-text-tertiary">Sat 10:00 · 3 h · clay &amp; firing included</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5" aria-label={`${seats} of 8 seats left`}>
            {Array.from({ length: 8 }, (_, i) => <span key={i} className={cx("size-2.5 rounded-full", i < 8 - seats ? "bg-chart-3" : "bg-background-tertiary-default")} />)}
            <span className="ms-1 text-caption-1-semibold text-status-rose-text">{seats} left</span>
          </div>
          <Button variant="primary" size="small" onClick={() => setSeats((s) => Math.max(0, s - 1))} disabled={seats === 0}>{seats === 0 ? "Full" : "Book · $65"}</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 48 · Bouquet builder · 3:4. Each stem you add pops in with a boing and
   the price ticks; the bouquet is a stack of tinted circles over the photo. */
const STEMS = [
  { k: "Peony", tone: 3, p: 6 },
  { k: "Ranunculus", tone: 8, p: 4 },
  { k: "Eucalyptus", tone: 7, p: 3 },
  { k: "Sweet pea", tone: 5, p: 3 },
];
export function BouquetBuilder() {
  const [picked, setPicked] = useState<number[]>([0, 0, 1, 2]);
  const price = picked.reduce((s, i) => s + STEMS[i]!.p, 12);
  return (
    <FxCard label="Build a bouquet" className="relative aspect-[3/4]">
      <Shot slug="flowers-market" />
      <div className="lf-veil-b absolute inset-0" />
      <div className="absolute inset-x-5 bottom-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <Eyebrow>Build a bouquet</Eyebrow>
            <p className="text-title-2-semibold text-text-primary tabular-nums">{picked.length} stems · ${price}</p>
          </div>
          <div className="flex -space-x-2" aria-hidden>
            {picked.slice(-6).map((s, i) => (
              <span key={`${i}-${picked.length}`} className={cx("size-7 rounded-full border-2 border-background-primary-default", i === Math.min(picked.length, 6) - 1 && "lf-boing")} style={tint(STEMS[s]!.tone, 70)} />
            ))}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {STEMS.map((s, i) => (
            <button key={s.k} type="button" onClick={() => setPicked((p) => [...p, i].slice(-12))}
              className={cx("fx-glass-solid flex cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-start transition-transform duration-150 active:scale-95", FOCUS)}>
              <span className="size-3 rounded-full" style={tint(s.tone, 80)} />
              <span className="flex-1 truncate text-body-2-semibold text-text-primary">{s.k}</span>
              <RiAddLine className="size-4 text-foreground-icon-secondary" aria-hidden />
            </button>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 49 · Record player · 1:1. Press play: the tonearm swings in (slow in /
   out), the record spins up, the EQ bars bounce off-beat. */
export function RecordPlayer() {
  const [on, setOn] = useState(false);
  return (
    <FxCard label="Now playing on vinyl" className="relative aspect-square">
      <Shot slug="vinyl" />
      <div className="lf-veil-t absolute inset-0" />
      <div className="relative flex items-start justify-between p-5">
        <div>
          <Eyebrow>Side A · Track 3</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Sunday Morning</p>
          <p className="text-body-2-medium text-text-secondary">The Velvet Underground</p>
        </div>
        <div className="relative size-20 shrink-0" aria-hidden>
          <div className="lf-record size-full rounded-full shadow-md" data-on={on} style={{ background: "repeating-radial-gradient(circle, var(--color-text-primary) 0 2px, color-mix(in srgb, var(--color-text-primary) 85%, var(--color-background-primary-default)) 2px 4px)" }}>
            <span className="absolute inset-[34%] rounded-full bg-chart-3" />
            <span className="absolute inset-[47%] rounded-full bg-background-primary-default" />
          </div>
          <span className="lf-arm absolute -end-2 -top-1 h-14 w-1 rounded-full bg-text-tertiary" data-on={on} />
        </div>
      </div>
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid flex items-center gap-3 rounded-2xl p-3">
          <IconButton icon={on ? RiPauseFill : RiPlayFill} aria-label={on ? "Pause" : "Play"} onClick={() => setOn((v) => !v)} />
          <div className="fx-wave flex h-6 flex-1 items-center gap-1 text-chart-3" data-paused={!on} aria-hidden>
            {Array.from({ length: 24 }, (_, i) => <span key={i} style={{ height: `${30 + ((i * 37) % 70)}%`, ...vars({ "--i": i }) }} />)}
          </div>
          <IconButton icon={RiSkipForwardFill} aria-label="Next track" />
        </div>
      </div>
    </FxCard>
  );
}

/* 50 · Garden · 16:9. Rain-or-sun watering plan; the bars for each bed grow
   from the soil up (fx-bar-y) — overlapping action across the week. */
const BEDS = [
  { k: "Lavender", v: [2, 0, 3, 0, 2, 0, 1] },
  { k: "Roses", v: [3, 1, 3, 2, 3, 1, 2] },
];
export function GardenPlan() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <FxCard label="Garden watering plan" className="grid md:grid-cols-[1.3fr_1fr]">
      <div className="relative min-h-56">
        <Shot slug="garden" />
        <div className="absolute start-4 top-4"><Chip color="lime" variant="caption">Rain on Thu</Chip></div>
      </div>
      <div className="flex flex-col gap-4 p-5">
        <div>
          <Eyebrow>Cottage garden</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">Water early, water deep</p>
        </div>
        {BEDS.map((b, bi) => (
          <div key={b.k}>
            <p className="text-body-2-semibold text-text-secondary">{b.k}</p>
            <div className="mt-1.5 flex h-14 items-end gap-1.5">
              {b.v.map((v, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <span className={cx("fx-bar-y w-full rounded-md", bi ? "bg-chart-3" : "bg-chart-5")} style={{ height: `${Math.max(4, v * 12)}px`, ...vars({ "--i": i + bi * 7 }) }} />
                  <span className="text-caption-2-medium text-text-tertiary">{days[i]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 51 · Dog walk · 4:5. Paw prints appear left-right like steps — timing
   that copies a gait — under today's walk stats. */
const PAWS = Array.from({ length: 6 }, (_, i) => ({ x: 12 + i * 14, y: i % 2 ? 18 : 2 }));
export function DogWalk() {
  return (
    <FxCard label="Walk with Biscuit" className="relative aspect-[4/5]">
      <Shot slug="dog-walk" />
      <div className="lf-veil-b absolute inset-0" />
      <div className="absolute inset-x-5 bottom-5">
        <div className="relative mb-3 h-8" aria-hidden>
          {PAWS.map((p, i) => (
            <svg key={i} viewBox="0 0 20 20" className="lf-paw absolute size-4 text-text-primary" style={{ insetInlineStart: `${p.x}%`, top: p.y, rotate: "90deg", ...vars({ "--i": i }) }}>
              <ellipse cx="10" cy="13" rx="5" ry="4" fill="currentColor" />
              <circle cx="4" cy="7" r="2" fill="currentColor" /><circle cx="8" cy="4" r="2" fill="currentColor" /><circle cx="12" cy="4" r="2" fill="currentColor" /><circle cx="16" cy="7" r="2" fill="currentColor" />
            </svg>
          ))}
        </div>
        <Eyebrow>Morning walk · Biscuit</Eyebrow>
        <p className="mt-1 text-title-2-semibold text-text-primary">Good boy, long loop.</p>
        <div className="mt-3 flex gap-5">
          <Stat label="Distance" value="3.8" unit="km" />
          <Stat label="Time" value="52" unit="min" />
          <Stat label="Sniffs" value="∞" />
        </div>
      </div>
    </FxCard>
  );
}

/* 52 · Journal prompt · 3:2. A caret blinks after the prompt; "new prompt"
   swaps the line with a pop — staging around a single sentence. */
const PROMPTS = [
  "What made today feel slower, in a good way?",
  "Which small thing are you looking forward to tomorrow?",
  "What would you keep if you could only keep ten things?",
];
export function JournalPrompt() {
  const [i, setI] = useState(0);
  return (
    <FxCard label="Journal prompt" className="grid sm:grid-cols-[1fr_1.2fr]">
      <div className="relative min-h-44">
        <Shot slug="journal" />
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <Eyebrow>Evening pages · day 41</Eyebrow>
          <RiQuillPenLine className="size-4 text-foreground-icon-tertiary" aria-hidden />
        </div>
        <p key={i} className="fx-pop fx-caret text-title-3-medium text-text-primary">{PROMPTS[i]}</p>
        <div className="mt-auto flex gap-2">
          <Button variant="primary" size="small" leadingIcon={RiQuillPenLine}>Write</Button>
          <Button variant="ghost" size="small" leadingIcon={RiRefreshLine} onClick={() => setI((v) => (v + 1) % PROMPTS.length)}>New prompt</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 53 · Supper club · 21:9. A long table, four seats around a ticket; the
   guest faces fan out on hover (arcs). */
export function SupperClub() {
  return (
    <FxCard label="Midsummer supper club" className="fx-fan-host relative aspect-[4/5] sm:aspect-[21/9]">
      <Shot slug="dinner-table" className="lf-drift" />
      <div className="lf-veil-s absolute inset-0 max-sm:hidden" />
      <div className="lf-veil-b absolute inset-0 sm:hidden" />
      <div className="relative flex h-full max-w-md flex-col justify-end gap-3 p-6 sm:justify-center sm:p-10">
        <Eyebrow>Supper club · Jun 21 · 19:30</Eyebrow>
        <p className="text-title-1-semibold text-text-primary sm:text-display-4-semibold">Midsummer,<br />at one long table.</p>
        <p className="text-body-regular text-text-secondary">Five courses from the garden, natural wine, twenty-four strangers.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="primary" trailingIcon={RiArrowRightLine} className="fx-cta">Reserve · $78</Button>
          <div className="flex items-center gap-2">
            <Faces people={[AVATARS.michael, AVATARS.livia, AVATARS.jaydon, AVATARS.ann]} />
            <span className="text-body-2-medium text-text-secondary">6 seats left</span>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 54 · Bike & market · 9:16. A wheel spins at the bottom of a tall story
   while the list of stops stays still (secondary action). */
export function BikeMarket() {
  return (
    <FxCard label="Saturday market by bike" className="relative aspect-[9/16] max-h-[38rem]">
      <Shot slug="bike-basket" />
      <div className="lf-veil-t absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div>
          <Eyebrow>Saturday · 09:00</Eyebrow>
          <p className="mt-1 text-title-1-semibold text-text-primary">Market loop<br />by bike</p>
        </div>
        <div className="fx-glass-solid rounded-2xl p-4">
          <ul className="flex flex-col gap-2" role="list">
            {[["Bakery", "sourdough"], ["Florist", "peonies"], ["Cheese", "comté"]].map(([k, v]) => (
              <li key={k} className="flex items-center justify-between text-body-2-medium">
                <span className="text-text-primary">{k}</span><span className="text-text-tertiary">{v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center gap-3 border-t border-separator-border pt-3">
            <svg viewBox="0 0 32 32" className="size-8 text-chart-1-active" aria-hidden>
              <g className="lf-wheel" style={vars({ "--d": "1.2s" })}>
                <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2.5" />
                {[0, 45, 90, 135].map((a) => <line key={a} x1="16" y1="4" x2="16" y2="28" stroke="currentColor" strokeWidth="1.2" transform={`rotate(${a} 16 16)`} />)}
              </g>
            </svg>
            <span className="text-body-2-semibold text-text-primary">6.4 km · 28 min</span>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 55 · Gratitude jar. Each "add" drops a note in — it falls with ease-in,
   squashes on the pile, and the jar count rolls. */
export function GratitudeJar() {
  const [notes, setNotes] = useState(7);
  const [drop, setDrop] = useState(0);
  return (
    <FxCard label="Gratitude jar" className="flex flex-col items-center p-5 text-center">
      <Eyebrow className="self-start">Gratitude jar</Eyebrow>
      <div className="relative my-3 h-36 w-28">
        <div className="absolute inset-x-3 top-0 h-3 rounded-sm bg-chart-8/60" />
        <div className="absolute inset-x-0 bottom-0 top-2 overflow-hidden rounded-b-[2rem] rounded-t-xl border-2 border-border-button-hover bg-background-secondary-default/50">
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap-reverse content-start justify-center gap-0.5 p-2">
            {Array.from({ length: Math.min(notes, 24) }, (_, i) => (
              <span key={i} className="h-3 w-5 rounded-sm" style={{ ...tint([3, 8, 7, 4, 5][i % 5]!, 60), rotate: `${((i * 23) % 30) - 15}deg` }} />
            ))}
          </div>
        </div>
        {drop ? <span key={drop} className="lf-drop absolute start-1/2 top-4 -ms-2.5 h-3 w-5 rounded-sm bg-chart-3" data-replay="" aria-hidden /> : null}
      </div>
      <p className="text-title-2-semibold text-text-primary tabular-nums" aria-live="polite">{notes} good things</p>
      <p className="text-body-2-medium text-text-tertiary">this month</p>
      <Button variant="secondary" size="small" className="mt-3" leadingIcon={RiAddLine} onClick={() => { setNotes((n) => n + 1); setDrop((d) => d + 1); }}>Add one</Button>
    </FxCard>
  );
}

/* 56 · Photo memories. Polaroids fan out on hover from a shared pivot
   (arcs), each a beat after the last (overlapping action). */
const POLAROIDS = [
  { slug: "picnic", r: -14, c: "Picnic" },
  { slug: "coast-villa", r: -4, c: "Paros" },
  { slug: "cafe-terrace", r: 6, c: "Paris" },
  { slug: "cabin", r: 16, c: "Cabin" },
];
export function PhotoMemories() {
  return (
    <FxCard label="One year ago" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <div>
          <Eyebrow>Memories</Eyebrow>
          <p className="mt-1 text-title-3-semibold text-text-primary">One year ago this week</p>
        </div>
        <Chip color="soft" variant="caption">24 photos</Chip>
      </div>
      <div className="lf-fan relative mx-auto mt-4 h-44 w-full max-w-72">
        {POLAROIDS.map((p, i) => (
          <figure key={p.slug} className="absolute start-1/2 top-2 -ms-14 w-28 rounded-md bg-background-primary-default p-1.5 pb-5 shadow-md ring-1 ring-border-button-default" style={vars({ "--r": p.r, "--i": i })}>
            <Img src={img(p.slug)} alt="" className="aspect-square w-full rounded-sm object-cover" loading="lazy" />
            <figcaption className="absolute inset-x-0 bottom-0.5 text-center text-caption-2-medium text-text-secondary">{p.c}</figcaption>
          </figure>
        ))}
      </div>
    </FxCard>
  );
}

/* 57 · Empty state. A sun bounces on the horizon with real squash & stretch
   (its shadow answers) — an empty list should still have appeal. */
export function EmptyPlans() {
  return (
    <FxCard label="No plans yet" className="flex flex-col items-center p-6 text-center">
      <div className="relative mb-2 h-20 w-24" aria-hidden>
        <span className="lf-bounce absolute bottom-3 start-1/2 -ms-5 grid size-10 place-items-center rounded-full bg-chart-8">
          <RiSunLine className="size-5 text-text-primary" />
        </span>
        <span className="lf-bounce-shadow absolute bottom-1 start-1/2 -ms-6 h-1.5 w-12 rounded-[50%] bg-text-primary/15" />
        <span className="absolute inset-x-0 bottom-1 h-px bg-separator-border" />
      </div>
      <p className="text-title-3-semibold text-text-primary">Your weekend is wide open</p>
      <p className="mt-1 max-w-[30ch] text-body-2-medium text-text-tertiary">Save a café, a walk or a class and it lands here.</p>
      <Button variant="primary" size="small" className="mt-4" leadingIcon={RiAddLine}>Plan something</Button>
    </FxCard>
  );
}

/* 58 · Loading skeleton. The shimmer runs left-to-right at a gentle 1.4s;
   the layout matches the card it stands in for, so nothing jumps. */
export function LoadingSkeleton() {
  return (
    <FxCard label="Loading recommendations" className="flex flex-col gap-3 p-5" lift={false}>
      <div className="hl-skel aspect-[16/9] rounded-2xl" />
      <div className="hl-skel h-4 w-2/3 rounded-md" />
      <div className="hl-skel h-3 w-1/2 rounded-md" />
      <div className="mt-2 flex items-center gap-2">
        <div className="hl-skel size-8 rounded-full" />
        <div className="hl-skel h-3 w-24 rounded-md" />
        <div className="hl-skel ms-auto h-8 w-20 rounded-lg" />
      </div>
      <p className="sr-only" role="status">Loading recommendations…</p>
    </FxCard>
  );
}

/* 59 · Offline · saved for later. No motion — an error state should calm,
   not perform. The saved items still work, so it says so. */
export function OfflineSaved() {
  return (
    <FxCard label="Offline: saved places" className="flex flex-col p-5" lift={false}>
      <div className="flex items-center gap-3 rounded-2xl bg-background-secondary-default p-3">
        <span className="grid size-9 place-items-center rounded-xl bg-background-primary-default"><RiWifiOffLine className="size-4 text-foreground-icon-secondary" aria-hidden /></span>
        <div className="min-w-0">
          <p className="text-body-semibold text-text-primary">You're offline</p>
          <p className="text-caption-1-medium text-text-tertiary">Showing 3 places saved on this phone</p>
        </div>
      </div>
      <ul className="mt-3 flex flex-col divide-y divide-separator-border" role="list">
        {[
          { k: "Café de Flore", i: RiCupLine, s: "cafe-terrace" },
          { k: "Flower market", i: RiFlowerLine, s: "flowers-market" },
          { k: "Kolymbithres beach", i: RiSunLine, s: "beach-towel" },
        ].map((r) => (
          <li key={r.k} className="flex items-center gap-3 py-2.5">
            <Img src={img(r.s)} alt="" className="size-10 rounded-lg object-cover" loading="lazy" />
            <span className="flex-1 text-body-medium text-text-primary">{r.k}</span>
            <r.i className="size-4 text-foreground-icon-tertiary" aria-hidden />
          </li>
        ))}
      </ul>
      <Button variant="secondary" size="small" className="mt-2 self-start" leadingIcon={RiRefreshLine}>Try again</Button>
    </FxCard>
  );
}
