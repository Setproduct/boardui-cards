"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiBikeLine } from "@/components/foundations/icons/remix/RiBikeLine";
import { RiChargingPile2Line } from "@/components/foundations/icons/remix/RiChargingPile2Line";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiDownloadCloud2Line } from "@/components/foundations/icons/remix/RiDownloadCloud2Line";
import { RiFlashlightFill } from "@/components/foundations/icons/remix/RiFlashlightFill";
import { RiGpsLine } from "@/components/foundations/icons/remix/RiGpsLine";
import { RiLockUnlockLine } from "@/components/foundations/icons/remix/RiLockUnlockLine";
import { RiParkingBoxLine } from "@/components/foundations/icons/remix/RiParkingBoxLine";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiSubtractLine } from "@/components/foundations/icons/remix/RiSubtractLine";
import { RiTrainLine } from "@/components/foundations/icons/remix/RiTrainLine";
import { RiUserLocationLine } from "@/components/foundations/icons/remix/RiUserLocationLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  HoldButton,
  MapBase,
  MeDot,
  Odometer,
  Shot,
  Stat,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/maps/mp-kit";
import { Img } from "@/components/foundations/image/img";

/* 15 · EV charging · 4:3. Timing: the battery fills in steady pulses — a
   charge is slow and even, so the motion is too; the bolt flickers once. */
