"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiBarChartBoxLine } from "@/components/foundations/icons/remix/RiBarChartBoxLine";
import { RiCalendarLine } from "@/components/foundations/icons/remix/RiCalendarLine";
import { RiCloudOffLine } from "@/components/foundations/icons/remix/RiCloudOffLine";
import { RiDownloadLine } from "@/components/foundations/icons/remix/RiDownloadLine";
import { RiDragMove2Line } from "@/components/foundations/icons/remix/RiDragMove2Line";
import { RiErrorWarningLine } from "@/components/foundations/icons/remix/RiErrorWarningLine";
import { RiFileChartLine } from "@/components/foundations/icons/remix/RiFileChartLine";
import { RiLockLine } from "@/components/foundations/icons/remix/RiLockLine";
import { RiMoonClearLine } from "@/components/foundations/icons/remix/RiMoonClearLine";
import { RiNotification3Line } from "@/components/foundations/icons/remix/RiNotification3Line";
import { RiPlugLine } from "@/components/foundations/icons/remix/RiPlugLine";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiShip2Line } from "@/components/foundations/icons/remix/RiShip2Line";
import { RiSparkling2Line } from "@/components/foundations/icons/remix/RiSparkling2Line";
import { RiSunLine } from "@/components/foundations/icons/remix/RiSunLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Delta,
  Eyebrow,
  FOCUS,
  Faces,
  FxCard,
  Head,
  Live,
  Media,
  Seg,
  Shot,
  chart,
  linePath,
  money,
  series,
  tint,
  useTick,
  vars,
} from "@/components/application/dashboard-cards/db-kit";
import { Img } from "@/components/foundations/image/img";

/* 91 · Port logistics · 21:9 hero. Slow in / out: the vessel glides along
   its lane and eases into berth; the ETA counter holds still. */
