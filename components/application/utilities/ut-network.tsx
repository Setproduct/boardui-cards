"use client";

import { useEffect, useState } from "react";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiFileCopyLine } from "@/components/foundations/icons/remix/RiFileCopyLine";
import { RiGlobalLine } from "@/components/foundations/icons/remix/RiGlobalLine";
import { RiLockLine } from "@/components/foundations/icons/remix/RiLockLine";
import { RiQrScan2Line } from "@/components/foundations/icons/remix/RiQrScan2Line";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiRestaurantLine } from "@/components/foundations/icons/remix/RiRestaurantLine";
import { RiShieldCheckLine } from "@/components/foundations/icons/remix/RiShieldCheckLine";
import { RiShieldFlashLine } from "@/components/foundations/icons/remix/RiShieldFlashLine";
import { RiWifiLine } from "@/components/foundations/icons/remix/RiWifiLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Slider } from "@/components/base/slider/slider";
import { Switch } from "@/components/base/switch/switch";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  HoldButton,
  Media,
  Odometer,
  Ring,
  Shot,
  Stat,
  useCountdown,
  vars,
} from "@/components/application/utilities/ut-kit";

/* 09 · Speed test · 16:9. Anticipation: the needle winds back below zero
   before it shoots to the reading, then overshoots and settles. */
export function SpeedTest() {
  const [run, setRun] = useState(0);
  const [mbps, setMbps] = useState(0);
  useEffect(() => {
    if (!run) return;
    setMbps(0);
    const id = setTimeout(() => setMbps(run % 2 ? 487 : 512), 120);
    return () => clearTimeout(id);
  }, [run]);
  const angle = -120 + (Math.min(mbps, 1000) / 1000) * 240;
  return (
    <FxCard label="Internet speed test" className="relative aspect-[4/5] sm:aspect-video">
      <Shot slug="laptop-cafe" />
      <div className="absolute inset-0 bg-[linear-gradient(to_left,rgb(0_0_0/0.85),rgb(0_0_0/0.35)_70%,transparent)] rtl:bg-[linear-gradient(to_right,rgb(0_0_0/0.85),rgb(0_0_0/0.35)_70%,transparent)]" />
      <div className="relative flex h-full flex-col justify-end p-5 sm:ms-auto sm:w-1/2 sm:justify-center sm:p-8">
        <Eyebrow className="text-text-white/70">Airport Wi-Fi · Gate B12</Eyebrow>
        {/* Arc centred on 100,90, r 70, from -120° to +120°. */}
        <svg viewBox="0 0 200 150" className="mt-3 w-full max-w-64" aria-hidden>
          <path d="M 39.4 125 A 70 70 0 1 1 160.6 125" fill="none" strokeWidth="10" strokeLinecap="round" stroke="rgb(255 255 255 / 0.18)" />
          <path d="M 39.4 125 A 70 70 0 1 1 160.6 125" fill="none" strokeWidth="10" strokeLinecap="round" pathLength={1} className="stroke-chart-1" style={{ strokeDasharray: 1, strokeDashoffset: 1 - Math.min(mbps, 1000) / 1000, transition: "stroke-dashoffset 1600ms var(--ut-back)" }} />
          <g className="ut-needle" style={{ transform: `rotate(${mbps ? angle : -120}deg)`, transformOrigin: "100px 90px" }}>
            <line x1="100" y1="90" x2="100" y2="34" strokeWidth="3" strokeLinecap="round" stroke="white" />
          </g>
          <circle cx="100" cy="90" r="6" fill="white" />
        </svg>
        <p className="-mt-8 text-display-3-semibold text-text-white" aria-live="polite">
          <Odometer value={String(mbps).padStart(3, "0")} /> <span className="text-title-3-medium text-text-white/70">Mbps</span>
        </p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Stat onPhoto label="Upload" value={mbps ? "94" : "—"} unit="Mbps" />
          <Stat onPhoto label="Ping" value={mbps ? "12" : "—"} unit="ms" />
          <Stat onPhoto label="Jitter" value={mbps ? "3" : "—"} unit="ms" />
        </div>
        <Button className="mt-5 self-start" leadingIcon={RiRefreshLine} onClick={() => setRun((r) => r + 1)}>{run ? "Test again" : "Start test"}</Button>
      </div>
    </FxCard>
  );
}

