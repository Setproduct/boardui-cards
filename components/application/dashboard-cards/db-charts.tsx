"use client";

import { useMemo, useState } from "react";
import { RiBarChart2Line } from "@/components/foundations/icons/remix/RiBarChart2Line";
import { RiDonutChartLine } from "@/components/foundations/icons/remix/RiDonutChartLine";
import { RiFilter3Line } from "@/components/foundations/icons/remix/RiFilter3Line";
import { RiGlobalLine } from "@/components/foundations/icons/remix/RiGlobalLine";
import { RiPieChart2Line } from "@/components/foundations/icons/remix/RiPieChart2Line";
import { RiStackLine } from "@/components/foundations/icons/remix/RiStackLine";
import { cx } from "@/utils/cx";
import {
  Code,
  Delta,
  Donut,
  Eyebrow,
  FOCUS,
  FxCard,
  Head,
  MONTHS,
  Seg,
  WEEK,
  chart,
  int,
  linePath,
  money,
  num,
  seeded,
  series,
  vars,
} from "@/components/application/dashboard-cards/db-kit";

/* 19 · Area chart with crosshair · 16:9. Staging: on hover only one point
   is lit and the readout follows it; everything else steps back. */
export function AreaCrosshair() {
  const a = series(24, 31, 60, 10, 1.1);
  const b = series(24, 7, 40, 8, 0.6);
  const W = 640;
  const H = 220;
  const lo = Math.min(...b) - 5;
  const hi = Math.max(...a) + 5;
  const pa = linePath(a, W, H, 10, lo, hi);
  const pb = linePath(b, W, H, 10, lo, hi);
  const [i, setI] = useState<number | null>(null);
  const x = i == null ? 0 : (i / (a.length - 1)) * W;
  return (
    <FxCard label="Revenue trend" className="flex flex-col gap-4 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Eyebrow>Revenue · 24 weeks</Eyebrow>
          <p className="text-title-1-semibold text-text-primary tabular-nums">{i == null ? "$1.84M" : money(a[i] * 1000)}</p>
        </div>
        <div className="flex gap-4 text-caption-1-medium text-text-secondary">
          <span className="inline-flex items-center gap-1.5"><span className="h-1 w-3 rounded-full bg-chart-1" />Online</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-1 w-3 rounded-full bg-chart-3" />Retail</span>
        </div>
      </div>
      <div className="relative aspect-[16/6]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setI(Math.round(((e.clientX - r.left) / r.width) * (a.length - 1)));
          }}
          onPointerLeave={() => setI(null)}
          aria-hidden
        >
          {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} className="stroke-separator-border" strokeDasharray="3 5" />)}
          <defs>
            <linearGradient id="db-ac-a" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={chart(1)} stopOpacity="0.32" /><stop offset="1" stopColor={chart(1)} stopOpacity="0" /></linearGradient>
          </defs>
          <path d={pa.area} fill="url(#db-ac-a)" className="fx-fade-late" />
          <path d={pb.d} fill="none" strokeWidth="2" stroke={chart(3)} pathLength={1} className="fx-draw" style={vars({ "--len": 1, "--to": 0 })} />
          <path d={pa.d} fill="none" strokeWidth="2.5" stroke={chart(1)} pathLength={1} className="fx-draw" style={vars({ "--len": 1, "--to": 0 })} />
          {i != null ? (
            <g>
              <line x1={x} x2={x} y1="0" y2={H} className="stroke-chart-cursor" strokeWidth="1" />
              <circle cx={x} cy={pa.pts[i][1]} r="5" fill={chart(1)} className="stroke-background-primary-default" strokeWidth="2" />
              <circle cx={x} cy={pb.pts[i][1]} r="4" fill={chart(3)} className="stroke-background-primary-default" strokeWidth="2" />
            </g>
          ) : null}
        </svg>
        {i != null ? (
          <div className="fx-pop pointer-events-none absolute top-0 rounded-xl border border-border-button-default bg-background-primary-default px-3 py-2 shadow-lg" style={{ left: `clamp(0px, calc(${(i / (a.length - 1)) * 100}% - 60px), calc(100% - 120px))` }}>
            <p className="text-caption-2-semibold text-text-tertiary">Week {i + 1}</p>
            <p className="text-caption-1-semibold text-text-primary tabular-nums">{money(a[i] * 1000)} · {money(b[i] * 1000)}</p>
          </div>
        ) : null}
      </div>
    </FxCard>
  );
}