export function PortHero() {
  return (
    <FxCard label="Port of Rotterdam" className="relative aspect-[21/9] min-h-[18rem]">
      <div className="db-photo-dim absolute inset-0"><Shot slug="shipping-port" /></div>
      <div className="fx-scrim-s absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-6 text-text-white sm:p-8">
        <span className="db-chip inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-caption-1-semibold"><RiShip2Line className="size-4" aria-hidden />Logistics · Live</span>
        <div className="grid max-w-xl gap-4">
          <div>
            <p className="text-caption-1-medium text-text-white/75">Containers handled today</p>
            <p className="text-display-3-bold tabular-nums">38,412</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[["Vessels at berth", "14"], ["Avg. dwell", "2.8 days"], ["On-time", "93%"], ["CO₂/TEU", "−6%"]].map(([l, v]) => (
              <div key={l} className="fx-glass rounded-2xl px-3 py-2"><p className="text-caption-2-medium text-text-white/70">{l}</p><p className="text-body-semibold tabular-nums">{v}</p></div>
            ))}
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 92 · Welcome hero · gradient. Secondary action: the abstract ribbons
   drift slowly behind a static greeting. */
export function WelcomeHero() {
  const h = new Date().getHours();
  const greet = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  return (
    <FxCard label="Welcome" className="relative overflow-hidden">
      <div className="db-photo-dim absolute inset-0"><Shot slug="abstract-gradient" className="db-breathe" /></div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-background-primary-default)_10%,color-mix(in_srgb,var(--color-background-primary-default)_40%,transparent)_60%,transparent)]" />
      <div className="relative flex flex-col gap-5 p-6 sm:p-8">
        <div>
          <p className="text-caption-1-semibold text-text-tertiary" suppressHydrationWarning>{greet}, Mertcan</p>
          <p className="mt-1 max-w-md text-title-1-semibold text-text-primary text-balance">You have 3 things that need a look today.</p>
        </div>
        <ul className="fx-stagger grid max-w-md gap-2">
          {[["2 invoices overdue", "rose"], ["Q4 report ready to review", "blue"], ["New teammate joined", "lime"]].map(([l, c], i) => (
            <li key={l} className="flex items-center gap-2.5 rounded-xl fx-glass-solid px-3 py-2 text-body-2-medium text-text-primary" style={vars({ "--i": i })}>
              <Chip variant="caption" color={c as "rose"}>{i + 1}</Chip>{l}
              <RiArrowRightLine className="ms-auto size-4 text-foreground-icon-tertiary rtl:-scale-x-100" aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 93 · AI insight · typed. Timing: the sentence types at reading pace;
   the sparkle icon shimmers only while it types. */
export function AiInsight() {
  const text = "Revenue dipped 8% on Tuesday because checkout latency spiked to 2.1s in EU-West.";
  return (
    <FxCard label="AI insight" className="relative flex flex-col gap-4 overflow-hidden p-6">
      <div className="pointer-events-none absolute -end-10 -top-10 size-40 rounded-full opacity-40 blur-2xl" style={{ background: `radial-gradient(${chart(4)}, transparent 70%)` }} aria-hidden />
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-lg" style={tint(4, 30)}><RiSparkling2Line className="db-breathe size-4" aria-hidden /></span>
        <span className="text-caption-1-semibold text-text-secondary">Insight</span>
        <Chip variant="caption" color="purple" className="ms-auto">New</Chip>
      </div>
      <p className="text-headline-medium text-text-primary">
        <span className="sr-only">{text}</span>
        <span aria-hidden className="db-type whitespace-normal" style={{ ...vars({ "--n": text.length, "--t": "2.6s" }), whiteSpace: "normal" }}>{text}</span>
      </p>
      <div className="flex gap-2">
        <Button size="small" variant="secondary" trailingIcon={RiArrowRightUpLine}>Investigate</Button>
        <Button size="small" variant="ghost">Dismiss</Button>
      </div>
    </FxCard>
  );
}

/* 94 · Bento overview. Staging: one big tile leads; the smaller tiles
   arrive after it in reading order. */
export function BentoOverview() {
  return (
    <FxCard label="Overview bento" className="grid grid-cols-2 gap-2 p-2 sm:grid-cols-4 sm:grid-rows-2">
      {(play) => (
        <>
          <div className="db-pop col-span-2 row-span-2 flex flex-col justify-between rounded-[1.1rem] bg-accent-500 p-5 text-text-white" style={vars({ "--i": 0 })}>
            <p className="text-caption-1-semibold text-text-white/80">Revenue this month</p>
            <div>
              <p className="text-display-3-bold tabular-nums"><CountUp to={412800} play={play} duration={1300} format={(v) => money(v)} /></p>
              <p className="text-body-2-medium text-text-white/85">+22% vs November · best month ever</p>
            </div>
          </div>
          {[["Orders", "6,214", 1], ["Refunds", "1.2%", 5], ["New", "1,048", 2], ["NPS", "+61", 4]].map(([l, v, t], i) => (
            <div key={l as string} className="db-pop flex flex-col justify-between gap-4 rounded-[1.1rem] p-4" style={{ ...vars({ "--i": i + 2, "--step": "90ms" }), ...tint(t as number, 18) }}>
              <p className="text-caption-1-semibold">{l as string}</p>
              <p className="text-title-2-bold text-text-primary tabular-nums">{v as string}</p>
            </div>
          ))}
        </>
      )}
    </FxCard>
  );
}

/* 95 · Hotel occupancy · 3:2 photo. Overlapping action: room-night cells
   fill floor by floor. */
export function HotelOccupancy() {
  return (
    <FxCard label="Hotel occupancy" className="flex flex-col">
      <Media slug="hotel-lobby" ratio="3/2">
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-text-white">
          <div><p className="text-caption-1-medium text-text-white/75">The Olive · Lisbon</p><p className="text-title-1-bold">87% tonight</p></div>
          <span className="db-chip rounded-full px-2.5 py-1 text-caption-1-semibold">ADR €214</span>
        </div>
      </Media>
      <div className="grid grid-cols-12 gap-1 p-5" role="img" aria-label="48 rooms, 42 occupied">
        {Array.from({ length: 48 }, (_, i) => (
          <span key={i} className="db-cell aspect-square rounded-[4px]" style={{ ...vars({ "--i": i, "--step": "18ms" }), background: [3, 9, 17, 28, 35, 44].includes(i) ? "var(--color-background-secondary-default)" : chart(1) }} />
        ))}
      </div>
    </FxCard>
  );
}

/* 96 · Developer activity · 4:3 photo split. Staging: commit graph draws
   after the photo has settled. */
export function DevActivity() {
  const d = series(20, 33, 30, 12, 0.5);
  return (
    <FxCard label="Engineering activity" className="grid sm:grid-cols-2">
      <Media slug="developer" className="aspect-[4/3] sm:aspect-auto" />
      <div className="flex flex-col gap-3 p-6">
        <Eyebrow>Engineering · this week</Eyebrow>
        <div className="grid grid-cols-3 gap-3">
          {[["PRs", "142"], ["Review", "3.1h"], ["Deploys", "61"]].map(([l, v]) => <div key={l}><p className="text-caption-1-medium text-text-tertiary">{l}</p><p className="text-title-3-semibold text-text-primary tabular-nums">{v}</p></div>)}
        </div>
        <div className="mt-auto flex h-20 items-end gap-1">
          {d.map((v, i) => <span key={i} className="fx-bar-y flex-1 rounded-t-sm" style={{ ...vars({ "--i": i }), height: `${Math.min(100, v * 1.6)}%`, background: chart(2) }} />)}
        </div>
      </div>
    </FxCard>
  );
}

/* 97 · Solar savings · 3:2 photo. Arcs: the sun travels its arc across the
   day; output so far is the filled part. */
export function SolarSavings() {
  return (
    <FxCard label="Solar output" className="flex flex-col">
      <Media slug="solar-panels" ratio="3/2">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,var(--color-background-primary-default),transparent)]" />
        <svg viewBox="0 0 300 120" className="absolute inset-x-0 bottom-0 w-full" aria-hidden>
          <path d="M20 110 Q150 -20 280 110" fill="none" strokeWidth="2" strokeDasharray="3 5" className="stroke-text-tertiary" />
          <path d="M20 110 Q150 -20 280 110" fill="none" strokeWidth="3" strokeLinecap="round" pathLength={1} stroke={chart(4)} className="fx-draw" style={vars({ "--len": 1, "--to": 0.38 })} />
        </svg>
      </Media>
      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <p className="text-caption-1-medium text-text-tertiary">Generated today</p>
          <p className="text-title-1-bold text-text-primary tabular-nums">18.6 kWh</p>
        </div>
        <span className="grid size-11 place-items-center rounded-2xl" style={tint(4, 30)}><RiSunLine className="db-spin size-6" style={vars({ "--dur": "18s" })} aria-hidden /></span>
      </div>
    </FxCard>
  );
}

/* 98 · Report export. Anticipation: the download icon dips before it
   drops; a progress bar fills with slow in / out. */
export function ReportExport() {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  useEffect(() => {
    if (state !== "busy") return;
    const id = setTimeout(() => setState("done"), 1800);
    return () => clearTimeout(id);
  }, [state]);
  return (
    <FxCard label="Export report" className="flex flex-col gap-4 p-6">
      <Head title="Q4 board report" sub="PDF · 24 pages · charts included" icon={RiFileChartLine} tone={3} />
      <span className="block h-2 overflow-hidden rounded-full bg-chart-track">
        <span className="block h-full rounded-full bg-accent-500" style={{ width: state === "idle" ? "0%" : "100%", transition: state === "busy" ? "width 1800ms var(--fx-in-out)" : "none" }} />
      </span>
      <Button size="small" variant={state === "done" ? "secondary" : "primary"} leadingIcon={RiDownloadLine} onClick={() => setState(state === "done" ? "idle" : "busy")} disabled={state === "busy"}>
        {state === "idle" ? "Export PDF" : state === "busy" ? "Preparing…" : "Downloaded ✓ — export again"}
      </Button>
    </FxCard>
  );
}

/* 99 · Date range compare · calendar. Squash & stretch: picking a preset
   squashes the highlighted range into its new shape. */
export function DateRange() {
  const presets = { "7d": [8, 14], "14d": [1, 14], mtd: [1, 14] } as const;
  const [p, setP] = useState<keyof typeof presets>("7d");
  const [a, b] = presets[p];
  return (
    <FxCard label="Date range" className="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-3">
        <Head title="December 2026" icon={RiCalendarLine} tone={2} />
        <Seg label="Range" value={p} onChange={setP} options={[["7d", "7D"], ["14d", "14D"], ["mtd", "MTD"]]} />
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center text-caption-1-medium">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="pb-1 text-text-tertiary">{d}</span>)}
        {Array.from({ length: 31 }, (_, i) => {
          const d = i + 1;
          const inR = d >= a && d <= b;
          return (
            <span key={d} className={cx("grid h-8 place-items-center tabular-nums transition-colors duration-300", inR ? "bg-date-range-background text-text-primary" : "text-text-secondary", d === a && "rounded-s-lg", d === b && "rounded-e-lg", d === 14 && "font-semibold")}>
              <span key={`${p}-${inR}`} className={cx(inR && (d === a || d === b) && "db-land grid size-8 place-items-center rounded-lg bg-accent-500 text-text-white")}>{d}</span>
            </span>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 100 · Weather · dashboard widget. Secondary action: the moon/sun swaps
   with a rotation; the temperature lands with a squash. */
export function OpsWeather() {
  const [night, setNight] = useState(false);
  return (
    <FxCard label="Site weather" className="flex items-center gap-4 p-5">
      <button type="button" onClick={() => setNight((v) => !v)} aria-label="Toggle day and night" className={cx("grid size-14 shrink-0 cursor-pointer place-items-center rounded-2xl transition-transform active:scale-90", FOCUS)} style={tint(night ? 2 : 4, 30)}>
        <span key={String(night)} className="db-land">{night ? <RiMoonClearLine className="size-7" aria-hidden /> : <RiSunLine className="size-7" aria-hidden />}</span>
      </button>
      <div className="min-w-0 flex-1">
        <p className="text-caption-1-medium text-text-tertiary">Rotterdam DC · {night ? "Tonight" : "Now"}</p>
        <p key={String(night)} className="db-land text-title-1-bold text-text-primary tabular-nums">{night ? "3°" : "8°"}</p>
      </div>
      <p className="text-end text-caption-1-medium text-text-tertiary">Wind 18 km/h<br />No delays</p>
    </FxCard>
  );
}

/* 101 · Notifications summary. Exaggeration: the bell rings hard on
   hover, then settles (fx-wiggle). */
export function NotifSummary() {
  return (
    <FxCard label="Notifications" className="flex flex-col gap-3 p-6">
      <div className="flex items-center gap-3">
        <span className="relative grid size-11 place-items-center rounded-2xl bg-background-secondary-default">
          <RiNotification3Line className="fx-wiggle size-5 text-foreground-icon-primary" aria-hidden />
          <span className="absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-status-rose-text text-caption-2-bold text-text-white">7</span>
        </span>
        <div><p className="text-body-semibold text-text-primary">7 unread</p><p className="text-caption-1-medium text-text-tertiary">3 mentions · 4 alerts</p></div>
      </div>
      <ul className="fx-stagger grid gap-1">
        {[[AVATARS.maria, "Maria mentioned you in Q4 plan", "2m"], [AVATARS.john, "John approved the budget", "18m"], [AVATARS.ann, "Ann shared “Churn deep-dive”", "1h"]].map(([a, t, w], i) => (
          <li key={t} className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 hover:bg-background-secondary-default" style={vars({ "--i": i })}>
            <Img src={a} alt="" className="size-7 rounded-full object-cover" />
            <span className="min-w-0 flex-1 truncate text-body-2-medium text-text-primary">{t}</span>
            <span className="text-caption-2-medium text-text-tertiary">{w}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 102 · Widget picker · add to dashboard. Anticipation: tiles lift on hover
   before you drag them; added tiles squash into place. */
export function WidgetPicker() {
  const all = [[RiBarChartBoxLine, "Bar chart", 1], [RiFileChartLine, "Report", 2], [RiNotification3Line, "Alerts", 5], [RiCalendarLine, "Calendar", 3]] as const;
  const [added, setAdded] = useState<string[]>(["Bar chart"]);
  return (
    <FxCard label="Add widgets" className="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <Head title="Add widgets" sub={`${added.length} on your dashboard`} icon={RiDragMove2Line} tone={4} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {all.map(([I, l, t]) => {
          const on = added.includes(l);
          return (
            <button key={l} type="button" aria-pressed={on} onClick={() => setAdded((s) => (on ? s.filter((x) => x !== l) : [...s, l]))} className={cx("db-nudge-host flex cursor-pointer items-center gap-2.5 rounded-2xl border p-3 text-start transition-colors", on ? "border-accent-500 bg-background-secondary-default" : "border-border-button-default hover:border-border-button-hover", FOCUS)}>
              <span key={String(on)} className={cx("grid size-9 place-items-center rounded-xl", on && "db-land")} style={tint(t, 26)}><I className="size-[18px]" aria-hidden /></span>
              <span className="flex-1 text-body-2-semibold text-text-primary">{l}</span>
              <RiAddLine className={cx("db-nudge size-4 text-foreground-icon-tertiary transition-transform duration-300", on && "rotate-45")} aria-hidden />
            </button>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 103 · Integrations · connect. Squash & stretch: the plug squashes as it
   connects; the status dot turns live. */
export function Integrations() {
  const apps = [["Stripe", "St", 2, true], ["HubSpot", "Hs", 5, true], ["Slack", "Sl", 4, false], ["Snowflake", "Sf", 1, false]] as const;
  const [on, setOn] = useState<Record<string, boolean>>(Object.fromEntries(apps.map(([n, , , v]) => [n, v])));
  return (
    <FxCard label="Data sources" className="flex flex-col gap-3 p-6">
      <Head title="Data sources" sub={`${Object.values(on).filter(Boolean).length} connected`} icon={RiPlugLine} tone={2} />
      <ul className="grid gap-1.5">
        {apps.map(([n, c, t]) => (
          <li key={n} className="flex items-center gap-3 rounded-xl px-2 py-2">
            <span className="grid size-9 place-items-center rounded-xl text-caption-1-bold" style={tint(t, 26)}>{c}</span>
            <span className="flex-1 text-body-2-semibold text-text-primary">{n}</span>
            {on[n] ? <span className="inline-flex items-center gap-1.5 text-caption-1-semibold text-status-lime-text"><Live />Synced</span> : null}
            <Button size="small" variant={on[n] ? "ghost" : "secondary"} onClick={() => setOn((s) => ({ ...s, [n]: !s[n] }))}>{on[n] ? "Disconnect" : "Connect"}</Button>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 104 · Empty state · no data yet. Arcs: a paper chart floats on a gentle
   arc above its shadow, which shrinks as it rises. */
export function EmptyState() {
  return (
    <FxCard label="No data yet" className="flex flex-col items-center gap-4 p-8 text-center">
      <div className="relative h-28 w-40">
        <div className="fx-float absolute inset-x-6 top-0 rounded-2xl border border-border-button-default bg-background-primary-default p-3 shadow-lg">
          <div className="flex h-12 items-end gap-1.5">
            {[40, 70, 50, 90, 60].map((h, i) => <span key={i} className="flex-1 rounded-t-sm bg-background-tertiary-default" style={{ height: `${h}%` }} />)}
          </div>
        </div>
        <span className="absolute inset-x-12 bottom-0 h-2 rounded-full bg-background-tertiary-default blur-sm" aria-hidden />
      </div>
      <div>
        <p className="text-headline-semibold text-text-primary">No data yet</p>
        <p className="mt-1 max-w-[30ch] text-body-2-regular text-text-secondary">Connect a source and your first chart appears here within minutes.</p>
      </div>
      <Button size="small" leadingIcon={RiPlugLine}>Connect a source</Button>
    </FxCard>
  );
}

/* 105 · Loading skeleton → loaded. Staging: the skeleton holds the exact
   layout of the card it becomes, so nothing jumps when data arrives. */
export function LoadingToLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (loaded) return;
    const id = setTimeout(() => setLoaded(true), 2400);
    return () => clearTimeout(id);
  }, [loaded]);
  const d = linePath(series(16, 2, 50, 12, 1), 300, 70, 6).d;
  return (
    <FxCard label="Loading state" className="flex flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <span className="text-caption-1-semibold text-text-tertiary">{loaded ? "Loaded" : "Loading…"}</span>
        <button type="button" onClick={() => setLoaded(false)} className={cx("inline-flex cursor-pointer items-center gap-1 rounded-md text-caption-1-semibold text-accent-600", FOCUS)}><RiRefreshLine className="size-3.5" aria-hidden />Replay</button>
      </div>
      {loaded ? (
        <div className="fx-pop grid gap-3">
          <div><p className="text-caption-1-medium text-text-tertiary">Gross margin</p><p className="text-title-1-bold text-text-primary">64.2% <Delta value={1.8} suffix=" pp" className="text-body-2-semibold" /></p></div>
          <svg viewBox="0 0 300 70" preserveAspectRatio="none" className="h-[70px] w-full" data-play="" aria-hidden>
            <path d={d} fill="none" strokeWidth="2.5" pathLength={1} stroke={chart(1)} className="fx-draw" style={vars({ "--len": 1, "--to": 0 })} />
          </svg>
        </div>
      ) : (
        <div className="grid gap-3" aria-hidden>
          <div className="grid gap-1.5"><span className="db-skel h-3 w-24 rounded" /><span className="db-skel h-7 w-40 rounded-lg" /></div>
          <span className="db-skel h-[70px] w-full rounded-xl" />
        </div>
      )}
    </FxCard>
  );
}

/* 106 · Error state · retry. Exaggeration: the warning icon shakes once
   when the retry fails, then waits. */
export function ErrorState() {
  const [tries, setTries] = useState(0);
  return (
    <FxCard label="Failed to load" className="flex flex-col items-center gap-3 p-8 text-center">
      <span key={tries} className="db-shake grid size-14 place-items-center rounded-3xl bg-status-rose-background text-status-rose-text" data-replay={tries ? "" : undefined}>
        <RiErrorWarningLine className="size-7" aria-hidden />
      </span>
      <div>
        <p className="text-headline-semibold text-text-primary">Couldn&rsquo;t load revenue</p>
        <p className="mt-1 max-w-[32ch] text-body-2-regular text-text-secondary">The warehouse query timed out after 30s. {tries ? `Retried ${tries}×.` : ""}</p>
      </div>
      <div className="flex gap-2">
        <Button size="small" variant="secondary" leadingIcon={RiRefreshLine} onClick={() => setTries((v) => v + 1)}>Try again</Button>
        <Button size="small" variant="ghost">View status</Button>
      </div>
    </FxCard>
  );
}

/* 107 · Offline · stale data. Timing: the "last synced" clock keeps
   counting so stale feels stale; the chart is desaturated. */
export function OfflineState() {
  const t = useTick(1000);
  return (
    <FxCard label="Offline" className="flex flex-col gap-4 p-6">
      <div className="flex items-center gap-2 rounded-xl bg-status-orange-background px-3 py-2 text-caption-1-semibold text-status-orange-text">
        <RiCloudOffLine className="size-4" aria-hidden />You&rsquo;re offline · showing data from {4 + Math.floor(t / 60)}m {t % 60}s ago
      </div>
      <div className="opacity-60 grayscale">
        <p className="text-caption-1-medium text-text-tertiary">Orders today</p>
        <p className="text-title-1-bold text-text-primary tabular-nums">1,942</p>
        <div className="mt-3 flex h-14 items-end gap-1">{series(18, 4, 40, 14, 0.8).map((h, i) => <span key={i} className="flex-1 rounded-t-sm bg-chart-neutral" style={{ height: `${Math.min(100, h * 1.2)}%` }} />)}</div>
      </div>
    </FxCard>
  );
}

/* 108 · Locked · upgrade. Anticipation: the padlock wiggles when you press
   the blurred chart — a "no" before the offer. */
export function LockedUpgrade() {
  const [poke, setPoke] = useState(0);
  return (
    <FxCard label="Upgrade to unlock" className="relative flex flex-col overflow-hidden">
      <button type="button" onClick={() => setPoke((v) => v + 1)} className={cx("relative block cursor-pointer p-6", FOCUS)} aria-label="Forecast is a Pro feature">
        <div className="pointer-events-none select-none blur-[6px]" aria-hidden>
          <p className="text-title-1-bold text-text-primary">$5.12M</p>
          <svg viewBox="0 0 300 80" className="mt-2 w-full"><path d={linePath(series(18, 8, 40, 10, 1.4), 300, 80).d} fill="none" strokeWidth="3" stroke={chart(4)} /></svg>
        </div>
        <span key={poke} className="db-wiggle absolute inset-0 grid place-items-center" data-on={poke ? "true" : undefined}>
          <span className="grid size-12 place-items-center rounded-2xl bg-text-primary text-background-primary-default shadow-lg"><RiLockLine className="size-6" aria-hidden /></span>
        </span>
      </button>
      <div className="flex items-center justify-between gap-3 border-t border-separator-border p-5">
        <div><p className="text-body-semibold text-text-primary">Revenue forecast</p><p className="text-caption-1-medium text-text-tertiary">90-day projection · Pro</p></div>
        <Button size="small">Upgrade</Button>
      </div>
    </FxCard>
  );
}

/* 109 · Goodnight · daily wrap · 1:1. Slow in / out: the day's summary
   settles in once, quietly — the dashboard's last card is its calmest. */
export function DailyWrap() {
  return (
    <FxCard label="Daily wrap" className="relative flex aspect-square flex-col justify-end overflow-hidden">
      {(play) => (
        <>
          <div className="db-photo-dim absolute inset-0"><Shot slug="abstract-waves" /></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-background-primary-default)_30%,transparent_80%)]" />
          <div className="relative grid gap-3 p-6">
            <Eyebrow>Your day, wrapped</Eyebrow>
            <p className="text-title-1-semibold text-text-primary text-balance">A good Monday: <CountUp to={128} play={play} duration={1600} format={(v) => `$${v}K`} /> in, nothing on fire.</p>
            <div className="flex items-center justify-between">
              <Faces people={[AVATARS.ann, AVATARS.john, AVATARS.maria]} size="size-7" />
              <span className="text-caption-1-medium text-text-tertiary">Next digest · 08:00</span>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}