/* 10 · Wi-Fi signal · 4:3. Secondary action: arcs pulse outward behind the
   reading; each room row gets its own strength, the weak one says why. */
const ROOMS = [
  { k: "Living room", db: -42, bars: 4 },
  { k: "Kitchen", db: -55, bars: 3 },
  { k: "Bedroom", db: -67, bars: 2 },
  { k: "Balcony", db: -79, bars: 1 },
];
export function WifiSignal() {
  return (
    <FxCard label="Wi-Fi signal by room" className="flex flex-col">
      <Media slug="router-shelf" ratio="4 / 3" className="max-h-44">
        <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-background-primary-default),transparent_70%)]" />
        <svg viewBox="0 0 48 36" className="absolute end-4 top-4 w-14 text-text-white drop-shadow" aria-hidden>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${24 - (i + 1) * 7} ${30 - (i + 1) * 6} Q 24 ${22 - (i + 1) * 10} ${24 + (i + 1) * 7} ${30 - (i + 1) * 6}`} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" className="ut-wave" style={vars({ "--i": i })} />
          ))}
          <circle cx="24" cy="31" r="3" fill="currentColor" />
        </svg>
      </Media>
      <div className="flex flex-col gap-3 px-5 pb-5">
        <div className="flex items-baseline justify-between">
          <p className="text-headline-semibold text-text-primary">Home-5G</p>
          <span className="text-caption-1-medium text-text-tertiary">Channel 36 · 80 MHz</span>
        </div>
        <ul className="fx-stagger grid gap-2" role="list">
          {ROOMS.map((r, i) => (
            <li key={r.k} className="flex items-center gap-3" style={vars({ "--i": i })}>
              <span className="flex h-4 items-end gap-0.5" aria-hidden>
                {[1, 2, 3, 4].map((b) => (
                  <span key={b} className={cx("w-1 rounded-sm", b <= r.bars ? (r.bars <= 1 ? "bg-status-rose-text" : "bg-chart-1") : "bg-background-tertiary-default")} style={{ height: `${b * 25}%` }} />
                ))}
              </span>
              <span className="flex-1 truncate text-body-2-medium text-text-primary">{r.k}</span>
              <span className="text-caption-1-medium text-text-tertiary tabular-nums" dir="ltr">{r.db} dBm</span>
            </li>
          ))}
        </ul>
        <p className="rounded-xl bg-background-secondary-default px-3 py-2 text-caption-1-medium text-text-secondary">Balcony is weak — a mesh point in the bedroom would cover it.</p>
      </div>
    </FxCard>
  );
}

/* 11 · VPN · 1:1. Anticipation: hold to connect — the fill is slow while you
   decide, the shield arrives with a spring and the location chip flips. */
export function VpnConnect() {
  const [on, setOn] = useState(false);
  return (
    <FxCard label="VPN connection" className="flex aspect-square flex-col justify-between overflow-hidden p-5">
      <div className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700" style={{ opacity: on ? 1 : 0, background: "radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--color-chart-7) 32%, transparent), transparent 62%)" }} aria-hidden />
      <div className="flex items-center justify-between">
        <Eyebrow>Private network</Eyebrow>
        <Chip color={on ? "lime" : "neutral"} variant="caption">{on ? "Protected" : "Exposed"}</Chip>
      </div>
      <div className="grid place-items-center">
        <span className="relative grid size-28 place-items-center text-chart-7">
          {on ? [0, 1].map((i) => <span key={i} className="ut-ping" style={vars({ "--i": i })} aria-hidden />) : null}
          <span className={cx("grid size-24 place-items-center rounded-full transition-all duration-500 [transition-timing-function:var(--fx-spring)]", on ? "scale-100 bg-chart-7 text-text-primary" : "scale-90 bg-background-secondary-default text-foreground-icon-tertiary")}>
            {on ? <RiShieldCheckLine className="size-11" aria-hidden /> : <RiShieldFlashLine className="size-11" aria-hidden />}
          </span>
        </span>
        <p className="mt-3 flex items-center gap-1.5 text-body-2-medium text-text-secondary" aria-live="polite">
          <RiGlobalLine className="size-4" aria-hidden />
          {on ? "Zürich, Switzerland · 18 ms" : "Your real IP is visible"}
        </p>
      </div>
      {on ? (
        <Button variant="secondary" className="w-full" onClick={() => setOn(false)}>Disconnect</Button>
      ) : (
        <HoldButton className="w-full" fillClassName="bg-chart-7" onDone={() => setOn(true)}>Hold to connect</HoldButton>
      )}
    </FxCard>
  );
}

/* 12 · Password generator. Squash & stretch: copy lands with a squashed
   check; the strength bar's segments stand up as the length grows. */
const CHARS = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*?";
function makePassword(length: number, seed: number) {
  let s = seed * 7919 + length;
  return Array.from({ length }, () => {
    s = (s * 9301 + 49297) % 233280;
    return CHARS[Math.floor((s / 233280) * CHARS.length)];
  }).join("");
}
export function PasswordGenerator() {
  const [length, setLength] = useState(18);
  const [seed, setSeed] = useState(1);
  const [copied, setCopied] = useState(0);
  const pw = makePassword(length, seed);
  const strength = length < 10 ? 1 : length < 14 ? 2 : length < 20 ? 3 : 4;
  const label = ["", "Weak", "Fair", "Strong", "Uncrackable"][strength];
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(0), 1600);
    return () => clearTimeout(id);
  }, [copied]);
  return (
    <FxCard label="Password generator" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Password generator</Eyebrow>
        <Button size="small" variant="ghost" iconOnly leadingIcon={RiRefreshLine} aria-label="Generate another" onClick={() => setSeed((s) => s + 1)} />
      </div>
      <div className="flex items-center gap-2 rounded-2xl bg-background-secondary-default p-3">
        <p dir="ltr" className="min-w-0 flex-1 break-all font-mono text-body-semibold text-text-primary">{pw}</p>
        <button
          type="button"
          aria-label="Copy password"
          onClick={() => { void navigator.clipboard?.writeText(pw); setCopied((c) => c + 1); }}
          className={cx("grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl bg-background-primary-default text-foreground-icon-primary", FOCUS)}
        >
          {copied ? <RiCheckLine key={copied} className="ut-pop size-5 text-status-lime-text" aria-hidden /> : <RiFileCopyLine className="size-5" aria-hidden />}
        </button>
      </div>
      <div>
        <div className="flex gap-1" aria-hidden>
          {[1, 2, 3, 4].map((s) => (
            <span key={s} className={cx("h-1.5 flex-1 rounded-full transition-colors duration-300", s <= strength ? (strength === 1 ? "bg-status-rose-text" : strength === 2 ? "bg-chart-8" : "bg-chart-2") : "bg-background-tertiary-default")} />
          ))}
        </div>
        <p className="mt-1.5 flex justify-between text-caption-1-medium text-text-tertiary">
          <span>{label}</span>
          <span className="tabular-nums">{length} characters</span>
        </p>
      </div>
      <Slider aria-label="Password length" thumbLabel="Length" value={length} onChange={(v) => setLength(v as number)} minValue={6} maxValue={32} step={1} showTooltip={false} />
      <p className="sr-only" aria-live="polite">{copied ? "Copied to clipboard" : ""}</p>
    </FxCard>
  );
}

/* 13 · QR scanner · 9:16. Slow in / out: the viewfinder breathes while it
   searches; on "found" it snaps tight and the result sheet rises on a spring. */
export function QrScanner() {
  const [found, setFound] = useState(false);
  useEffect(() => {
    if (found) return;
    const id = setTimeout(() => setFound(true), 3200);
    return () => clearTimeout(id);
  }, [found]);
  return (
    /* The phone-frame ratio fixed 510px of height while the finder and the result
       sheet together need 618px, so `.fx-card { overflow: hidden }` cut the sheet's
       "Café Lumière · Menu" line. The box now grows with its content; `min-h`
       keeps the portrait frame on a wide column. */
    <FxCard label="QR code scanner" className="relative flex min-h-[39rem] flex-col">
      <Shot slug="qr-table" />
      <div className="absolute inset-0 bg-[rgb(0_0_0/0.25)]" />
      <div data-found={found} className="relative flex flex-1 flex-col p-5">
        <span className="fx-glass inline-flex items-center gap-1.5 self-center rounded-full px-3 py-1.5 text-caption-1-semibold text-text-white">
          <RiQrScan2Line className="size-4" aria-hidden /> {found ? "Code found" : "Point at a code"}
        </span>
        <div className="relative mx-auto mt-[38%] aspect-square w-3/5" style={vars({ "--h": "100%" })}>
          <div className="ut-finder absolute inset-0" aria-hidden>
            {["start-0 top-0 border-s-4 border-t-4 rounded-ss-2xl", "end-0 top-0 border-e-4 border-t-4 rounded-se-2xl", "start-0 bottom-0 border-s-4 border-b-4 rounded-es-2xl", "end-0 bottom-0 border-e-4 border-b-4 rounded-ee-2xl"].map((c) => (
              <span key={c} className={cx("absolute size-10 border-text-white", c)} />
            ))}
          </div>
          <span className="ut-scanline absolute inset-x-3 top-0 h-0.5 rounded-full bg-chart-1 shadow-[0_0_12px_var(--color-chart-1)]" aria-hidden />
        </div>
        <div className="ut-sheet mt-auto rounded-2xl bg-background-primary-default p-4" aria-live="polite">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-background-secondary-default text-foreground-icon-primary" aria-hidden><RiRestaurantLine className="size-5" /></span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-semibold text-text-primary">Café Lumière · Menu</p>
              <p dir="ltr" className="truncate text-start text-caption-1-medium text-text-tertiary">lumiere.cafe/menu</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <Button size="small" variant="secondary" className="flex-1" onClick={() => setFound(false)}>Scan again</Button>
            <Button size="small" className="flex-1">Open</Button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 14 · Authenticator. Timing: the ring drains at real clock pace; at zero the
   code rolls over on the odometer, column by column. */
const ACCOUNTS = [
  { k: "GitHub", u: "alex@studio.dev", tone: 5 },
  { k: "Stripe", u: "billing@studio.dev", tone: 9 },
  { k: "Figma", u: "alex@studio.dev", tone: 3 },
];
const codeFor = (i: number, tick: number) => String((((i + 3) * 482_917 + tick * 739_391) % 1_000_000)).padStart(6, "0");
export function Authenticator() {
  const [tick, setTick] = useState(0);
  const left = useCountdown(30, true);
  useEffect(() => {
    if (left === 0) setTick((t) => t + 1);
  }, [left]);
  const secs = left === 0 ? 30 : left;
  return (
    <FxCard label="Two-factor authenticator codes" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Authenticator</Eyebrow>
        <span className="flex items-center gap-2 text-caption-1-medium text-text-tertiary tabular-nums">
          <Ring key={tick} pct={secs / 30} size={22} width={3} stroke={secs <= 5 ? "stroke-status-rose-text" : "stroke-chart-1"} />
          {secs}s
        </span>
      </div>
      <ul className="mt-3 grid divide-y divide-separator-border" role="list">
        {ACCOUNTS.map((a, i) => {
          const code = codeFor(i, tick);
          return (
            <li key={a.k} className="flex items-center gap-3 py-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl text-caption-1-bold text-text-primary" style={{ background: `color-mix(in srgb, var(--color-chart-${a.tone}) 35%, var(--color-background-primary-default))` }} aria-hidden>{a.k[0]}</span>
              <div className="min-w-0 flex-1">
                <p className="text-body-2-semibold text-text-primary">{a.k}</p>
                <p className="truncate text-caption-1-medium text-text-tertiary">{a.u}</p>
              </div>
              <p dir="ltr" className={cx("font-mono text-title-3-semibold tracking-wider transition-colors", secs <= 5 ? "text-status-rose-text" : "text-text-primary")}>
                <Odometer value={`${code.slice(0, 3)} ${code.slice(3)}`} />
              </p>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 15 · Data usage · 3:4. Follow-through: daily bars overshoot and settle;
   the cap line only draws in after the bars have landed. */
const DAYS = [1.1, 0.8, 2.4, 1.6, 0.6, 3.1, 2.2, 1.4, 0.9, 1.8, 2.7, 1.2, 0.7, 1.9];
export function DataUsage() {
  const [cap, setCap] = useState(true);
  const used = DAYS.reduce((a, b) => a + b, 0);
  const max = Math.max(...DAYS);
  return (
    <FxCard label="Mobile data usage this cycle" className="flex aspect-[3/4] flex-col p-5">
      {(play) => (
        <>
          <Eyebrow>Mobile data · day 14 of 30</Eyebrow>
          <p className="mt-2 text-display-4-semibold text-text-primary">
            <CountUp to={Math.round(used * 10)} play={play} format={(v) => (v / 10).toFixed(1)} />
            <span className="ms-1 text-title-3-medium text-text-tertiary">/ 30 GB</span>
          </p>
          <p className="text-caption-1-medium text-status-yellow-text">On pace to hit 49 GB — 19 over</p>
          <div className="relative mt-auto flex h-36 items-end gap-1 pt-4" aria-hidden>
            {DAYS.map((d, i) => (
              <span key={i} className={cx("fx-bar-y flex-1 rounded-t-md", d > 2.5 ? "bg-chart-3" : "bg-chart-4")} style={{ height: `${(d / max) * 100}%`, ...vars({ "--i": i }) }} />
            ))}
            <span className="fx-fade-late absolute inset-x-0 border-t-2 border-dashed border-status-rose-text" style={{ bottom: `${(2.5 / max) * 100}%` }} />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-separator-border pt-4">
            <span className="text-body-2-medium text-text-primary">Stop at 30 GB</span>
            <Switch isSelected={cap} onChange={setCap} aria-label="Stop data at 30 GB" />
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 16 · Trackers blocked. Exaggeration: the "blocked" stamp slams in at
   2.4× and settles crooked; counts roll up while the list stacks in. */
const TRACKERS = [
  { k: "adnet-sync", n: 412 },
  { k: "pixel.metrics", n: 288 },
  { k: "fp-collect", n: 131 },
];
export function TrackersBlocked() {
  return (
    <FxCard label="Trackers blocked this week" className="relative flex flex-col p-5">
      {(play) => (
        <>
          <div className="flex items-start justify-between gap-3">
            <div>
              <Eyebrow>This week</Eyebrow>
              <p className="mt-1 text-display-4-semibold text-text-primary"><CountUp to={1284} play={play} /></p>
              <p className="text-body-2-medium text-text-secondary">trackers stopped before they loaded</p>
            </div>
            <span className="ut-slam shrink-0 rounded-lg border-[3px] border-double border-status-rose-text px-2 py-1 text-caption-1-bold tracking-widest text-status-rose-text" aria-hidden>BLOCKED</span>
          </div>
          <ul className="fx-stagger mt-4 grid gap-2" role="list">
            {TRACKERS.map((t, i) => (
              <li key={t.k} className="flex items-center gap-3 rounded-xl bg-background-secondary-default px-3 py-2" style={vars({ "--i": i })}>
                <RiLockLine className="size-4 text-foreground-icon-tertiary" aria-hidden />
                <span dir="ltr" className="flex-1 truncate text-start font-mono text-caption-1-medium text-text-primary">{t.k}</span>
                <span className="text-caption-1-semibold text-text-secondary tabular-nums">{t.n}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-1.5 text-caption-1-medium text-text-tertiary"><RiWifiLine className="size-3.5" aria-hidden /> Saved 214 MB and about 9 minutes of loading</p>
        </>
      )}
    </FxCard>
  );
}
