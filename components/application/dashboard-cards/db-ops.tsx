"use client";

import { useState } from "react";
import { RiAlarmWarningLine } from "@/components/foundations/icons/remix/RiAlarmWarningLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCpuLine } from "@/components/foundations/icons/remix/RiCpuLine";
import { RiDatabase2Line } from "@/components/foundations/icons/remix/RiDatabase2Line";
import { RiFlashlightLine } from "@/components/foundations/icons/remix/RiFlashlightLine";
import { RiGitBranchLine } from "@/components/foundations/icons/remix/RiGitBranchLine";
import { RiGitMergeLine } from "@/components/foundations/icons/remix/RiGitMergeLine";
import { RiLoopRightLine } from "@/components/foundations/icons/remix/RiLoopRightLine";
import { RiRadarLine } from "@/components/foundations/icons/remix/RiRadarLine";
import { RiServerLine } from "@/components/foundations/icons/remix/RiServerLine";
import { RiShieldCheckLine } from "@/components/foundations/icons/remix/RiShieldCheckLine";
import { RiSunLine } from "@/components/foundations/icons/remix/RiSunLine";
import { RiTempHotLine } from "@/components/foundations/icons/remix/RiTempHotLine";
import { RiTruckLine } from "@/components/foundations/icons/remix/RiTruckLine";
import { RiWindyLine } from "@/components/foundations/icons/remix/RiWindyLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Switch } from "@/components/base/switch/switch";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  Gauge,
  Head,
  HoldButton,
  Live,
  Media,
  Meter,
  Odometer,
  Seg,
  Shot,
  chart,
  int,
  linePath,
  seeded,
  tint,
  useTick,
  vars,
} from "@/components/application/dashboard-cards/db-kit";
import { Img } from "@/components/foundations/image/img";

/* 37 · Server room · 16:9 photo. Secondary action: rack status lights
   breathe off-beat over the photo while the numbers hold still. */
