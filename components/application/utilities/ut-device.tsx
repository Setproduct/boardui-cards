"use client";

import { useEffect, useState } from "react";
import { RiBattery2ChargeLine } from "@/components/foundations/icons/remix/RiBattery2ChargeLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiFlashlightFill } from "@/components/foundations/icons/remix/RiFlashlightFill";
import { RiFlashlightLine } from "@/components/foundations/icons/remix/RiFlashlightLine";
import { RiKey2Line } from "@/components/foundations/icons/remix/RiKey2Line";
import { RiMapPin2Line } from "@/components/foundations/icons/remix/RiMapPin2Line";
import { RiSparkling2Line } from "@/components/foundations/icons/remix/RiSparkling2Line";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiVolumeUpLine } from "@/components/foundations/icons/remix/RiVolumeUpLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  Seg,
  Shot,
  Stat,
  bytes,
  tint,
  vars,
} from "@/components/application/utilities/ut-kit";
import { Img } from "@/components/foundations/image/img";

/* 01 · Cleanup hero · 21:9. Staging: one scan beam crosses a still photo;
   when it finishes, the headline and the storage bar change together. */
export function CleanupHero() {
  const [state, setState] = useState<"idle" | "scanning" | "done">("idle");
  useEffect(() => {
    if (state !== "scanning") return;
    const id = setTimeout(() => setState("done"), 2600);
    return () => clearTimeout(id);
  }, [state]);
  const used = state === "done" ? 227.6 : 240;
  return (
    <FxCard label="Phone cleanup" className="relative aspect-[4/5] sm:aspect-[21/9]">
      <Shot slug="phone-hero" className="ut-float" />
      <div className="fx-scrim-s absolute inset-0" />
      <div data-scanning={state === "scanning"} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <span className="ut-sweep" />
      </div>
      <div className="relative flex h-full max-w-lg flex-col justify-end gap-4 p-6 sm:p-8">
        <Eyebrow className="text-text-white/70">Cleaner · 256 GB phone</Eyebrow>
        <h3 className="text-title-1-semibold text-balance text-text-white sm:text-display-4-semibold" aria-live="polite">
          {state === "done" ? "12.4 GB back. Breathe." : state === "scanning" ? "Looking for clutter…" : "Your phone is 94% full"}
        </h3>
        <div>
          <div className="h-2 overflow-hidden rounded-full bg-text-white/20">
            <div className="h-full rounded-full bg-text-white transition-[width] duration-1000 [transition-timing-function:var(--fx-spring)]" style={{ width: `${(used / 256) * 100}%` }} />
          </div>
          <p className="mt-2 text-caption-1-medium text-text-white/70 tabular-nums">{used.toFixed(1)} of 256 GB used</p>
        </div>
        <div className="flex items-center gap-3">
          <Button leadingIcon={state === "done" ? RiCheckLine : RiSparkling2Line} disabled={state === "scanning"} onClick={() => setState(state === "done" ? "idle" : "scanning")}>
            {state === "done" ? "Scan again" : state === "scanning" ? "Scanning" : "Free up space"}
          </Button>
          <span className="text-caption-1-medium text-text-white/70">Nothing is deleted without asking</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 02 · Storage breakdown. Overlapping action: the stacked bar grows segment
   by segment; cleaned rows fade out one after another, never all at once. */
const SPACE = [
  { k: "Photos", gb: 84, tone: 1 },
  { k: "Apps", gb: 61, tone: 4 },
  { k: "Messages", gb: 38, tone: 3 },
  { k: "System", gb: 22, tone: 5 },
  { k: "Clutter", gb: 12.4, tone: 8 },
];
const JUNK = [
  { k: "App caches", d: "31 apps", gb: 4.2 },
  { k: "Duplicate photos", d: "212 shots", gb: 3.1 },
  { k: "Old downloads", d: "Older than 90 days", gb: 2.8 },
  { k: "Unused apps", d: "Not opened in 6 months", gb: 2.3 },
];
export function StorageBreakdown() {
  const [clean, setClean] = useState(false);
  return (
    <FxCard label="Storage breakdown" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <Eyebrow>Storage</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-primary tabular-nums">{clean ? "227.6" : "240.0"} <span className="text-body-medium text-text-tertiary">/ 256 GB</span></p>
        </div>
        <Chip color={clean ? "lime" : "yellow"} variant="caption">{clean ? "Healthy" : "Almost full"}</Chip>
      </div>
      <div className="mt-4 flex h-3 gap-0.5 overflow-hidden rounded-full bg-background-tertiary-default">
        {SPACE.map((s, i) => (
          <span
            key={s.k}
            className="fx-bar h-full first:rounded-s-full transition-[flex-grow] duration-700"
            style={{ flexGrow: s.k === "Clutter" && clean ? 0 : s.gb, background: `var(--color-chart-${s.tone})`, ...vars({ "--i": i }) }}
          />
        ))}
        <span className="h-full" style={{ flexGrow: clean ? 28.4 : 16 }} />
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1" role="list">
        {SPACE.map((s) => (
          <li key={s.k} className="flex items-center gap-1.5 text-caption-1-medium text-text-secondary">
            <span className="size-2 rounded-full" style={{ background: `var(--color-chart-${s.tone})` }} aria-hidden />
            {s.k}
          </li>
        ))}
      </ul>
      <ul data-clean={clean} className="mt-4 grid gap-1 border-t border-separator-border pt-3" role="list">
        {JUNK.map((j, i) => (
          <li key={j.k} className="ut-chip flex items-center gap-3 rounded-xl px-1 py-1.5" style={vars({ "--i": i })}>
            <span className="grid size-8 shrink-0 place-items-center rounded-lg text-caption-1-bold text-text-primary" style={tint(8, 30)} aria-hidden>{i + 1}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-body-2-semibold text-text-primary">{j.k}</span>
              <span className="block truncate text-caption-1-medium text-text-tertiary">{j.d}</span>
            </span>
            <span className={cx("text-body-2-semibold tabular-nums", clean ? "text-text-tertiary line-through" : "text-text-primary")}>{bytes(j.gb)}</span>
          </li>
        ))}
      </ul>
      <Button className="mt-4 w-full" variant={clean ? "secondary" : "primary"} onClick={() => setClean((c) => !c)}>
        {clean ? "Undo" : "Clean 12.4 GB"}
      </Button>
    </FxCard>
  );
}

/* 03 · Battery health · 4:5. Follow-through: the charge level lands on a
   spring and the surface keeps sloshing after the number has settled. */
export function BatteryHealth() {
  const [limit, setLimit] = useState<"80" | "100">("80");
  return (
    <FxCard label="Battery health and charge limit" className="relative aspect-[4/5]">
      {(play) => (
        <>
          <Shot slug="nightstand" />
          <div className="fx-scrim-b absolute inset-0" />
          <div className="relative flex h-full flex-col justify-between p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Eyebrow className="text-text-white/70">Overnight charging</Eyebrow>
                <p className="mt-1 text-title-2-semibold text-text-white">Full by 6:30</p>
              </div>
              <div className="relative h-28 w-14 shrink-0 rounded-2xl border-2 border-text-white/80 p-1" role="img" aria-label={`Charged to ${limit} percent`}>
                <span className="absolute -top-2 start-1/2 h-1.5 w-5 -translate-x-1/2 rounded-t-md bg-text-white/80 rtl:translate-x-1/2" aria-hidden />
                <div className="relative h-full overflow-hidden rounded-xl">
                  <div className="ut-liquid absolute inset-x-0 bottom-0 bg-chart-2 text-chart-2" style={{ height: play ? `${limit}%` : "0%" }}>
                    <span className="ut-slosh" aria-hidden />
                  </div>
                </div>
              </div>
            </div>
            <div className="fx-glass rounded-2xl p-4">
              <div className="grid grid-cols-3 gap-3">
                <Stat onPhoto label="Health" value={<CountUp to={92} play={play} />} unit="%" />
                <Stat onPhoto label="Cycles" value={<CountUp to={318} play={play} />} />
                <Stat onPhoto label="Temp" value="31" unit="°C" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-caption-1-medium text-text-white/80">Charge limit</span>
                <Seg label="Charge limit" value={limit} onChange={setLimit} options={[["80", "80%"], ["100", "100%"]] as const} />
              </div>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 04 · Fast charge · 3:2. Anticipation: the bolt crouches before each surge,
   and the cells fill one after another like a breath being drawn in. */
export function ChargeSpeed() {
  return (
    <FxCard label="Fast charging status" className="relative aspect-[3/2]">
      {(play) => (
        <>
          <Shot slug="charger-desk" />
          <div className="fx-scrim-b absolute inset-0" />
          <div className="relative flex h-full flex-col justify-end gap-3 p-5">
            <div className="flex items-end justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-chart-2 text-text-primary" aria-hidden>
                  <RiBattery2ChargeLine className="ut-bolt size-6" />
                </span>
                <div>
                  <p className="text-caption-1-medium text-text-white/70">Fast charging · 27 W</p>
                  <p className="text-title-2-semibold text-text-white tabular-nums"><CountUp to={64} play={play} />%</p>
                </div>
              </div>
              <p className="text-end text-caption-1-medium text-text-white/80">
                Full in <span className="text-body-semibold text-text-white">38 min</span>
              </p>
            </div>
            <div className="flex gap-1" aria-hidden>
              {Array.from({ length: 20 }, (_, i) => (
                <span key={i} className={cx("fx-bar-y h-4 flex-1 rounded-sm", i < 13 ? "bg-chart-2" : "bg-text-white/20")} style={vars({ "--i": i })} />
              ))}
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 05 · Duplicate photos · 1:1. Arcs: the burst fans around a pivot below the
   card, like a hand of cards — on hover, or when Review is pressed. */
const BURST = [
  { pos: "30% 50%", f: "brightness(0.9)" },
  { pos: "40% 50%", f: "none" },
  { pos: "50% 45%", f: "saturate(1.15)" },
  { pos: "60% 50%", f: "brightness(1.05)" },
];
export function DuplicatePhotos() {
  const [open, setOpen] = useState(false);
  const [best, setBest] = useState(2);
  return (
    <FxCard label="Duplicate photo review" className="flex aspect-square flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>Similar photos</Eyebrow>
          <p className="mt-1 text-headline-semibold text-text-primary">4 shots of one cliff</p>
        </div>
        <Chip color="cyan" variant="caption">18 MB</Chip>
      </div>
      <div data-open={open} className="ut-fan relative mt-2 w-full flex-1">
        {BURST.map((b, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Keep photo ${i + 1}`}
            aria-pressed={best === i}
            onClick={() => { setOpen(true); setBest(i); }}
            className={cx("absolute bottom-0 top-4 cursor-pointer overflow-hidden rounded-xl border-2 shadow-lg", FOCUS, best === i ? "border-accent-500" : "border-background-primary-default")}
            /* The fan rotates on a pivot below the card, so the frames overlap
               almost completely. Every photo still needs a reachable strip of
               its own, or the topmost frame takes all four presses. Each frame
               is 40% of the fan width, and its centre sits at
               50% + (i - 1.5) × 12%, so the group stays symmetric around the
               card's middle axis at every width. */
            style={vars({
              "--i": i,
              zIndex: i,
              width: "40%",
              insetInlineStart: `calc(30% + ${(i - 1.5) * 12}%)`,
              insetInlineEnd: "auto",
            })}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Img src="/photo/hero-cliff.webp" alt="" className="size-full object-cover" style={{ objectPosition: b.pos, filter: b.f }} />
            {best === i ? <RiStarFill className="absolute end-1.5 top-1.5 size-4 text-chart-8" aria-hidden /> : null}
          </button>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <Button variant="secondary" className="flex-1" onClick={() => setOpen((o) => !o)}>{open ? "Stack" : "Review"}</Button>
        <Button className="flex-1">Keep 1, delete 3</Button>
      </div>
    </FxCard>
  );
}

/* 06 · Flashlight · 3:4. Squash & stretch: the switch presses flat and springs
   back; the beam stutters on like a real LED before it holds. */
export function Flashlight() {
  const [on, setOn] = useState(false);
  const [level, setLevel] = useState(80);
  return (
    <FxCard label="Flashlight" className="relative aspect-[3/4]">
      <div data-on={on} className="absolute inset-0" style={vars({ "--level": level / 100 })}>
        <Shot slug="night-tent" className="ut-room" />
        <div className="absolute inset-0 transition-opacity duration-700" style={{ background: "rgb(0 0 0 / 0.55)", opacity: on ? 0.15 : 1 }} />
        <div className="ut-beam absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 45% at 50% 38%, rgb(255 244 214 / 0.75), transparent 70%)" }} aria-hidden />
      </div>
      <div className="relative flex h-full flex-col items-center justify-between p-5">
        <Eyebrow className="self-start text-text-white/70">Torch · {on ? `${level}%` : "Off"}</Eyebrow>
        <button
          type="button"
          aria-pressed={on}
          aria-label={on ? "Turn flashlight off" : "Turn flashlight on"}
          onClick={() => setOn((v) => !v)}
          className={cx("ut-press grid size-24 cursor-pointer place-items-center rounded-full border transition-colors duration-300", FOCUS, on ? "border-text-white bg-text-white text-text-primary shadow-[0_0_60px_rgb(255_240_200/0.7)]" : "fx-glass text-text-white")}
        >
          {on ? <RiFlashlightFill className="size-10" aria-hidden /> : <RiFlashlightLine className="size-10" aria-hidden />}
        </button>
        <div className="fx-glass w-full rounded-2xl p-3">
          <Slider aria-label="Brightness" thumbLabel="Brightness" value={level} onChange={(v) => setLevel(v as number)} minValue={10} maxValue={100} step={10} showTooltip={false} isDisabled={!on} />
        </div>
      </div>
    </FxCard>
  );
}

/* 07 · Find my keys · 9:16. Timing: radar rings leave at an even beat over
   the tag; "Play sound" rings the tag icon far harder than a real one would. */
export function FindKeys() {
  const [ringing, setRinging] = useState(false);
  useEffect(() => {
    if (!ringing) return;
    const id = setTimeout(() => setRinging(false), 1800);
    return () => clearTimeout(id);
  }, [ringing]);
  return (
    <FxCard label="Find my keys" className="relative aspect-[9/16]">
      <Shot slug="keys-sofa" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute start-[46%] top-[49%] size-16 -translate-x-1/2 -translate-y-1/2 text-text-white rtl:translate-x-1/2" aria-hidden>
        {[0, 1, 2].map((i) => <span key={i} className="ut-ping" style={vars({ "--i": i })} />)}
      </div>
      <div className="relative flex h-full flex-col justify-between p-5">
        <span className="fx-glass inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1.5 text-caption-1-semibold text-text-white">
          <span className="size-1.5 rounded-full bg-chart-2" aria-hidden /> Nearby · 2 min ago
        </span>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span data-ringing={ringing} className="ut-ring grid size-12 place-items-center rounded-2xl bg-text-white text-text-primary" aria-hidden>
              <RiKey2Line className="size-6" />
            </span>
            <div className="min-w-0">
              <p className="text-title-2-semibold text-text-white">House keys</p>
              <p className="flex items-center gap-1 text-caption-1-medium text-text-white/75"><RiMapPin2Line className="size-3.5" aria-hidden /> Living room · 1.2 m</p>
            </div>
          </div>
          <Button leadingIcon={RiVolumeUpLine} className="w-full" onClick={() => setRinging(true)}>
            {ringing ? "Ringing…" : "Play sound"}
          </Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 08 · App updates. Overlapping action: "Update all" starts every bar, but
   each starts a beat after the one above and lands with its own check. */
const APPS = [
  { k: "Notes", v: "6.2", mb: 48, tone: 8 },
  { k: "Maps", v: "12.1", mb: 212, tone: 7 },
  { k: "Bank", v: "4.18", mb: 96, tone: 4 },
  { k: "Photos", v: "3.0", mb: 154, tone: 3 },
];
export function AppUpdates() {
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  useEffect(() => {
    if (phase !== "run") return;
    const id = setTimeout(() => setPhase("done"), 2600);
    return () => clearTimeout(id);
  }, [phase]);
  const total = APPS.reduce((s, a) => s + a.mb, 0);
  return (
    <FxCard label="App updates" className="flex flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <Eyebrow>Updates</Eyebrow>
          <p className="mt-1 text-headline-semibold text-text-primary" aria-live="polite">{phase === "done" ? "Everything is up to date" : `${APPS.length} ready · ${total} MB`}</p>
        </div>
        <Button size="small" variant={phase === "done" ? "secondary" : "primary"} disabled={phase === "run"} onClick={() => setPhase(phase === "done" ? "idle" : "run")}>
          {phase === "done" ? "Reset" : "Update all"}
        </Button>
      </div>
      <ul className="fx-stagger mt-4 grid gap-3" role="list">
        {APPS.map((a, i) => (
          <li key={a.k} className="flex items-center gap-3" style={vars({ "--i": i })}>
            <span className="grid size-10 shrink-0 place-items-center rounded-xl text-body-semibold text-text-primary" style={tint(a.tone, 40)} aria-hidden>{a.k[0]}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-body-2-semibold text-text-primary">{a.k}</span>
                <span className="shrink-0 text-caption-1-medium text-text-tertiary tabular-nums">v{a.v} · {a.mb} MB</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-background-tertiary-default">
                <div
                  className="h-full rounded-full bg-accent-500"
                  style={{ width: phase === "idle" ? "0%" : "100%", transition: phase === "idle" ? "none" : `width ${900 + a.mb * 4}ms var(--fx-in-out) ${i * 220}ms` }}
                />
              </div>
            </div>
            <span className="grid size-6 shrink-0 place-items-center" aria-hidden>
              {phase === "done" ? <RiCheckLine key="ok" className="ut-pop size-5 text-status-lime-text" style={{ animationDelay: `${i * 90}ms` }} /> : null}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-caption-1-medium text-text-tertiary">Auto-update on Wi-Fi while charging</p>
    </FxCard>
  );
}