/* 20 · Stacked bars by channel. Follow-through: each stack grows from the
   floor and overshoots; segments inside arrive together, as one mass. */
export function StackedBars() {
  const r = seeded(5);
  const data = MONTHS.slice(0, 12).map(() => [20 + r() * 25, 15 + r() * 20, 8 + r() * 15]);
  const max = Math.max(...data.map((d) => d[0] + d[1] + d[2]));
  const [hover, setHover] = useState<number | null>(null);
  return (
    <FxCard label="Revenue by channel" className="flex flex-col gap-4 p-6">
      <Head title="Revenue by channel" sub="2026, monthly" icon={RiStackLine} tone={2} />
      <div className="flex h-48 items-end gap-2">
        {data.map((d, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5" onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
            <div className="fx-bar-y flex w-full max-w-7 flex-col-reverse overflow-hidden rounded-md transition-opacity duration-200" style={{ ...vars({ "--i": i }), height: `${((d[0] + d[1] + d[2]) / max) * 100}%`, opacity: hover == null || hover === i ? 1 : 0.4 }}>
              <span style={{ flex: d[0], background: chart(1) }} />
              <span style={{ flex: d[1], background: chart(2) }} />
              <span style={{ flex: d[2], background: chart(4) }} />
            </div>
            <span className="text-caption-2-medium text-text-tertiary">{MONTHS[i][0]}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 text-caption-1-medium text-text-secondary">
        {["Direct", "Partners", "Marketplace"].map((l, i) => (
          <span key={l} className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm" style={{ background: chart([1, 2, 4][i]) }} />{l}</span>
        ))}
        {hover != null ? <span className="ms-auto text-text-primary tabular-nums">{MONTHS[hover]} · {money((data[hover][0] + data[hover][1] + data[hover][2]) * 1000, { compact: true })}</span> : null}
      </div>
    </FxCard>
  );
}

/* 21 · Donut legend · interactive. Squash & stretch: hovering a legend row
   swells its arc; the others recede. */
export function DonutLegend() {
  const parts = [
    { label: "Subscriptions", value: 48, tone: 1 },
    { label: "Services", value: 22, tone: 2 },
    { label: "Hardware", value: 18, tone: 3 },
    { label: "Licensing", value: 12, tone: 4 },
  ];
  const [a, setA] = useState<number | null>(null);
  return (
    <FxCard label="Revenue mix" className="flex flex-col items-center gap-5 p-6">
      {(play) => (
        <>
          <Donut parts={parts} play={play} size={170} width={20} active={a} onActive={setA}>
            <p className="text-caption-1-medium text-text-tertiary">{a == null ? "Total" : parts[a].label}</p>
            <p className="text-title-1-bold text-text-primary tabular-nums">{a == null ? "$3.2M" : `${parts[a].value}%`}</p>
          </Donut>
          <ul className="grid w-full grid-cols-2 gap-1">
            {parts.map((p, i) => (
              <li key={p.label}>
                <button type="button" onPointerEnter={() => setA(i)} onPointerLeave={() => setA(null)} onFocus={() => setA(i)} onBlur={() => setA(null)} className={cx("flex w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-start transition-colors", a === i && "bg-background-secondary-default", FOCUS)}>
                  <span className="size-2.5 rounded-full" style={{ background: chart(p.tone) }} />
                  <span className="flex-1 text-body-medium text-text-primary">{p.label}</span>
                  <span className="text-body-2-semibold text-text-secondary tabular-nums">{p.value}%</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </FxCard>
  );
}

/* 22 · Activity heatmap · 7×24. Overlapping action: cells appear on a
   diagonal wave so you can feel the week fill hour by hour. */
export function HourHeatmap() {
  const r = seeded(11);
  const v = (d: number, h: number) => {
    const work = h >= 8 && h <= 19 && d < 5 ? 0.55 : 0.1;
    const peak = Math.exp(-((h - 14) ** 2) / 18) * 0.4;
    return Math.min(1, work + peak + r() * 0.25);
  };
  return (
    <FxCard label="Traffic by hour" className="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-body-semibold text-text-primary">When people show up</h3>
        <span className="text-caption-1-medium text-text-tertiary">Peak Tue 14:00</span>
      </div>
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <div className="grid grid-rows-7 gap-[3px] text-caption-2-medium text-text-tertiary">
          {WEEK.map((d) => <span key={d} className="flex items-center">{d}</span>)}
        </div>
        <div className="grid grid-cols-24 grid-rows-7 gap-[3px]" style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }} role="img" aria-label="Heatmap of traffic by weekday and hour">
          {WEEK.map((_, d) =>
            Array.from({ length: 24 }, (_, h) => (
              <span key={`${d}-${h}`} className="db-cell aspect-square rounded-[3px]" style={{ ...vars({ "--i": d + h, "--step": "22ms" }), background: `color-mix(in srgb, var(--color-chart-2) ${Math.round(v(d, h) * 100)}%, var(--color-background-secondary-default))` }} />
            )),
          )}
        </div>
      </div>
      <div className="flex items-center justify-end gap-1.5 text-caption-2-medium text-text-tertiary">
        Less {[10, 35, 60, 85, 100].map((p) => <span key={p} className="size-3 rounded-[3px]" style={{ background: `color-mix(in srgb, var(--color-chart-2) ${p}%, var(--color-background-secondary-default))` }} />)} More
      </div>
    </FxCard>
  );
}

/* 23 · Funnel. Follow-through: each stage narrows a beat after the one
   above, like liquid finding its level. */
export function Funnel() {
  const steps = [
    ["Visited", 48210],
    ["Viewed product", 22840],
    ["Added to cart", 8120],
    ["Checkout", 4210],
    ["Purchased", 2318],
  ] as const;
  return (
    <FxCard label="Conversion funnel" className="flex flex-col gap-4 p-6">
      <Head title="Checkout funnel" sub="Last 7 days" icon={RiFilter3Line} tone={1} />
      <div className="grid gap-2">
        {steps.map(([l, v], i) => {
          const pct = (v / steps[0][1]) * 100;
          const drop = i ? 100 - (v / steps[i - 1][1]) * 100 : 0;
          return (
            <div key={l} className="grid grid-cols-[7.5rem_1fr_auto] items-center gap-3">
              <span className="truncate text-caption-1-medium text-text-secondary">{l}</span>
              <span className="flex h-8 items-center justify-center gap-2">
                <span className="fx-bar flex h-full items-center justify-center rounded-lg text-caption-2-bold text-text-white" style={{ ...vars({ "--i": i }), width: `${Math.max(pct, 4)}%`, background: `color-mix(in srgb, var(--color-chart-1) ${100 - i * 12}%, var(--color-chart-2))`, transformOrigin: "center" }}>
                  {pct >= 25 && num(v)}
                </span>
                {pct < 25 && <span className="text-caption-2-bold text-text-secondary tabular-nums">{num(v)}</span>}
              </span>
              <span className={cx("w-12 text-end text-caption-1-semibold tabular-nums", i ? "text-status-rose-text" : "text-text-tertiary")}>{i ? `−${drop.toFixed(0)}%` : "100%"}</span>
            </div>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 24 · Geo bars by country. Staging: the leader's bar arrives first and
   the rest queue behind it in rank order. */
export function GeoBars() {
  const rows = [
    ["US", "United States", 38.2, 1],
    ["DE", "Germany", 14.6, 2],
    ["GB", "United Kingdom", 11.9, 3],
    ["JP", "Japan", 8.4, 4],
    ["BR", "Brazil", 6.1, 5],
    ["IN", "India", 5.7, 6],
  ] as const;
  return (
    <FxCard label="Revenue by country" className="flex flex-col gap-4 p-6">
      <Head title="Top countries" sub="Share of revenue" icon={RiGlobalLine} tone={3} />
      <ul className="grid gap-3">
        {rows.map(([c, n, v, t], i) => (
          <li key={c} className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
            <Code tone={t}>{c}</Code>
            <div className="grid gap-1">
              <span className="truncate text-caption-1-medium text-text-primary">{n}</span>
              <span className="block h-1.5 overflow-hidden rounded-full bg-chart-track">
                <span className="fx-bar block h-full rounded-full" style={{ ...vars({ "--i": i }), width: `${(v / rows[0][2]) * 100}%`, background: chart(t) }} />
              </span>
            </div>
            <span className="text-body-2-semibold text-text-primary tabular-nums">{v}%</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 25 · Radial bars · 1:1. Arcs: seven spokes grow outward around the
   centre in a sweep, one per weekday. */
export function RadialBars() {
  const vals = [62, 78, 91, 84, 70, 38, 29];
  return (
    <FxCard label="Orders by weekday" className="flex aspect-square flex-col p-6">
      <Head title="Orders by weekday" sub="Average, last 12 weeks" icon={RiDonutChartLine} tone={4} />
      <svg viewBox="-110 -110 220 220" className="mx-auto mt-2 w-full max-w-[16rem] flex-1" aria-hidden>
        <circle r="28" className="fill-background-secondary-default" />
        {vals.map((v, i) => {
          const ang = (i / vals.length) * 360 - 90;
          const len = 30 + (v / 100) * 66;
          return (
            <g key={i} transform={`rotate(${ang})`}>
              <rect x="32" y="-9" width="66" height="18" rx="9" className="fill-background-secondary-default" />
              <rect x="32" y="-9" width={len - 30} height="18" rx="9" fill={chart(v > 80 ? 1 : v > 50 ? 2 : 5)} className="db-grow" style={vars({ "--i": i, "--step": "70ms", "--o": "left center" })} />
            </g>
          );
        })}
        {vals.map((_, i) => {
          const ang = ((i / vals.length) * 360 - 90) * (Math.PI / 180);
          return <text key={i} x={(Math.cos(ang) * 106).toFixed(2)} y={(Math.sin(ang) * 106 + 3).toFixed(2)} textAnchor="middle" className="fill-text-tertiary text-caption-2-semibold">{WEEK[i][0]}</text>;
        })}
        <text y="5" textAnchor="middle" className="fill-text-primary text-caption-1-bold">Wed</text>
      </svg>
    </FxCard>
  );
}

/* 26 · Candlestick · price. Timing: candles appear left to right at a
   fixed beat, like a market printing one session at a time. */
export function Candles() {
  const r = seeded(19);
  let p = 120;
  const data = Array.from({ length: 28 }, () => {
    const o = p;
    const c = o + (r() - 0.46) * 8;
    const h = Math.max(o, c) + r() * 4;
    const l = Math.min(o, c) - r() * 4;
    p = c;
    return { o, c, h, l };
  });
  const lo = Math.min(...data.map((d) => d.l));
  const hi = Math.max(...data.map((d) => d.h));
  const y = (v: number) => 180 - ((v - lo) / (hi - lo)) * 170;
  const last = data[data.length - 1];
  return (
    <FxCard label="Share price" className="flex flex-col gap-3 p-6">
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>ACME · NASDAQ</Eyebrow>
          <p className="text-title-1-semibold text-text-primary tabular-nums">${last.c.toFixed(2)}</p>
        </div>
        <Delta value={((last.c - data[0].o) / data[0].o) * 100} className="text-body-semibold" />
      </div>
      <svg viewBox="0 0 280 186" className="w-full" aria-hidden>
        {data.map((d, i) => {
          const up = d.c >= d.o;
          const x = i * 10 + 5;
          return (
            <g key={i} className="db-pop" style={vars({ "--i": i, "--step": "40ms" })}>
              <line x1={x} x2={x} y1={y(d.h)} y2={y(d.l)} stroke={up ? chart(1) : chart(5)} strokeWidth="1.2" />
              <rect x={x - 3} width="6" y={y(Math.max(d.o, d.c))} height={Math.max(1.5, Math.abs(y(d.o) - y(d.c)))} rx="1" fill={up ? chart(1) : chart(5)} />
            </g>
          );
        })}
        <line x1="0" x2="280" y1={y(last.c)} y2={y(last.c)} className="stroke-text-tertiary" strokeDasharray="2 4" />
      </svg>
    </FxCard>
  );
}

/* 27 · Scatter with quadrants. Squash & stretch: each bubble pops in with a
   squash; quadrant labels stay still so the motion has a frame. */
export function ScatterQuadrant() {
  const r = seeded(23);
  const pts = Array.from({ length: 26 }, () => ({ x: r() * 100, y: r() * 100, s: 4 + r() * 9 }));
  return (
    <FxCard label="Feature adoption vs satisfaction" className="flex flex-col gap-3 p-6">
      <h3 className="text-body-semibold text-text-primary">Adoption × satisfaction</h3>
      <div className="relative aspect-[4/3]">
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 overflow-hidden rounded-2xl border border-separator-border">
          {["Polish", "Stars", "Retire", "Promote"].map((q, i) => (
            <span key={q} className={cx("p-2 text-caption-2-semibold text-text-tertiary", i === 1 && "bg-status-lime-background/50 text-end", i === 3 && "text-end", i > 1 && "flex items-end", i % 2 === 1 && "justify-end")}>{q}</span>
          ))}
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {pts.map((p, i) => (
            <ellipse key={i} cx={p.x} cy={100 - p.y} rx={p.s / 3.4} ry={p.s / 2.6} fill={chart(p.x > 50 && p.y > 50 ? 1 : p.x < 50 && p.y < 50 ? 5 : 3)} opacity="0.75" className="db-pop" style={vars({ "--i": i, "--step": "35ms" })} />
          ))}
        </svg>
      </div>
      <div className="flex justify-between text-caption-2-medium text-text-tertiary"><span>← Low adoption</span><span>High adoption →</span></div>
    </FxCard>
  );
}

/* 28 · Waterfall P&L. Overlapping action: each step hangs from the last,
   so they arrive as a chain, not all at once. */
export function Waterfall() {
  const steps = [
    { l: "Revenue", v: 100, kind: "total" },
    { l: "COGS", v: -38, kind: "neg" },
    { l: "Opex", v: -27, kind: "neg" },
    { l: "R&D", v: -14, kind: "neg" },
    { l: "Other", v: 6, kind: "pos" },
    { l: "Profit", v: 27, kind: "total" },
  ] as const;
  let run = 0;
  const bars = steps.map((s) => {
    if (s.kind === "total") {
      run = s.v;
      return { ...s, from: 0, to: s.v };
    }
    const from = run;
    run += s.v;
    return { ...s, from: Math.min(from, run), to: Math.max(from, run) };
  });
  return (
    <FxCard label="Profit waterfall" className="flex flex-col gap-4 p-6">
      <Head title="From revenue to profit" sub="Q4, $M" icon={RiBarChart2Line} tone={2} />
      <div className="flex h-48 items-stretch gap-3">
        {bars.map((b, i) => (
          <div key={b.l} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="relative w-full flex-1">
              <span
                className="fx-bar-y absolute inset-x-0 rounded-md"
                style={{ ...vars({ "--i": i * 2 }), bottom: `${b.from}%`, height: `${b.to - b.from}%`, background: b.kind === "total" ? chart(1) : b.kind === "neg" ? chart(5) : chart(3) }}
              />
              <span className="absolute inset-x-0 text-center text-caption-2-bold text-text-primary tabular-nums" style={{ bottom: `calc(${b.to}% + 4px)` }}>{b.v > 0 && b.kind !== "total" ? "+" : ""}{b.v}</span>
            </div>
            <span className="truncate text-caption-2-medium text-text-tertiary">{b.l}</span>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 29 · Calendar contributions · year. Overlapping action: weeks fill in
   column by column — the year assembling itself. */
export function YearContrib() {
  const r = seeded(41);
  const weeks = 52;
  return (
    <FxCard label="Deploys per day this year" className="flex flex-col gap-3 p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-body-semibold text-text-primary">2,184 deploys in 2026</h3>
        <span className="text-caption-1-medium text-text-tertiary">Longest streak 41 days</span>
      </div>
      <div className="overflow-x-auto">
        <div className="grid w-max grid-flow-col grid-rows-7 gap-[3px]" role="img" aria-label="Contribution calendar">
          {Array.from({ length: weeks * 7 }, (_, i) => {
            const w = Math.floor(i / 7);
            const v = r();
            const lvl = v > 0.85 ? 4 : v > 0.6 ? 3 : v > 0.35 ? 2 : v > 0.15 ? 1 : 0;
            return <span key={i} className="db-cell size-[11px] rounded-[3px]" style={{ ...vars({ "--i": w, "--step": "16ms" }), background: lvl ? `color-mix(in srgb, var(--color-chart-1) ${lvl * 25}%, var(--color-background-secondary-default))` : "var(--color-background-secondary-default)" }} />;
          })}
        </div>
      </div>
      <div className="flex justify-between text-caption-2-medium text-text-tertiary">
        {MONTHS.filter((_, i) => i % 2 === 0).map((m) => <span key={m}>{m}</span>)}
      </div>
    </FxCard>
  );
}

/* 30 · Sankey · traffic to outcome. Secondary action: dashes flow along
   every ribbon while the nodes, the primary read, stay put. */
export function Sankey() {
  const src = [["Search", 46, 1], ["Social", 28, 2], ["Email", 26, 3]] as const;
  const dst = [["Signed up", 58, 4], ["Bounced", 42, 5]] as const;
  const links = [[0, 0, 30], [0, 1, 16], [1, 0, 12], [1, 1, 16], [2, 0, 16], [2, 1, 10]] as const;
  const ys = (list: readonly (readonly [string, number, number])[]) => {
    let y = 10;
    return list.map(([, v]) => {
      const top = y;
      y += v * 1.9 + 12;
      return top;
    });
  };
  const sy = ys(src);
  const dy = ys(dst);
  const so = sy.map((v) => v);
  const doff = dy.map((v) => v);
  return (
    <FxCard label="Traffic flow" className="flex flex-col gap-3 p-6">
      <h3 className="text-body-semibold text-text-primary">Where visits go</h3>
      <svg viewBox="0 0 320 220" className="w-full" aria-hidden>
        {links.map(([s, d, v], i) => {
          const h = v * 1.9;
          const y1 = so[s] + h / 2;
          const y2 = doff[d] + h / 2;
          so[s] += h;
          doff[d] += h;
          return (
            <g key={i}>
              <path d={`M84,${y1} C160,${y1} 160,${y2} 236,${y2}`} fill="none" stroke={chart(src[s][2])} strokeWidth={h} opacity="0.22" />
              <path d={`M84,${y1} C160,${y1} 160,${y2} 236,${y2}`} fill="none" stroke={chart(src[s][2])} strokeWidth="1.5" className="db-flow" opacity="0.8" style={{ animationDuration: `${1.2 + i * 0.15}s` }} />
            </g>
          );
        })}
        {src.map(([l, v, t], i) => (
          <g key={l}>
            <rect x="72" y={sy[i]} width="12" height={v * 1.9} rx="3" fill={chart(t)} />
            <text x="64" y={sy[i] + v * 0.95 + 4} textAnchor="end" className="fill-text-secondary text-caption-2-semibold">{l}</text>
          </g>
        ))}
        {dst.map(([l, v, t], i) => (
          <g key={l}>
            <rect x="236" y={dy[i]} width="12" height={v * 1.9} rx="3" fill={chart(t)} />
            <text x="256" y={dy[i] + v * 0.95 + 4} className="fill-text-secondary text-caption-2-semibold">{l}</text>
          </g>
        ))}
      </svg>
    </FxCard>
  );
}

/* 31 · Bullet chart · KPIs vs targets. Anticipation: target ticks appear
   first; the measure runs up to meet them. */
export function BulletChart() {
  const rows = [
    ["Revenue", 82, 90, 1],
    ["Profit", 64, 60, 2],
    ["New logos", 48, 70, 4],
    ["NRR", 112 / 1.3, 100 / 1.3, 3],
  ] as const;
  return (
    <FxCard label="Targets" className="flex flex-col gap-4 p-6">
      <h3 className="text-body-semibold text-text-primary">Against target</h3>
      {rows.map(([l, v, t, tone], i) => (
        <div key={l} className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
          <span className="text-caption-1-medium text-text-secondary">{l}</span>
          <div className="relative h-6 overflow-hidden rounded-md bg-[linear-gradient(90deg,var(--color-background-tertiary-default)_0_50%,var(--color-background-secondary-default)_50%_80%,var(--color-background-primary-hover)_80%)]">
            <span className="fx-bar absolute inset-y-1.5 start-0 rounded-sm" style={{ ...vars({ "--i": i + 3 }), width: `${v}%`, background: chart(tone) }} />
            <span className="fx-pop absolute inset-y-0.5 w-[3px] rounded-full bg-text-primary" style={{ insetInlineStart: `${t}%`, animationDelay: `${i * 60}ms` }} />
          </div>
        </div>
      ))}
      <p className="text-caption-1-medium text-text-tertiary">Bar = actual · tick = target · bands = poor / ok / good</p>
    </FxCard>
  );
}

/* 32 · Treemap · storage. Staging: the biggest tile lands first, so the
   eye knows where the space went before reading labels. */
export function Treemap() {
  return (
    <FxCard label="Storage by type" className="flex flex-col gap-3 p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-body-semibold text-text-primary">Storage</h3>
        <span className="text-caption-1-medium text-text-tertiary">1.82 of 2 TB</span>
      </div>
      <div className="grid aspect-[16/10] grid-cols-12 grid-rows-5 gap-1.5">
        {[
          ["Video", "812 GB", "col-span-6 row-span-5", 1],
          ["Images", "420 GB", "col-span-6 row-span-2", 2],
          ["Backups", "260 GB", "col-span-6 row-span-2", 3],
          ["Docs", "180 GB", "col-span-3 row-span-1", 4],
          ["Other", "148 GB", "col-span-3 row-span-1", 5],
        ].map(([l, v, c, t], i) => (
          <div key={l} className={cx("db-pop flex min-w-0 flex-col justify-end rounded-xl px-2.5 py-1.5", c as string, i > 2 && "flex-row items-center gap-1.5")} style={{ ...vars({ "--i": i, "--step": "90ms" }), background: `color-mix(in srgb, ${chart(t as number)} 70%, var(--color-background-primary-default))` }}>
            <p className="truncate text-caption-1-bold text-text-primary">{l}</p>
            <p className={cx("truncate text-caption-2-medium text-text-secondary", i > 2 && "hidden 2xl:block")}>{v}</p>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 33 · Radar · product vs competitor. Arcs: both polygons draw around the
   centre; ours lands a beat after theirs (staging). */
export function Radar() {
  const axes = ["Speed", "Price", "Support", "Design", "Integrations", "Security"];
  const ours = [0.9, 0.6, 0.85, 0.95, 0.7, 0.8];
  const theirs = [0.6, 0.85, 0.55, 0.6, 0.8, 0.7];
  const pt = (v: number, i: number) => {
    const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
    return `${(Math.cos(a) * v * 80).toFixed(1)},${(Math.sin(a) * v * 80).toFixed(1)}`;
  };
  const poly = (vs: number[]) => `M${vs.map(pt).join(" L")} Z`;
  return (
    <FxCard label="Competitive comparison" className="flex flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-body-semibold text-text-primary">Us vs. Competitor</h3>
        <div className="flex gap-3 text-caption-1-medium text-text-secondary">
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-chart-1" />Us</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-chart-5" />Them</span>
        </div>
      </div>
      <svg viewBox="-115 -100 230 200" className="w-full" aria-hidden>
        {[0.25, 0.5, 0.75, 1].map((g) => <path key={g} d={poly(axes.map(() => g))} fill="none" className="stroke-separator-border" />)}
        {axes.map((a, i) => {
          const [x, y] = pt(1.18, i).split(",").map(Number);
          return <text key={a} x={x} y={y + 3} textAnchor="middle" className="fill-text-tertiary text-caption-2-semibold">{a}</text>;
        })}
        <path d={poly(theirs)} fill={chart(5)} fillOpacity="0.15" stroke={chart(5)} strokeWidth="2" pathLength={1} className="fx-draw" style={vars({ "--len": 1, "--to": 0 })} />
        <path d={poly(ours)} fill={chart(1)} fillOpacity="0.2" stroke={chart(1)} strokeWidth="2.5" pathLength={1} className="fx-draw" style={{ ...vars({ "--len": 1, "--to": 0 }), animationDelay: "600ms" }} />
      </svg>
    </FxCard>
  );
}

/* 34 · Histogram · response time. Follow-through: columns overshoot and
   settle, and the p95 marker drops in last like a pin. */
export function Histogram() {
  const bins = [4, 12, 28, 46, 62, 54, 38, 24, 14, 9, 6, 4, 3, 2, 2, 1];
  const max = Math.max(...bins);
  return (
    <FxCard label="Response time distribution" className="flex flex-col gap-3 p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-body-semibold text-text-primary">Latency</h3>
        <span className="text-caption-1-medium text-text-tertiary">p50 142ms · p95 <span className="text-text-primary">388ms</span></span>
      </div>
      <div className="relative flex h-40 items-end gap-[3px]">
        {bins.map((b, i) => (
          <span key={i} className="fx-bar-y flex-1 rounded-t-[4px]" style={{ ...vars({ "--i": i }), height: `${(b / max) * 100}%`, background: i >= 10 ? chart(5) : chart(2) }} />
        ))}
        <span className="db-drop absolute inset-y-0 w-px bg-text-primary" style={{ insetInlineStart: `${(10 / bins.length) * 100}%` }} aria-hidden>
          <span className="absolute -top-1 -translate-x-1/2 rounded bg-text-primary px-1 text-caption-2-bold text-background-primary-default rtl:translate-x-1/2">p95</span>
        </span>
      </div>
      <div className="flex justify-between text-caption-2-medium text-text-tertiary"><span>0ms</span><span>400ms</span><span>800ms+</span></div>
    </FxCard>
  );
}

/* 35 · Multi-series toggle. Slow in / out: toggling a series fades and
   eases its line rather than snapping it in or out. */
export function MultiSeries() {
  const defs = [
    { id: "web", label: "Web", tone: 1, seed: 3 },
    { id: "ios", label: "iOS", tone: 2, seed: 9 },
    { id: "android", label: "Android", tone: 4, seed: 15 },
  ];
  const [on, setOn] = useState<Record<string, boolean>>({ web: true, ios: true, android: false });
  const lines = useMemo(() => defs.map((d) => ({ ...d, path: linePath(series(30, d.seed, 50, 8, 0.4), 500, 160, 8, 20, 90).d })), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <FxCard label="Active users by platform" className="flex flex-col gap-4 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-body-semibold text-text-primary">Daily active by platform</h3>
        <div className="flex gap-1.5">
          {defs.map((d) => (
            <button key={d.id} type="button" aria-pressed={on[d.id]} onClick={() => setOn((s) => ({ ...s, [d.id]: !s[d.id] }))} className={cx("inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-caption-1-semibold transition-colors", on[d.id] ? "border-transparent bg-background-secondary-default text-text-primary" : "border-border-button-default text-text-tertiary", FOCUS)}>
              <span className="size-2 rounded-full transition-transform duration-300" style={{ background: chart(d.tone), transform: on[d.id] ? "scale(1)" : "scale(0.5)" }} />
              {d.label}
            </button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 500 160" preserveAspectRatio="none" className="h-44 w-full" aria-hidden>
        {lines.map((l) => (
          <path key={l.id} d={l.path} fill="none" strokeWidth="2.5" stroke={chart(l.tone)} style={{ opacity: on[l.id] ? 1 : 0, transform: on[l.id] ? "none" : "translateY(10px)", transition: "opacity 400ms var(--fx-in-out), transform 500ms var(--fx-in-out)" }} />
        ))}
      </svg>
    </FxCard>
  );
}

/* 36 · Pie of pies · 3 mini donuts. Overlapping action: three donuts sweep
   in sequence, each picking up as the last one finishes. */
export function MiniDonuts() {
  const sets = [
    { l: "Desktop", v: 58, tone: 1 },
    { l: "Mobile", v: 34, tone: 2 },
    { l: "Tablet", v: 8, tone: 4 },
  ];
  return (
    <FxCard label="Device share" className="flex flex-col gap-4 p-6">
      <Head title="Device share" sub="Sessions, this month" icon={RiPieChart2Line} tone={1} />
      <div className="grid grid-cols-3 gap-3">
        {sets.map((s, i) => (
          <div key={s.l} className="flex flex-col items-center gap-2">
            <svg viewBox="0 0 80 80" className="w-full max-w-[6rem] -rotate-90" aria-hidden>
              <circle cx="40" cy="40" r="32" fill="none" strokeWidth="9" className="stroke-chart-track" />
              <circle cx="40" cy="40" r="32" fill="none" strokeWidth="9" strokeLinecap="round" pathLength={100} stroke={chart(s.tone)} className="fx-draw" style={{ ...vars({ "--len": 100, "--to": 100 - s.v }), animationDelay: `${200 + i * 450}ms` }} />
            </svg>
            <div className="text-center">
              <p className="text-headline-semibold text-text-primary tabular-nums">{s.v}%</p>
              <p className="text-caption-1-medium text-text-tertiary">{s.l}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-caption-1-medium text-text-tertiary">{int(412840)} sessions · mobile up <span className="text-status-lime-text">+4.1 pp</span></p>
    </FxCard>
  );
}