export function EvCharging() {
  return (
    <FxCard label="EV charging session" className="relative aspect-[4/3]">
      {(play) => (
        <>
          <Shot slug="ev-charger" />
          <div className="lf-veil-b absolute inset-0" />
          <span className="fx-glass-solid absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">
            <span className="fx-pulse size-1.5 rounded-full bg-status-lime-text text-status-lime-text" />Charging · 150 kW
          </span>
          <div className="absolute inset-x-4 bottom-4">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-display-4-semibold text-text-primary tabular-nums">
                  <CountUp to={78} play={play} duration={1600} />%
                </p>
                <p className="text-body-2-medium text-text-secondary">Full by 14:52 · +312 km range</p>
              </div>
              <RiFlashlightFill className="mp-bolt size-8 text-chart-8-active" aria-hidden />
            </div>
            <div className="mt-3 flex h-3 gap-0.5 overflow-hidden rounded-full bg-background-tertiary-default p-0.5">
              {Array.from({ length: 20 }, (_, i) => (
                <span key={i} className={cx("flex-1 rounded-full", i < 16 ? "mp-cell bg-chart-2-active" : "")} style={vars({ "--i": i })} />
              ))}
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 16 · Bike share. Anticipation: hold to unlock — the fill commits slowly so
   nobody unlocks a bike by accident, then the lock icon pops. */
export function BikeShare() {
  const [unlocked, setUnlocked] = useState(false);
  return (
    <FxCard label="Bike share dock" className="flex flex-col">
      <div className="relative aspect-[4/3]">
        <Shot slug="city-bike" />
        <span className="fx-glass-solid absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">
          <RiBikeLine className="size-3.5" aria-hidden />Dock 214 · 2 min away
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="grid grid-cols-3 gap-3">
          <Stat label="E-bikes" value="7" />
          <Stat label="Classic" value="4" />
          <Stat label="Free docks" value="3" />
        </div>
        <p className="mt-3 text-caption-1-medium text-text-tertiary">€0.15 / min · first 10 min free with Pass</p>
        <div className="mt-4">
          {unlocked ? (
            <div className="fx-pop flex h-11 items-center justify-center gap-2 rounded-xl bg-status-lime-background text-body-semibold text-status-lime-text">
              <RiCheckLine className="size-5" aria-hidden />Bike 0482 unlocked
            </div>
          ) : (
            <HoldButton onDone={() => setUnlocked(true)} className="w-full gap-2" fillClassName="bg-chart-7-active">
              <span className="inline-flex items-center gap-2"><RiLockUnlockLine className="size-5" aria-hidden />Hold to unlock</span>
            </HoldButton>
          )}
        </div>
      </div>
    </FxCard>
  );
}

/* 17 · Parking meter · 1:1. Slow in / out on the ring; the stepper adds
   fifteen minutes and the ring eases to it, never jumps. */
export function ParkingMeter() {
  const [mins, setMins] = useState(45);
  const max = 120;
  const C = 2 * Math.PI * 52;
  return (
    <FxCard label="Parking session" className="flex aspect-square flex-col p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-accent-600 text-text-white"><RiParkingBoxLine className="size-5" aria-hidden /></span>
          <div>
            <p className="text-body-2-semibold text-text-primary">Zone 4A · Chiado</p>
            <p className="text-caption-1-medium text-text-tertiary">€1.60 / hour</p>
          </div>
        </div>
      </div>
      <div className="relative mx-auto my-auto grid size-40 place-items-center">
        <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="60" cy="60" r="52" fill="none" strokeWidth="9" className="stroke-background-tertiary-default" />
          <circle
            cx="60" cy="60" r="52" fill="none" strokeWidth="9" strokeLinecap="round"
            className="mp-ring stroke-accent-500"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - mins / max)}
          />
        </svg>
        <div className="text-center">
          <p className="text-title-1-semibold text-text-primary tabular-nums"><Odometer value={`${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, "0")}`} /></p>
          <p className="text-caption-1-medium text-text-tertiary">left · €{((mins / 60) * 1.6).toFixed(2)}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <IconButton icon={RiSubtractLine} aria-label="Remove 15 minutes" onClick={() => setMins((m) => Math.max(15, m - 15))} />
        <Button variant="primary" leadingIcon={RiAddLine} className="flex-1" onClick={() => setMins((m) => Math.min(max, m + 15))}>Extend 15 min</Button>
      </div>
    </FxCard>
  );
}

/* 18 · Departures · 16:9 split. Pose to pose: platform numbers flip like a
   split-flap board — each digit is a hard cut, staggered by a beat. */
const DEPS = [
  { time: "14:05", to: "Porto Campanhã", train: "AP 133", plat: "4", status: "On time" },
  { time: "14:22", to: "Coimbra-B", train: "IC 521", plat: "7", status: "+4 min" },
  { time: "14:40", to: "Faro", train: "AP 181", plat: "2", status: "On time" },
  { time: "15:10", to: "Braga", train: "AP 135", plat: "5", status: "Boarding soon" },
];
export function Departures() {
  // `grid-cols-1` keeps the implicit column at the card's width; the sm split
  // still takes over from 640px.
  return (
    <FxCard label="Train departures, Lisboa Oriente" className="grid flex-1 grid-cols-1 sm:grid-cols-[2fr_3fr]">
      <div className="relative min-h-44">
        <Shot slug="train-platform" />
        <span className="fx-glass-solid absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">
          <RiTrainLine className="size-3.5" aria-hidden />Lisboa Oriente
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <Eyebrow>Departures</Eyebrow>
          <span className="text-caption-1-medium text-text-tertiary tabular-nums">Updated 13:58</span>
        </div>
        <table className="mt-3 w-full text-start">
          <thead className="sr-only"><tr><th>Time</th><th>Destination</th><th>Platform</th><th>Status</th></tr></thead>
          <tbody>
            {DEPS.map((d, i) => (
              <tr key={d.train} className="border-b border-separator-border last:border-0">
                <td className="py-2.5 pe-3 text-body-semibold text-text-primary tabular-nums">{d.time}</td>
                <td className="min-w-0 py-2.5 pe-3">
                  <p className="truncate text-body-2-semibold text-text-primary">{d.to}</p>
                  <p className="text-caption-2-medium text-text-tertiary">{d.train}</p>
                </td>
                <td className="py-2.5 pe-3">
                  <span className="mp-flap inline-grid h-7 w-6 place-items-center rounded-md bg-button-primary text-body-2-bold text-text-white tabular-nums" style={vars({ "--i": i })}>{d.plat}</span>
                </td>
                <td className={cx("py-2.5 text-end text-caption-1-semibold", d.status.startsWith("+") ? "text-status-orange-text" : "text-status-lime-text")}>{d.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FxCard>
  );
}

/* 19 · Live location sharing. Secondary action: friends' halos breathe out of
   phase — three people, three heartbeats, one map. */
const FRIENDS = [
  { name: "Livia", src: AVATARS.livia, x: 26, y: 30, t: "Here now", d: "0s" },
  { name: "Aspen", src: AVATARS.aspen, x: 68, y: 44, t: "4 min away", d: "-0.7s" },
  { name: "Jaydon", src: AVATARS.jaydon, x: 46, y: 70, t: "12 min away", d: "-1.4s" },
];
export function FriendsLive() {
  return (
    <FxCard label="Friends sharing location" className="flex flex-col">
      <div className="relative aspect-[16/10]">
        <MapBase>
          <MeDot x={180} y={160} />
        </MapBase>
        {FRIENDS.map((f) => (
          <div key={f.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${f.x}%`, top: `${f.y}%` }}>
            <span className="mp-ping absolute inset-0 rounded-full bg-accent-500" style={{ animationDelay: f.d }} aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Img src={f.src} alt={f.name} className="relative size-10 rounded-full border-[3px] border-background-primary-default object-cover shadow-md" />
          </div>
        ))}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-headline-semibold text-text-primary">Friday dinner crew</p>
          <span className="text-caption-1-medium text-text-tertiary">Sharing until 23:00</span>
        </div>
        <ul className="mt-2 flex flex-col" role="list">
          {FRIENDS.map((f) => (
            <li key={f.name} className="flex items-center justify-between py-1.5">
              <span className="text-body-2-medium text-text-primary">{f.name}</span>
              <span className="text-caption-1-medium text-text-tertiary">{f.t}</span>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 20 · Offline maps. Follow-through: the progress bar overshoots its value
   and settles; the done check squashes as it lands. */
const REGIONS = [
  { name: "Lisbon & Sintra", mb: 412 },
  { name: "Algarve coast", mb: 286 },
  { name: "Porto & Douro", mb: 338 },
];
export function OfflineMaps() {
  const reduced = usePrefersReducedMotion();
  const [pct, setPct] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    if (reduced) { setPct(100); setRunning(false); return; }
    const id = setInterval(() => setPct((p) => {
      const n = Math.min(100, p + 4 + Math.random() * 6);
      if (n >= 100) setRunning(false);
      return n;
    }), 120);
    return () => clearInterval(id);
  }, [running, reduced]);
  const done = pct >= 100;
  return (
    <FxCard label="Offline maps" className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-background-secondary-default"><RiDownloadCloud2Line className="size-5 text-foreground-icon-primary" aria-hidden /></span>
        <div>
          <p className="text-headline-semibold text-text-primary">Offline maps</p>
          <p className="text-caption-1-medium text-text-tertiary">Navigate without signal</p>
        </div>
      </div>
      <ul className="mt-4 flex flex-col gap-2" role="list">
        {REGIONS.map((r, i) => {
          const live = i === 0;
          return (
            <li key={r.name} className="rounded-xl border border-border-button-default p-3">
              <div className="flex items-center justify-between">
                <span className="text-body-2-semibold text-text-primary">{r.name}</span>
                <span className="text-caption-1-medium text-text-tertiary tabular-nums">{live && running ? `${Math.round(pct)}%` : `${r.mb} MB`}</span>
              </div>
              {live ? (
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-background-tertiary-default">
                  <div className="h-full rounded-full bg-accent-500 transition-[width] duration-300 [transition-timing-function:var(--fx-spring)]" style={{ width: `${pct}%` }} />
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className="mt-4" aria-live="polite">
        {done ? (
          <div className="fx-pop flex h-9 items-center justify-center gap-2 rounded-2lg bg-status-lime-background text-body-medium text-status-lime-text">
            <RiCheckLine className="size-5" aria-hidden />Lisbon ready offline
          </div>
        ) : (
          <Button variant="primary" leadingIcon={RiDownloadCloud2Line} className="w-full" disabled={running} onClick={() => { setPct(0); setRunning(true); }}>
            {running ? "Downloading…" : "Download Lisbon · 412 MB"}
          </Button>
        )}
      </div>
    </FxCard>
  );
}

/* 21 · No GPS · edge state. Secondary action: a radar sweep keeps looking,
   so "no signal" reads as "still trying", not "broken". */
export function NoSignal() {
  const [tries, setTries] = useState(0);
  return (
    <FxCard label="Location unavailable" className="flex flex-col items-center p-6 text-center">
      <div className="relative grid size-32 place-items-center">
        <span className="absolute inset-0 rounded-full border border-border-button-default" />
        <span className="absolute inset-5 rounded-full border border-border-button-default" />
        <span className="absolute inset-10 rounded-full border border-border-button-default" />
        <span key={tries} className="mp-sweep absolute inset-0 rounded-full" aria-hidden />
        <span className="relative grid size-11 place-items-center rounded-full bg-background-secondary-default">
          <RiGpsLine className="size-5 text-foreground-icon-secondary" aria-hidden />
        </span>
      </div>
      <p className="mt-4 text-headline-semibold text-text-primary">Looking for your location</p>
      <p className="mt-1 max-w-[30ch] text-body-2-regular text-text-secondary">You might be underground or indoors. Your route is saved and resumes the moment GPS is back.</p>
      <div className="mt-5 flex w-full gap-2">
        <Button variant="secondary" leadingIcon={RiUserLocationLine} className="flex-1">Set manually</Button>
        <Button variant="primary" leadingIcon={RiRefreshLine} className="flex-1" onClick={() => setTries((t) => t + 1)}>Retry</Button>
      </div>
      <p className="mt-3 inline-flex items-center gap-1 text-caption-1-medium text-text-tertiary">
        <RiChargingPile2Line className="size-3.5" aria-hidden />Offline map active · Lisbon
      </p>
    </FxCard>
  );
}