export function ServerRoom() {
  return (
    <FxCard label="Data center eu-west-1" className="relative aspect-[16/9] min-h-[16rem]">
      <div className="db-photo-dim absolute inset-0"><Shot slug="server-room" /></div>
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-6 text-text-white">
        <div className="flex items-center justify-between gap-3">
          <span className="db-chip inline-flex h-7 items-center gap-2 rounded-full px-3 text-caption-1-semibold"><Live className="text-status-lime-text" />All systems normal</span>
          <span className="db-chip rounded-full px-3 py-1 text-caption-1-semibold">eu-west-1</span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[["Requests/s", "48.2K"], ["p99", "212ms"], ["Error rate", "0.02%"], ["Nodes", "128/128"]].map(([l, v], i) => (
            <div key={l} className="fx-glass rounded-2xl p-3">
              <p className="text-caption-1-medium text-text-white/75">{l}</p>
              <p className="text-title-3-semibold tabular-nums">{v}</p>
              <span className="mt-2 flex gap-1" aria-hidden>
                {Array.from({ length: 6 }, (_, j) => <span key={j} className="db-bob h-1 flex-1 rounded-full bg-status-lime-text" style={vars({ "--i": i + j })} />)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 38 · Live throughput · scrolling. Timing: the chart scrolls at a steady
   clock pace — the only linear motion on the page, because it is a clock. */
export function LiveThroughput() {
  const t = useTick(1000);
  const r = seeded(7);
  const base = Array.from({ length: 80 }, () => 40 + r() * 40);
  const view = Array.from({ length: 40 }, (_, i) => base[(i + t) % base.length]);
  const { d, area } = linePath(view, 400, 120, 6, 20, 100);
  const now = Math.round(view[view.length - 1] * 61);
  return (
    <FxCard label="Live throughput" className="flex flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-caption-1-semibold text-status-lime-text"><Live />Live · 1s</div>
        <span className="text-caption-1-medium text-text-tertiary">events / second</span>
      </div>
      <p className="text-display-4-bold text-text-primary"><Odometer value={now.toLocaleString("en-US")} /></p>
      <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="h-32 w-full" aria-hidden>
        <path d={area} fill={chart(2)} opacity="0.14" />
        <path d={d} fill="none" strokeWidth="2" stroke={chart(2)} />
        <circle cx="400" cy={linePath(view, 400, 120, 6, 20, 100).pts.at(-1)?.[1]} r="4" fill={chart(2)} />
      </svg>
    </FxCard>
  );
}

/* 39 · CPU / memory gauges. Anticipation: both needles dip back first, then
   sweep and overshoot to their reading. */
export function ResourceGauges() {
  return (
    <FxCard label="Cluster resources" className="flex flex-col gap-4 p-6">
      <Head title="Cluster resources" sub="prod-api · 32 pods" icon={RiCpuLine} tone={2} />
      <div className="grid grid-cols-2 gap-4">
        {[["CPU", 68], ["Memory", 83]].map(([l, v]) => (
          <div key={l as string} className="text-center">
            <Gauge value={v as number} bands={[{ to: 0.6, tone: 1 }, { to: 0.8, tone: 4 }, { to: 1, tone: 5 }]} />
            <p className="-mt-1 text-title-3-semibold text-text-primary tabular-nums">{v}%</p>
            <p className="text-caption-1-medium text-text-tertiary">{l}</p>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 40 · Incident · shake. Exaggeration: the card shakes once, hard, on
   arrival — then nothing moves but the elapsed clock. */
export function IncidentAlert() {
  const [ack, setAck] = useState(false);
  const t = useTick(1000, !ack);
  const s = 754 + t;
  return (
    <FxCard label="Active incident" className={cx("db-shake flex flex-col gap-4 border-border-error-default p-6", ack && "border-border-button-default")}>
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-status-rose-background text-status-rose-text"><RiAlarmWarningLine className="size-6" aria-hidden /></span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2"><Chip variant="caption" color={ack ? "orange" : "rose"}>{ack ? "Acknowledged" : "SEV-1"}</Chip><span className="text-caption-1-medium text-text-tertiary tabular-nums">{Math.floor(s / 60)}m {s % 60}s</span></div>
          <p className="mt-1 text-body-semibold text-text-primary">Checkout API error rate above 5%</p>
          <p className="text-caption-1-medium text-text-tertiary">payments-svc · us-east-1 · 3 alerts grouped</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button size="small" variant={ack ? "secondary" : "danger"} onClick={() => setAck((v) => !v)} leadingIcon={ack ? RiCheckLine : undefined}>{ack ? "On it" : "Acknowledge"}</Button>
        <Button size="small" variant="secondary">Open runbook</Button>
      </div>
    </FxCard>
  );
}

/* 41 · Deploy pipeline. Overlapping action: stages light one after another;
   the running stage spins while the next one waits. */
export function DeployPipeline() {
  const stages = ["Build", "Test", "Scan", "Stage", "Prod"];
  const t = useTick(1400);
  const at = t % (stages.length + 2);
  return (
    <FxCard label="Deploy pipeline" className="flex flex-col gap-5 p-6">
      <div className="flex items-center justify-between">
        <Head title="main → production" sub="#4812 · feat: faster search" icon={RiGitMergeLine} tone={3} />
      </div>
      <ol className="flex items-center">
        {stages.map((s, i) => {
          const done = i < at;
          const run = i === at;
          return (
            <li key={s} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <span className={cx("grid size-9 place-items-center rounded-full border-2 transition-colors duration-300", done ? "border-status-lime-text bg-status-lime-text text-text-white" : run ? "border-accent-500 text-accent-600" : "border-border-button-default text-text-tertiary")}>
                  {done ? <RiCheckLine key="c" className="db-land size-4" aria-hidden /> : run ? <RiLoopRightLine className="size-4 animate-spin" aria-hidden /> : <span className="text-caption-2-bold">{i + 1}</span>}
                </span>
                <span className="text-caption-2-semibold text-text-secondary">{s}</span>
              </div>
              {i < stages.length - 1 ? (
                <span className="mx-1 mb-5 h-0.5 flex-1 overflow-hidden rounded-full bg-chart-track">
                  <span className="block h-full bg-status-lime-text transition-transform duration-700 ease-out" style={{ transform: `scaleX(${done ? 1 : 0})`, transformOrigin: "left" }} />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
      <p className="text-caption-1-medium text-text-tertiary">{at >= stages.length ? "Deployed to 100% of traffic ✓" : `Running ${stages[Math.min(at, stages.length - 1)]}…`}</p>
    </FxCard>
  );
}

/* 42 · Fleet tracker · photo + route. Slow in / out: the van glides along
   its route, easing into each stop. */
export function FleetTracker() {
  return (
    <FxCard label="Delivery fleet" className="flex flex-col">
      <Media slug="ev-fleet" ratio="16/9">
        <span className="fx-glass-solid absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary"><RiTruckLine className="size-4" aria-hidden />42 vans out</span>
      </Media>
      <div className="flex flex-col gap-3 p-5">
        <svg viewBox="0 0 300 40" className="w-full" aria-hidden>
          <path d="M10 30 C 80 0, 140 40, 200 18 S 280 10, 290 22" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-chart-track" />
          <path d="M10 30 C 80 0, 140 40, 200 18 S 280 10, 290 22" fill="none" strokeWidth="3" strokeLinecap="round" pathLength={1} stroke={chart(1)} className="fx-draw" style={vars({ "--len": 1, "--to": 0.38 })} />
          {[10, 120, 200, 290].map((x, i) => <circle key={x} cx={x} cy={[30, 24, 18, 22][i]} r="5" className={i < 2 ? "fill-chart-1" : "fill-background-tertiary-default"} />)}
        </svg>
        <div className="grid grid-cols-3 gap-3">
          {[["On time", "96%"], ["Stops left", "184"], ["Range avg", "142 km"]].map(([l, v]) => (
            <div key={l}><p className="text-caption-1-medium text-text-tertiary">{l}</p><p className="text-headline-semibold text-text-primary tabular-nums">{v}</p></div>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 43 · Warehouse capacity · 4:3 photo. Follow-through: each aisle meter
   overshoots and settles, one aisle after another. */
export function WarehouseCapacity() {
  const aisles = [["A", 92], ["B", 78], ["C", 54], ["D", 31]] as const;
  return (
    <FxCard label="Warehouse capacity" className="grid sm:grid-cols-2">
      <Media slug="warehouse" className="aspect-[4/3] sm:aspect-auto" />
      <div className="flex flex-col gap-4 p-6">
        <div>
          <Eyebrow>Rotterdam DC</Eyebrow>
          <p className="text-display-4-bold text-text-primary">74%</p>
          <p className="text-caption-1-medium text-text-tertiary">12,480 of 16,800 pallet slots</p>
        </div>
        <ul className="grid gap-3">
          {aisles.map(([a, v], i) => (
            <li key={a} className="grid grid-cols-[1.5rem_1fr_2.5rem] items-center gap-2 text-caption-1-semibold">
              <span className="text-text-secondary">{a}</span>
              <Meter value={v} tone={v > 85 ? 5 : v > 60 ? 4 : 1} i={i} className="h-2" />
              <span className="text-end text-text-primary tabular-nums">{v}%</span>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 44 · Energy mix · solar + wind. Arcs: the turbine rotor turns on a
   constant arc; the sun's output curve draws once, eased. */
export function EnergyMix() {
  return (
    <FxCard label="Energy production" className="flex flex-col">
      <Media slug="wind-farm" ratio="16/7">
        <svg viewBox="-20 -20 40 40" className="absolute end-5 top-4 size-14" aria-hidden>
          <g className="db-spin" style={vars({ "--dur": "5s" })}>
            {[0, 120, 240].map((a) => <path key={a} d="M0 0 L-2 -16 Q0 -19 2 -16 Z" transform={`rotate(${a})`} className="fill-text-white" />)}
          </g>
          <circle r="2.5" className="fill-text-white" />
        </svg>
      </Media>
      <div className="grid grid-cols-3 gap-px bg-separator-border">
        {[
          [RiWindyLine, "Wind", "38.4", 1],
          [RiSunLine, "Solar", "22.1", 4],
          [RiFlashlightLine, "Grid", "6.2", 5],
        ].map(([I, l, v, t]) => {
          const Icon = I as typeof RiWindyLine;
          return (
            <div key={l as string} className="flex flex-col gap-1 bg-background-primary-default p-4">
              <span className="grid size-8 place-items-center rounded-lg" style={tint(t as number)}><Icon className="size-4" aria-hidden /></span>
              <p className="text-caption-1-medium text-text-tertiary">{l as string}</p>
              <p className="text-headline-semibold text-text-primary tabular-nums">{v as string}<span className="text-caption-1-medium text-text-tertiary"> MWh</span></p>
            </div>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 45 · Greenhouse sensors · 4:5. Secondary action: the humidity ring
   breathes while temperature, the primary reading, holds. */
export function GreenhouseSensors() {
  const [mist, setMist] = useState(true);
  return (
    <FxCard label="Greenhouse sensors" className="relative flex aspect-[4/5] flex-col justify-end">
      <div className="db-photo-dim absolute inset-0"><Shot slug="greenhouse" /></div>
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative m-4 flex flex-col gap-4 rounded-3xl fx-glass-solid p-5">
        <div className="flex items-center justify-between">
          <div>
            <Eyebrow>Bay 3 · Lettuce</Eyebrow>
            <p className="text-title-1-bold text-text-primary">22.4°C</p>
          </div>
          <span className={cx("grid size-14 place-items-center rounded-full border-4 border-chart-2 text-caption-1-bold text-text-primary", mist && "db-breathe")}>68%</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-caption-1-medium">
          {[[RiTempHotLine, "Soil", "19°"], [RiSunLine, "Light", "41K lx"], [RiDatabase2Line, "CO₂", "820"]].map(([I, l, v]) => {
            const Icon = I as typeof RiSunLine;
            return <div key={l as string} className="rounded-xl bg-background-secondary-default p-2"><Icon className="size-4 text-foreground-icon-secondary" aria-hidden /><p className="text-text-tertiary">{l as string}</p><p className="text-body-2-semibold text-text-primary">{v as string}</p></div>;
          })}
        </div>
        <Switch isSelected={mist} onChange={setMist} size="sm"><span className="text-body-2-medium text-text-primary">Auto misting</span></Switch>
      </div>
    </FxCard>
  );
}

/* 46 · Error log · streaming. Overlapping action: new lines push in from
   the top; older lines slide down rather than jump. */
export function ErrorStream() {
  const msgs = [
    ["ERR", "TimeoutError: upstream /v2/charge 30s"],
    ["WARN", "Retry 2/3 for job sync-inventory"],
    ["INFO", "Autoscaled api to 34 pods"],
    ["ERR", "Redis READONLY on replica-3"],
    ["WARN", "Slow query 1.8s orders_by_user"],
    ["INFO", "Cache warmed (12,480 keys)"],
  ] as const;
  const t = useTick(2200);
  const rows = Array.from({ length: 5 }, (_, i) => ({ k: t - i, m: msgs[(((t - i) % msgs.length) + msgs.length) % msgs.length] }));
  return (
    <FxCard label="Log stream" className="flex flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <Head title="Logs" sub="payments-svc · tail" icon={RiServerLine} tone={5} />
        <span className="inline-flex items-center gap-1.5 text-caption-1-semibold text-status-lime-text"><Live />Tail</span>
      </div>
      <ul dir="ltr" className="grid gap-1 font-mono text-caption-1-regular">
        {rows.map(({ k, m }, i) => (
          <li key={k} className={cx("flex items-center gap-2 rounded-lg px-2 py-1.5", i === 0 && "db-feed-in bg-background-secondary-default")} style={{ opacity: 1 - i * 0.14 }}>
            <span className={cx("w-11 shrink-0 rounded px-1 text-center text-caption-2-bold", m[0] === "ERR" ? "bg-status-rose-background text-status-rose-text" : m[0] === "WARN" ? "bg-status-orange-background text-status-orange-text" : "bg-status-blue-background text-status-blue-text")}>{m[0]}</span>
            <span className="truncate text-text-secondary">{m[1]}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 47 · SLA ring + budget. Slow in / out: error budget drains on a long
   in-out ease, like sand in a glass. */
export function ErrorBudget() {
  return (
    <FxCard label="SLO error budget" className="flex items-center gap-5 p-6">
      {(play) => (
        <>
          <div className="relative size-28 shrink-0 overflow-hidden rounded-full bg-background-secondary-default">
            <div className="db-liquid absolute inset-0 bg-chart-1" style={vars({ "--empty": "58%" })} />
            <div className="absolute inset-0 grid place-items-center text-title-3-bold text-text-primary"><span><CountUp to={42} play={play} duration={1600} />%</span></div>
          </div>
          <div className="grid gap-1">
            <Eyebrow>Error budget left</Eyebrow>
            <p className="text-body-semibold text-text-primary">SLO 99.9% · 30-day window</p>
            <p className="text-caption-1-medium text-text-tertiary">18m 8s of 43m 12s remaining. At current burn, lasts 11 days.</p>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 48 · Network map. Secondary action: packets flow along the links while
   nodes sit still; the failing link blinks once per beat. */
export function NetworkMap() {
  const nodes = [[60, 50, "Edge"], [170, 30, "API"], [170, 110, "Auth"], [280, 50, "DB"], [280, 130, "Queue"]] as const;
  const links = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3]] as const;
  return (
    <FxCard label="Service map" className="flex flex-col gap-3 p-6">
      <Head title="Service map" sub="5 services · 1 degraded" icon={RiGitBranchLine} tone={2} />
      <svg viewBox="0 0 340 160" className="w-full" aria-hidden>
        {links.map(([a, b], i) => {
          const bad = i === 3;
          return (
            <g key={i}>
              <line x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="stroke-chart-track" strokeWidth="3" />
              <line x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={bad ? chart(5) : chart(1)} strokeWidth="2.5" strokeLinecap="round" className="db-flow" style={{ animationDuration: bad ? "3s" : "1.2s" }} />
            </g>
          );
        })}
        {nodes.map(([x, y, l], i) => (
          <g key={l} className="db-pop" style={vars({ "--i": i, "--step": "80ms" })}>
            <circle cx={x} cy={y} r="18" className={i === 4 ? "fill-status-rose-background stroke-status-rose-text" : "fill-background-primary-default stroke-border-button-hover"} strokeWidth="2" />
            <text x={x} y={y + 4} textAnchor="middle" className="fill-text-primary text-caption-2-bold">{l}</text>
          </g>
        ))}
      </svg>
    </FxCard>
  );
}

/* 49 · Queue depth · liquid tank. Follow-through: the level sloshes past
   its value and settles back. */
export function QueueDepth() {
  const [n, setN] = useState(2840);
  const pct = Math.min(95, (n / 5000) * 100);
  return (
    <FxCard label="Queue depth" className="flex gap-5 p-6">
      <div className="relative h-40 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-border-button-default bg-background-secondary-default">
        <div className="absolute inset-x-0 bottom-0 bg-chart-2 transition-[height] duration-1000" style={{ height: `${pct}%`, transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
          <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="db-wave absolute -top-2.5 h-3 w-[200%]" aria-hidden><path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 V20 H0 Z" fill={chart(2)} /></svg>
        </div>
      </div>
      <div className="flex min-w-0 flex-col justify-between gap-3">
        <div>
          <Eyebrow>email-send queue</Eyebrow>
          <p className="text-title-1-bold text-text-primary tabular-nums">{int(n)}</p>
          <p className="text-caption-1-medium text-text-tertiary">jobs waiting · 410/min drained</p>
        </div>
        <div className="flex gap-2">
          <Button size="small" variant="secondary" onClick={() => setN((v) => Math.max(0, v - 1200))}>Drain</Button>
          <Button size="small" variant="secondary" onClick={() => setN((v) => Math.min(5000, v + 900))}>Burst</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 50 · Security scan · radar. Arcs: the sweep turns at constant speed;
   findings pop in with a squash when the beam passes them. */
export function SecurityRadar() {
  return (
    <FxCard label="Security scan" className="flex flex-col gap-4 p-6">
      <Head title="Security posture" sub="Scan running · 1,204 assets" icon={RiRadarLine} tone={1} />
      <div className="relative mx-auto aspect-square w-full max-w-[14rem]">
        <svg viewBox="-100 -100 200 200" className="absolute inset-0" aria-hidden>
          {[30, 60, 90].map((r) => <circle key={r} r={r} fill="none" className="stroke-separator-border" />)}
          <line x1="-95" x2="95" className="stroke-separator-border" /><line y1="-95" y2="95" className="stroke-separator-border" />
          <g className="db-spin" style={{ ...vars({ "--dur": "4s" }), transformBox: "view-box", transformOrigin: "0px 0px" }}>
            <path d="M0 0 L90 0 A90 90 0 0 0 63.6 -63.6 Z" fill={chart(1)} opacity="0.25" />
            <line x2="90" stroke={chart(1)} strokeWidth="2" />
          </g>
          {[[40, -30, 5], [-55, 20, 4], [20, 60, 1], [-20, -70, 4]].map(([x, y, t], i) => (
            <circle key={i} cx={x} cy={y} r="5" fill={chart(t)} className="db-pop" style={vars({ "--i": i, "--step": "500ms" })} />
          ))}
        </svg>
      </div>
      <div className="flex justify-center gap-2"><Chip variant="caption" color="rose">1 critical</Chip><Chip variant="caption" color="orange">2 medium</Chip><Chip variant="caption" color="lime">1 low</Chip></div>
    </FxCard>
  );
}

/* 51 · On-call · hold to page. Anticipation: paging a human takes a
   deliberate hold; the fill is the wind-up. */
export function OnCall() {
  const [paged, setPaged] = useState(false);
  return (
    <FxCard label="On-call rotation" className="flex flex-col gap-4 p-6">
      <div className="flex items-center gap-3">
        <Img src={AVATARS.jaydon} alt="" className="size-12 rounded-2xl object-cover" />
        <div className="min-w-0 flex-1">
          <Eyebrow>Primary on-call</Eyebrow>
          <p className="text-body-semibold text-text-primary">Jaydon Aminoff</p>
          <p className="text-caption-1-medium text-text-tertiary">Until Mon 09:00 · then Maria Lubin</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-caption-1-semibold text-status-lime-text"><Live />Online</span>
      </div>
      <HoldButton onDone={() => setPaged(true)} done="Paged ✓" fillClassName="bg-status-rose-text" className="w-full">
        {paged ? "Paged — waiting for ack" : "Hold to page Jaydon"}
      </HoldButton>
    </FxCard>
  );
}

/* 52 · Kiosk · coffee shop live. Staging: the photo frames it, one live
   count leads, and the rest of the card is quiet. */
export function StoreLive() {
  const t = useTick(2600);
  const orders = 214 + t;
  return (
    <FxCard label="Store live orders" className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden">
      <div className="db-photo-dim absolute inset-0"><Shot slug="coffee-shop" /></div>
      <div className="fx-scrim-t absolute inset-x-0 top-0 h-1/2" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex items-center justify-between p-5 text-text-white">
        <span className="db-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption-1-semibold"><Live className="text-status-lime-text" />Open now</span>
        <span className="text-caption-1-semibold text-text-white/80">Brew & Co · Soho</span>
      </div>
      <div className="relative p-5 text-text-white">
        <p className="text-caption-1-medium text-text-white/75">Orders today</p>
        <p key={orders} className="db-land text-display-3-bold tabular-nums">{orders}</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-caption-1-medium">
          {[["Wait", "4m"], ["Ticket", "$8.40"], ["Staff", "5"]].map(([l, v]) => (
            <div key={l} className="fx-glass rounded-xl p-2"><p className="text-text-white/70">{l}</p><p className="text-body-2-semibold">{v}</p></div>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 53 · Backup status. Squash & stretch: the shield check lands with a
   squash once the last snapshot verifies. */
export function BackupStatus() {
  const [run, setRun] = useState(false);
  return (
    <FxCard label="Backups" className="flex flex-col gap-4 p-6">
      <div className="flex items-center gap-3">
        <span key={String(run)} className="db-land grid size-12 place-items-center rounded-2xl bg-status-lime-background text-status-lime-text"><RiShieldCheckLine className="size-6" aria-hidden /></span>
        <div>
          <p className="text-body-semibold text-text-primary">{run ? "Snapshot running…" : "All backups verified"}</p>
          <p className="text-caption-1-medium text-text-tertiary">Last: 14 min ago · 3 regions · 2.1 TB</p>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5" aria-label="Last 7 days, all successful">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="db-pop grid aspect-square place-items-center rounded-lg bg-status-lime-background text-status-lime-text" style={vars({ "--i": i, "--step": "60ms" })}><RiCheckLine className="size-3.5" aria-hidden /></span>
        ))}
      </div>
      <Button size="small" variant="secondary" onClick={() => { setRun(true); setTimeout(() => setRun(false), 1800); }}>Back up now</Button>
    </FxCard>
  );
}

/* 54 · Region latency matrix. Overlapping action: cells resolve on a
   diagonal as if each probe returned in turn. */
export function LatencyMatrix() {
  const regs = ["us-e", "us-w", "eu", "ap", "sa"];
  const [mode, setMode] = useState<"p50" | "p99">("p50");
  const r = seeded(mode === "p50" ? 3 : 8);
  return (
    <FxCard label="Region latency" className="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-body-semibold text-text-primary">Cross-region latency</h3>
        <Seg label="Percentile" value={mode} onChange={setMode} options={[["p50", "p50"], ["p99", "p99"]]} />
      </div>
      <div dir="ltr" className="grid grid-cols-6 gap-1 text-caption-2-semibold">
        <span />
        {regs.map((x) => <span key={x} className="text-center text-text-tertiary">{x}</span>)}
        {regs.map((y, yi) => (
          <div key={y} className="contents">
            <span className="flex items-center text-text-tertiary">{y}</span>
            {regs.map((x, xi) => {
              const v = xi === yi ? 0 : Math.round((20 + Math.abs(xi - yi) * 40 + r() * 30) * (mode === "p99" ? 2.4 : 1));
              const lvl = Math.min(1, v / 300);
              return (
                <span key={`${mode}-${x}`} className="db-cell grid h-10 place-items-center rounded-md text-text-primary tabular-nums" style={{ ...vars({ "--i": xi + yi, "--step": "50ms" }), background: xi === yi ? "var(--color-background-secondary-default)" : `color-mix(in srgb, var(--color-chart-${lvl > 0.5 ? 5 : lvl > 0.25 ? 4 : 1}) ${30 + lvl * 50}%, var(--color-background-primary-default))` }}>
                  {xi === yi ? "—" : v}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="text-caption-1-medium text-text-tertiary">Milliseconds, round-trip · refreshed 30s ago</p>
    </FxCard>
  );
}
