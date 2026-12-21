"use client";

import { useEffect, useMemo, useState } from "react";
import { RiArrowLeftRightLine } from "@/components/foundations/icons/remix/RiArrowLeftRightLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCalendarLine } from "@/components/foundations/icons/remix/RiCalendarLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCupLine } from "@/components/foundations/icons/remix/RiCupLine";
import { RiFlightTakeoffLine } from "@/components/foundations/icons/remix/RiFlightTakeoffLine";
import { RiMapPin2Fill } from "@/components/foundations/icons/remix/RiMapPin2Fill";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiSuitcase3Fill } from "@/components/foundations/icons/remix/RiSuitcase3Fill";
import { RiUser3Line } from "@/components/foundations/icons/remix/RiUser3Line";
import { RiWalkLine } from "@/components/foundations/icons/remix/RiWalkLine";
import { RiWifiLine } from "@/components/foundations/icons/remix/RiWifiLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { cx } from "@/utils/cx";
import {
  Airport,
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  HoldButton,
  Media,
  Mover,
  Odometer,
  PlaneGlyph,
  Shot,
  Stat,
  price,
  seeded,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/travel/tr-kit";

/* 01 · Hero · 21:9. Staging + overlapping action: the headline letters rise
   one after another, the photo breathes, and the swap button spins a half
   turn on a spring so the two airports visibly trade places. */
const HEADLINE = "Above the weather.";
export function JetHero() {
  const [turns, setTurns] = useState(0);
  const flipped = turns % 2 === 1;
  const a = flipped ? { code: "ATH", city: "Athens" } : { code: "LIS", city: "Lisbon" };
  const b = flipped ? { code: "LIS", city: "Lisbon" } : { code: "ATH", city: "Athens" };
  return (
    <FxCard label="Flight search hero" className="relative aspect-[4/5] min-h-[25rem] sm:aspect-[21/9]">
      <Shot slug="jet-sunset" className="tr-drift" />
      <div className="fx-scrim-b absolute inset-0 sm:hidden" />
      <div className="fx-scrim-s absolute inset-0 hidden sm:block" />
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="max-w-lg">
          <Chip color="yellow" variant="caption">Golden hour fares · −30%</Chip>
          <h3 className="tr-letters mt-3 text-display-4-semibold text-text-white sm:text-display-2-semibold" aria-label={HEADLINE}>
            {HEADLINE.split("").map((ch, i) => (
              <span key={i} aria-hidden style={vars({ "--i": i })}>{ch === " " ? "\u00a0" : ch}</span>
            ))}
          </h3>
          <p className="mt-2 max-w-sm text-body-regular text-text-white/80">Sunset departures across Europe, with a window seat held for you at no extra cost.</p>
        </div>
        <div className="fx-glass flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3 px-2">
            <div key={a.code} className="fx-pop min-w-0 flex-1"><Airport code={a.code} city={a.city} onPhoto /></div>
            <button
              type="button"
              aria-label="Swap origin and destination"
              onClick={() => setTurns((t) => t + 1)}
              className={cx("grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-background-primary-default text-foreground-icon-primary transition-transform duration-500 [transition-timing-function:var(--fx-spring)]", FOCUS)}
              style={{ transform: `rotate(${turns * 180}deg)` }}
            >
              <RiArrowLeftRightLine className="size-5" aria-hidden />
            </button>
            <div key={b.code} className="fx-pop min-w-0 flex-1"><Airport code={b.code} city={b.city} align="end" onPhoto /></div>
          </div>
          <div className="hidden h-10 w-px bg-text-white/25 sm:block" />
          <div className="flex items-center gap-2 px-2 text-text-white">
            <RiCalendarLine className="size-5 opacity-80" aria-hidden />
            <div>
              <p className="text-caption-1-medium text-text-white/70">Depart</p>
              <p className="text-body-semibold">Fri, Jun 12</p>
            </div>
          </div>
          <Button variant="primary" trailingIcon={RiArrowRightLine} className="fx-cta">Search flights</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 02 · Departures board. Timing: every few seconds the top flight leaves and
   the whole board re-flips, each tile a beat after the one before it, so a
   row reads left to right like the real thing. */
const DEPARTURES = [
  { t: "09:40", to: "ATHENS", fl: "TP1214", gate: "B12", s: "Boarding" },
  { t: "09:55", to: "REYKJAVIK", fl: "FI451", gate: "C04", s: "On time" },
  { t: "10:10", to: "KYOTO", fl: "JL044", gate: "D21", s: "Delayed" },
  { t: "10:25", to: "MARRAKESH", fl: "AT971", gate: "A07", s: "On time" },
  { t: "10:40", to: "ZURICH", fl: "LX2087", gate: "B03", s: "On time" },
  { t: "10:55", to: "MALE", fl: "EK372", gate: "E11", s: "On time" },
  { t: "11:10", to: "NEW YORK", fl: "BA117", gate: "C09", s: "Gate open" },
  { t: "11:25", to: "SANTORINI", fl: "A3653", gate: "A02", s: "On time" },
] as const;
const STATUS_TONE: Record<string, "lime" | "yellow" | "rose" | "cyan"> = { Boarding: "lime", "On time": "cyan", Delayed: "rose", "Gate open": "yellow" };

function Flap({ text, className, tile = "w-3.5" }: { text: string; className?: string; tile?: string }) {
  return (
    <span className={cx("inline-flex gap-px", className)}>
      <span className="sr-only">{text}</span>
      {text.split("").map((ch, i) => (
        <span
          key={`${text}-${i}`}
          aria-hidden
          className={cx("tr-flap h-6 rounded-[3px] bg-background-primary-default text-body-2-semibold text-text-primary shadow-[inset_0_-1px_0_var(--color-separator-border)]", tile)}
          style={vars({ "--i": i })}
        >
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}

export function DeparturesBoard() {
  const reduced = usePrefersReducedMotion();
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setOffset((o) => (o + 1) % DEPARTURES.length), 3600);
    return () => clearInterval(id);
  }, [reduced]);
  const rows = Array.from({ length: 5 }, (_, i) => DEPARTURES[(offset + i) % DEPARTURES.length]!);
  return (
    <FxCard label="Departures board" className="flex flex-col bg-background-secondary-default p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <RiFlightTakeoffLine className="size-5 text-foreground-icon-primary" aria-hidden />
          <p className="text-headline-semibold text-text-primary">Departures</p>
        </div>
        <span className="text-caption-1-medium text-text-tertiary">Terminal 1 · live</span>
      </div>
      <div className="mt-4 overflow-hidden" aria-live="polite">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2 sm:grid-cols-[auto_1fr_auto_auto_auto]">
          <span className="text-caption-2-semibold uppercase text-text-tertiary">Time</span>
          <span className="text-caption-2-semibold uppercase text-text-tertiary">Destination</span>
          <span className="hidden text-caption-2-semibold uppercase text-text-tertiary sm:block">Flight</span>
          <span className="text-caption-2-semibold uppercase text-text-tertiary">Gate</span>
          <span className="hidden text-caption-2-semibold uppercase text-text-tertiary sm:block">Status</span>
          {rows.map((r) => (
            <div key={`${r.fl}-${offset}`} className="contents">
              <Flap text={r.t} />
              <Flap text={r.to.padEnd(9, " ")} className="min-w-0 overflow-hidden" />
              <Flap text={r.fl.padEnd(6, " ")} className="hidden sm:inline-flex" />
              <Flap text={r.gate} />
              <Chip color={STATUS_TONE[r.s] ?? "cyan"} variant="caption" className="hidden sm:inline-flex">{r.s}</Chip>
            </div>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 03 · Boarding pass · tear the stub. Anticipation: the stub lifts a hair
   before it tears and falls; the QR scan line keeps clock time. */
function Qr({ seed = 7 }: { seed?: number }) {
  const cells = useMemo(() => {
    const r = seeded(seed);
    const out: [number, number][] = [];
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      if (!finder && r() > 0.52) out.push([x, y]);
    }
    return out;
  }, [seed]);
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" className="fill-text-primary" />
      <rect x={x + 1} y={y + 1} width="5" height="5" className="fill-background-primary-default" />
      <rect x={x + 2} y={y + 2} width="3" height="3" className="fill-text-primary" />
    </g>
  );
  return (
    <svg viewBox="0 0 21 21" className="size-full" shapeRendering="crispEdges" aria-hidden>
      {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className="fill-text-primary" />)}
      {finder(0, 0)}{finder(14, 0)}{finder(0, 14)}
    </svg>
  );
}

export function BoardingPass() {
  const [torn, setTorn] = useState(false);
  return (
    <FxCard label="Boarding pass, Lisbon to Athens" className="flex flex-col">
      <div className="p-5 pb-4">
        <div className="flex items-center justify-between">
          <Eyebrow>Boarding pass · Zone 2</Eyebrow>
          <Chip color={torn ? "lime" : "cyan"} variant="caption">{torn ? "Boarded" : "Gate open"}</Chip>
        </div>
        <div className="mt-4 flex items-end justify-between gap-3">
          <Airport code="LIS" city="Lisbon · 09:40" />
          <div className="mb-3 flex flex-1 items-center gap-1 text-foreground-icon-tertiary" aria-hidden>
            <span className="h-px flex-1 border-t border-dashed border-border-button-hover" />
            <RiFlightTakeoffLine className="tr-hop size-5" />
            <span className="h-px flex-1 border-t border-dashed border-border-button-hover" />
          </div>
          <Airport code="ATH" city="Athens · 15:05" align="end" />
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2">
          <Stat label="Flight" value="TP1214" />
          <Stat label="Gate" value="B12" />
          <Stat label="Seat" value="14A" />
          <Stat label="Board" value="09:05" />
        </div>
      </div>
      <div className="relative">
        <div className="fx-ticket absolute inset-x-0 -top-2.5 h-5 bg-background-primary-default" style={vars({ "--notch": "50%" })} aria-hidden />
        <div className="mx-5 border-t border-dashed border-border-button-hover" />
      </div>
      <div className="relative min-h-36">
        {torn ? (
          <div className="fx-pop absolute inset-0 grid place-items-center p-5 text-center">
            <div>
              <span className="mx-auto grid size-10 place-items-center rounded-full bg-status-lime-background text-status-lime-text"><RiCheckLine className="size-5" aria-hidden /></span>
              <p className="mt-2 text-body-semibold text-text-primary">Enjoy the flight, Alex</p>
              <button type="button" onClick={() => setTorn(false)} className={cx("mt-1 cursor-pointer rounded-md text-caption-1-semibold text-text-secondary underline underline-offset-2", FOCUS)}>Reset pass</button>
            </div>
          </div>
        ) : null}
        <div data-torn={torn} className={cx("tr-stub flex items-center gap-4 p-5", torn && "pointer-events-none")}>
          <div className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-background-primary-default p-1.5 ring-1 ring-border-button-default">
            <Qr />
            <span className="tr-scan absolute inset-x-1 h-0.5 rounded-full bg-chart-2 shadow-[0_0_10px_var(--color-chart-2)]" aria-hidden />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-body-semibold text-text-primary">Alex Morgan</p>
            <p className="text-caption-1-medium text-text-tertiary">Economy · 1 cabin bag · Priority</p>
            <Button variant="secondary" size="small" className="mt-3" onClick={() => setTorn(true)}>Scan at gate</Button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 04 · Live flight · 16:9. Arcs: the plane rides a great-circle curve and
   stops where it actually is; the flown part of the route is drawn solid. */
const ROUTE = "M 360 150 Q 200 -40 40 150";
export function LiveFlight() {
  return (
    <FxCard label="Live flight BA117, London to New York" className="flex flex-col">
      {(play) => (
        <>
          <div className="flex items-start justify-between gap-3 p-5 pb-0">
            <div>
              <Eyebrow>BA117 · Boeing 777</Eyebrow>
              <p className="mt-1 text-title-3-semibold text-text-primary">London → New York</p>
            </div>
            <Chip color="lime" variant="caption" className="gap-1.5"><span className="tr-live size-1.5 rounded-full bg-status-lime-text" aria-hidden />In the air</Chip>
          </div>
          <div className="fx-dotgrid relative mx-5 mt-3 aspect-[16/7] overflow-hidden rounded-2xl bg-background-secondary-default">
            <svg viewBox="0 0 400 175" className="absolute inset-0 size-full" aria-hidden>
              <path d={ROUTE} fill="none" strokeWidth="2" strokeDasharray="3 5" className="tr-dash-flow stroke-text-tertiary" />
              <path d={ROUTE} fill="none" strokeWidth="3" strokeLinecap="round" pathLength={1} className="fx-draw stroke-chart-1" style={vars({ "--len": 1, "--to": 0.38 })} />
              <circle cx="360" cy="150" r="5" className="fill-chart-1" />
              <circle cx="40" cy="150" r="5" className="fill-background-primary-default stroke-text-primary" strokeWidth="2" />
              <Mover path={ROUTE} play={play} dur={2.2} to={0.62} delay={200}>
                <circle r="13" className="fill-background-primary-default" opacity="0.9" />
                <PlaneGlyph />
              </Mover>
            </svg>
            <span className="absolute bottom-2 end-3 text-caption-1-semibold text-text-secondary">LHR</span>
            <span className="absolute bottom-6 start-3 text-caption-1-semibold text-text-secondary">JFK</span>
          </div>
          <div className="grid grid-cols-3 gap-3 p-5">
            <Stat label="Altitude" value={<CountUp to={37000} play={play} />} unit="ft" />
            <Stat label="Ground speed" value={<CountUp to={912} play={play} />} unit="km/h" />
            <Stat label="Lands in" value="2h 41m" />
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 05 · Seat map. Squash & stretch: the picked seat takes the hit and springs
   back; exit rows cost more and say so before you tap. */
const TAKEN = new Set(["10B", "10C", "11A", "11E", "13D", "13F", "14C", "15A", "15B", "16E", "16F", "17C"]);
const EXIT_ROW = 12;
export function SeatPicker() {
  const [seat, setSeat] = useState("14A");
  const fee = (s: string) => (s.startsWith(`${EXIT_ROW}`) ? 35 : /[AF]$/.test(s) ? 18 : 12);
  return (
    <FxCard label="Choose a seat" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <div>
          <Eyebrow>TP1214 · Economy</Eyebrow>
          <p className="mt-1 text-headline-semibold text-text-primary">Pick your seat</p>
        </div>
        <div className="flex gap-3 text-caption-1-medium text-text-tertiary">
          <span className="flex items-center gap-1"><i className="size-2.5 rounded-sm bg-background-tertiary-default" />Taken</span>
          <span className="flex items-center gap-1"><i className="size-2.5 rounded-sm bg-status-yellow-background ring-1 ring-status-yellow-text" />Exit</span>
        </div>
      </div>
      <div className="mx-auto mt-4 rounded-t-[3rem] border-x border-t border-border-button-default px-4 pt-6 pb-2">
        <div className="grid grid-cols-[repeat(3,1.75rem)_1.25rem_repeat(3,1.75rem)] gap-1.5" role="group" aria-label="Seat map">
          {Array.from({ length: 8 }, (_, r) => r + 10).map((row) =>
            ["A", "B", "C", "", "D", "E", "F"].map((col) => {
              if (!col) return <span key={`${row}-aisle`} className="grid place-items-center text-caption-2-medium text-text-tertiary tabular-nums">{row}</span>;
              const id = `${row}${col}`;
              const taken = TAKEN.has(id);
              const picked = seat === id;
              const exit = row === EXIT_ROW;
              return (
                <button
                  key={id}
                  type="button"
                  disabled={taken}
                  aria-pressed={picked}
                  aria-label={`Seat ${id}${exit ? ", exit row" : ""}${taken ? ", taken" : ""}`}
                  onClick={() => setSeat(id)}
                  className={cx(
                    "tr-seat h-7 rounded-t-lg rounded-b-sm text-caption-2-semibold transition-colors duration-150",
                    FOCUS,
                    taken && "cursor-not-allowed bg-background-tertiary-default text-transparent",
                    !taken && !picked && (exit ? "cursor-pointer bg-status-yellow-background text-status-yellow-text" : "cursor-pointer bg-background-secondary-default text-text-secondary hover:bg-background-secondary-hover"),
                    picked && "bg-accent-500 text-text-white",
                  )}
                >
                  {col}
                </button>
              );
            }),
          )}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-background-secondary-default p-3 ps-4">
        <div>
          <p className="text-body-semibold text-text-primary">Seat {seat}{seat.startsWith(`${EXIT_ROW}`) ? " · extra legroom" : /[AF]$/.test(seat) ? " · window" : ""}</p>
          <p className="text-caption-1-medium text-text-tertiary tabular-nums">{price(fee(seat))} one way</p>
        </div>
        <Button variant="primary" size="small">Confirm</Button>
      </div>
    </FxCard>
  );
}

/* 06 · Window seat · 4:5. Timing: the photo holds still for a moment, then
   the captain's note slides in — late enough to feel like news. */
export function WindowSeat() {
  return (
    <FxCard label="Window seat view" className="relative aspect-[4/5]">
      <Shot slug="window-seat" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="tr-toast fx-glass absolute inset-x-3 top-3 flex items-center gap-3 rounded-2xl p-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-background-primary-default"><RiMapPin2Fill className="size-5 text-chart-3" aria-hidden /></span>
        <div className="min-w-0">
          <p className="text-caption-1-semibold text-text-white/70">From the flight deck · now</p>
          <p className="truncate text-body-2-semibold text-text-white">Mont Blanc on your left in 4 min</p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-white/70">Seat 14A · window</p>
        <p className="mt-1 text-title-2-semibold text-text-white">Worth the early check-in.</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Stat label="Altitude" value="11.2" unit="km" onPhoto />
          <Stat label="Outside" value="−54°" onPhoto />
          <Stat label="Over" value="Alps" onPhoto />
        </div>
      </div>
    </FxCard>
  );
}

/* 07 · Gate change. Exaggeration: the new gate shakes hard, once, and the
   old one is struck through a beat earlier so the eye reads the swap. */
export function GateChange() {
  const [replay, setReplay] = useState(0);
  return (
    <FxCard label="Gate change alert" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Chip color="orange" variant="caption">Gate change · 2 min ago</Chip>
        <button type="button" aria-label="Replay alert" onClick={() => setReplay((r) => r + 1)} className={cx("grid size-8 cursor-pointer place-items-center rounded-lg text-foreground-icon-tertiary hover:bg-background-secondary-default", FOCUS)}>
          <RiRefreshLine className="size-4" aria-hidden />
        </button>
      </div>
      <p className="mt-3 text-body-medium text-text-secondary">TP1214 to Athens now leaves from</p>
      <div key={replay} data-play="" className="mt-1 flex items-baseline gap-3">
        <span className="tr-old text-title-1-medium text-text-tertiary">B12</span>
        <RiArrowRightLine className="size-5 self-center text-foreground-icon-tertiary rtl:-scale-x-100" aria-hidden />
        <span className="tr-shake inline-block text-display-3-semibold text-text-primary">C4</span>
      </div>
      <div key={`map-${replay}`} data-play="" className="fx-dotgrid relative mt-4 h-24 rounded-xl bg-background-secondary-default">
        <svg viewBox="0 0 300 96" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          <path d="M 24 70 H 140 Q 160 70 160 50 V 40 Q 160 24 180 24 H 276" fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" className="stroke-text-tertiary" vectorEffect="non-scaling-stroke" />
          <path d="M 24 70 H 140 Q 160 70 160 50 V 40 Q 160 24 180 24 H 276" fill="none" strokeWidth="3" strokeLinecap="round" pathLength={1} className="fx-draw stroke-chart-5" style={vars({ "--len": 1, "--to": 0 })} />
        </svg>
        <span className="absolute bottom-3 start-3 rounded-md bg-background-primary-default px-1.5 py-0.5 text-caption-2-semibold text-text-tertiary">B12</span>
        <span className="absolute end-3 top-3 rounded-md bg-chart-5 px-1.5 py-0.5 text-caption-2-semibold text-text-white">C4</span>
      </div>
      <div className="mt-4 flex items-center gap-2 text-body-2-medium text-text-secondary">
        <RiWalkLine className="size-4 text-foreground-icon-secondary" aria-hidden />
        11 min walk · boarding 09:05
      </div>
    </FxCard>
  );
}

/* 08 · Upgrade bid · 3:2. Slow in / out: the chance meter eases toward the
   bid instead of snapping, so dragging feels weighted. */
export function UpgradeBid() {
  const [bid, setBid] = useState(220);
  const pct = (bid - 120) / (480 - 120);
  const chance = pct < 0.25 ? "Low" : pct < 0.5 ? "Fair" : pct < 0.8 ? "Good" : "Strong";
  return (
    <FxCard label="Bid for a business class upgrade" className="flex flex-col">
      <Media slug="business-seat" ratio="3 / 2">
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <Chip color="purple" variant="caption">Upgrade offer</Chip>
          <p className="mt-2 text-title-3-semibold text-text-white">Lie flat to Tokyo</p>
        </div>
      </Media>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-caption-1-medium text-text-tertiary">Your bid</p>
            <p className="text-title-1-semibold text-text-primary tabular-nums">{price(bid)}</p>
          </div>
          <div className="text-end">
            <p className="text-caption-1-medium text-text-tertiary">Chance</p>
            <p className="text-headline-semibold text-text-primary">{chance}</p>
          </div>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-background-tertiary-default" aria-hidden>
          <div className="h-full rounded-full bg-chart-4 transition-[width] duration-700 [transition-timing-function:var(--fx-in-out)]" style={{ width: `${12 + pct * 88}%` }} />
        </div>
        <Slider aria-label="Bid amount" thumbLabel="Bid" value={bid} onChange={(v) => setBid(v as number)} minValue={120} maxValue={480} step={10} showTooltip={false} />
        <Button variant="primary">Place bid</Button>
      </div>
    </FxCard>
  );
}

/* 09 · Baggage. Secondary action: the belt runs under everything while the
   bag rides in, pauses where you'd grab it, and rolls on. */
const BAG_STEPS = ["Checked in", "Loaded", "Landed", "On belt"];
export function BaggageTracker() {
  return (
    <FxCard label="Baggage tracker" className="flex flex-col p-5">
      <div className="flex items-start justify-between">
        <div>
          <Eyebrow>Bag 1 of 1 · 18.4 kg</Eyebrow>
          <p className="mt-1 text-headline-semibold text-text-primary">Your bag is on belt 7</p>
        </div>
        <span className="grid size-12 place-items-center rounded-2xl bg-status-lime-background text-title-3-semibold text-status-lime-text">7</span>
      </div>
      <div className="relative mt-5 h-16 overflow-hidden rounded-xl bg-background-secondary-default">
        <div className="absolute inset-x-0 bottom-3 h-3 rounded-full tr-belt" aria-hidden />
        <div className="tr-bag absolute bottom-6 start-0 w-1/4" style={vars({ "--stop": "150%" })} aria-hidden>
          <RiSuitcase3Fill className="mx-auto size-9 text-chart-3" />
        </div>
      </div>
      <ol className="fx-stagger mt-5 grid grid-cols-4 gap-2" role="list">
        {BAG_STEPS.map((s, i) => (
          <li key={s} style={vars({ "--i": i })} className="flex flex-col gap-1.5">
            <span className={cx("h-1 rounded-full", i < 3 ? "bg-chart-2" : "bg-chart-2/40")} />
            <span className={cx("text-caption-1-medium", i === 3 ? "text-text-primary" : "text-text-tertiary")}>{s}</span>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 10 · Fare calendar. Follow-through: bars overshoot and settle in a wave;
   the cheapest day is the only colour, and tapping a day re-stages it. */
const FARES = [182, 164, 210, 148, 96, 132, 188, 224, 176, 118, 102, 156, 198, 240];
export function FareCalendar() {
  const [pick, setPick] = useState(4);
  const max = Math.max(...FARES);
  const min = Math.min(...FARES);
  return (
    <FxCard label="Fare calendar, Lisbon to Reykjavik" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>LIS → KEF · June</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-primary tabular-nums">{price(FARES[pick]!)}</p>
          <p className="text-caption-1-medium text-text-tertiary">Jun {pick + 8} · round trip</p>
        </div>
        {FARES[pick] === min ? <Chip color="lime" variant="caption" className="tr-boing" key={pick}>Lowest this month</Chip> : null}
      </div>
      <div className="mt-5 flex h-32 items-end gap-1.5" role="radiogroup" aria-label="Departure day">
        {FARES.map((f, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={pick === i}
            aria-label={`June ${i + 8}, ${price(f)}`}
            onClick={() => setPick(i)}
            className={cx("group flex h-full flex-1 cursor-pointer flex-col justify-end rounded-md", FOCUS)}
          >
            <span
              className={cx(
                "fx-bar-y block w-full rounded-md transition-colors duration-200",
                pick === i ? "bg-accent-500" : f === min ? "bg-chart-2" : "bg-background-tertiary-default group-hover:bg-background-tertiary-hover",
              )}
              style={{ height: `${(f / max) * 100}%`, ...vars({ "--i": i }) }}
            />
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-caption-2-medium text-text-tertiary"><span>Jun 8</span><span>Jun 21</span></div>
    </FxCard>
  );
}

/* 12 · Lounge · 16:9. Anticipation: entry is a hold, the fill is slow and
   linear while you decide, the release snaps back. */
export function LoungeAccess() {
  const [inside, setInside] = useState(false);
  return (
    <FxCard label="Aurora Lounge access" className="relative aspect-[4/5] sm:aspect-video">
      <Shot slug="airport-terminal" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-end gap-4 p-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow className="text-text-white/70">Terminal 1 · Airside</Eyebrow>
          <p className="mt-1 text-title-2-semibold text-text-white">Aurora Lounge</p>
          <div className="mt-2 flex flex-wrap gap-3 text-body-2-medium text-text-white/80">
            <span className="flex items-center gap-1"><RiCupLine className="size-4" aria-hidden />Breakfast till 11</span>
            <span className="flex items-center gap-1"><RiWifiLine className="size-4" aria-hidden />Fast Wi-Fi</span>
            <span className="flex items-center gap-1"><RiUser3Line className="size-4" aria-hidden />Quiet now · 38%</span>
          </div>
        </div>
        <HoldButton onDone={() => setInside(true)} done="Welcome in" className="shrink-0" fillClassName="bg-chart-2">
          {inside ? "Pass on wallet" : "Hold to enter"}
        </HoldButton>
      </div>
    </FxCard>
  );
}

/* 11 · Check-in · 3:4. Timing: an odometer countdown that rolls each
   second — clock time is linear, but every digit lands on a spring. */
export function CheckInCountdown() {
  const reduced = usePrefersReducedMotion();
  const [left, setLeft] = useState(3 * 3600 + 12 * 60 + 40);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [reduced]);
  const hh = String(Math.floor(left / 3600)).padStart(2, "0");
  const mm = String(Math.floor((left % 3600) / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <FxCard label="Online check-in countdown" className="relative aspect-[3/4]">
      <Shot slug="traveler-gate" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5">
        <div>
          <Eyebrow className="text-text-white/70">Check-in opens in</Eyebrow>
          <p className="mt-1 text-display-3-semibold text-text-white" dir="ltr">
            <Odometer value={`${hh}:${mm}:${ss}`} />
          </p>
        </div>
        <div className="fx-glass flex items-center justify-between gap-3 rounded-2xl p-3 ps-4">
          <div className="min-w-0">
            <p className="truncate text-body-semibold text-text-white">NYC → Reykjavik</p>
            <p className="text-caption-1-medium text-text-white/70">FI614 · Tonight 20:35</p>
          </div>
          <Button variant="secondary" size="small">Remind me</Button>
        </div>
      </div>
    </FxCard>
  );
}
