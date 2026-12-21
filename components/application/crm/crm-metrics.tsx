"use client";

import { useState } from "react";
import { RiArrowDownLine } from "@/components/foundations/icons/remix/RiArrowDownLine";
import { RiArrowUpLine } from "@/components/foundations/icons/remix/RiArrowUpLine";
import { RiTrophyLine } from "@/components/foundations/icons/remix/RiTrophyLine";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { useCountUp } from "@/hooks/use-count-up";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, usd, vars } from "@/components/application/gallery/fx-kit";
import { Img } from "@/components/foundations/image/img";

/* 13 — Revenue KPI, wide 2:1. Number counts up, sparkline draws in. */
const SERIES = {
  month: [42, 48, 45, 52, 58, 55, 63, 61, 70, 74, 72, 81],
  quarter: [120, 132, 128, 150, 162, 171, 168, 190, 204, 198, 220, 236],
};

export function RevenueKpi() {
  const [range, setRange] = useState<"month" | "quarter">("month");
  const data = SERIES[range];
  const total = range === "month" ? 812400 : 2436000;
  const shown = useCountUp(total, 700);
  const max = Math.max(...data);
  const min = Math.min(...data);
  const points = data.map((v, i) => `${(i / (data.length - 1)) * 300},${90 - ((v - min) / (max - min)) * 76}`);
  const line = `M${points.join(" L")}`;
  const area = `${line} L300,100 L0,100 Z`;
  return (
    <FxCard label="Closed revenue" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-body-medium text-text-secondary">Closed revenue</p>
          <p className="mt-1 text-display-4-semibold text-text-primary tabular-nums">{usd(shown)}</p>
          <p className="mt-1 inline-flex items-center gap-0.5 text-body-2-semibold text-status-lime-text">
            <RiArrowUpLine className="size-3.5" aria-hidden /> 18.2% vs last {range}
          </p>
        </div>
        <SegmentedControl
          aria-label="Range"
          selectedKeys={[range]}
          onSelectionChange={(keys) => {
            const next = [...(keys as Set<string>)][0];
            if (next === "month" || next === "quarter") setRange(next);
          }}
        >
          <SegmentedControlItem id="month">Month</SegmentedControlItem>
          <SegmentedControlItem id="quarter">Quarter</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <svg key={range} viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-4 h-28 w-full" aria-hidden>
        <defs>
          <linearGradient id="fx-rev-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#fx-rev-fill)" className="fx-fade-late" style={{ animationDelay: "700ms" }} />
        <path d={line} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="fx-draw stroke-chart-1" style={vars({ "--len": 1, "--to": 0 })} />
      </svg>
    </FxCard>
  );
}

/* 14 — Funnel. Bars spring out with overshoot (follow-through). */
const FUNNEL = [
  { stage: "Visitors", value: 48200 },
  { stage: "Leads", value: 6120 },
  { stage: "MQL", value: 2140 },
  { stage: "SQL", value: 880 },
  { stage: "Won", value: 212 },
];

export function FunnelCard() {
  return (
    <FxCard label="Conversion funnel" className="p-5">
      <p className="text-body-medium text-text-secondary">Funnel · Q4</p>
      <p className="mt-1 text-title-2-semibold text-text-primary">0.44% visitor → won</p>
      <ul className="mt-5 flex flex-col items-center gap-1.5" role="list">
        {FUNNEL.map((row, index) => {
          const width = 100 - index * 17;
          const next = FUNNEL[index + 1];
          return (
            <li key={row.stage} className="flex w-full flex-col items-center">
              <div
                className="fx-bar flex h-10 items-center justify-between rounded-xl px-3 text-text-white !origin-center"
                style={vars({ width: `${width}%`, "--i": index, background: `var(--color-chart-${index + 1})` })}
              >
                <span className="text-body-2-semibold">{row.stage}</span>
                <span className="text-body-2-semibold tabular-nums">{row.value.toLocaleString("en-US")}</span>
              </div>
              {next ? (
                <span className="py-0.5 text-caption-2-semibold text-text-tertiary tabular-nums">
                  ↓ {((next.value / row.value) * 100).toFixed(1)}%
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 15 — Leaderboard, tall 3:4. Podium for the top three, list for the rest. */
const REPS = [
  { name: "Jaydon", src: AVATARS.jaydon, value: 412 },
  { name: "Livia", src: AVATARS.livia, value: 388 },
  { name: "John", src: AVATARS.john, value: 351 },
  { name: "Maria", src: AVATARS.maria, value: 296 },
  { name: "Michael", src: AVATARS.michael, value: 270 },
];

export function Leaderboard() {
  const podium = [REPS[1], REPS[0], REPS[2]];
  const heights = ["h-16", "h-24", "h-12"];
  return (
    <FxCard label="Sales leaderboard" className="flex flex-col p-5">
      <p className="inline-flex items-center gap-1.5 text-body-medium text-text-secondary">
        <RiTrophyLine className="fx-wiggle size-4 text-chart-4" aria-hidden /> November leaderboard
      </p>
      <div className="mt-4 grid grid-cols-3 items-end gap-2">
        {podium.map((rep, index) => (
          <div key={rep.name} className="flex flex-col items-center gap-1.5">
            <Img src={rep.src} alt="" className={cx("rounded-full object-cover ring-2", index === 1 ? "size-14 ring-chart-4" : "size-11 ring-border-button-default")} />
            <p className="text-body-2-semibold text-text-primary">{rep.name}</p>
            <p className="text-caption-1-regular text-text-tertiary tabular-nums">${rep.value}k</p>
            <div className={cx("fx-bar-y flex w-full items-start justify-center rounded-t-xl pt-1.5 text-title-3-bold", heights[index], index === 1 ? "bg-chart-4 text-text-white" : "bg-background-tertiary-default text-text-secondary")} style={vars({ "--i": [1, 0, 2][index] })}>
              {[2, 1, 3][index]}
            </div>
          </div>
        ))}
      </div>
      <ul className="fx-stagger mt-3 flex flex-col divide-y divide-separator-border" role="list">
        {REPS.slice(3).map((rep, index) => (
          <li key={rep.name} className="flex items-center gap-2.5 py-2" style={vars({ "--i": index + 4 })}>
            <span className="w-4 text-caption-1-semibold text-text-tertiary">{index + 4}</span>
            <Img src={rep.src} alt="" className="size-6 rounded-full object-cover" />
            <span className="text-body-medium text-text-primary">{rep.name}</span>
            <span className="ms-auto text-body-2-medium text-text-secondary tabular-nums">${rep.value}k</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 16 — Quota gauge, half-donut. Needle swings past and settles. */
export function QuotaGauge() {
  const pct = 0.78;
  const arc = Math.PI * 80;
  return (
    <FxCard label="Team quota 78%" className="flex flex-col items-center p-5 text-center">
      <p className="self-start text-body-medium text-text-secondary">Team quota · Q4</p>
      <svg viewBox="0 0 200 116" className="mt-3 w-full max-w-60" aria-hidden>
        <path d="M20,100 A80,80 0 0 1 180,100" fill="none" strokeWidth="18" strokeLinecap="round" className="stroke-chart-track" />
        <path d="M20,100 A80,80 0 0 1 180,100" fill="none" strokeWidth="18" strokeLinecap="round" className="fx-draw stroke-chart-2" style={vars({ "--len": arc, "--to": arc * (1 - pct) })} />
      </svg>
      <p className="-mt-12 text-display-4-semibold text-text-primary tabular-nums">78%</p>
      <p className="text-body-regular text-text-secondary">{usd(1560000)} of {usd(2000000)}</p>
      <div className="mt-4 grid w-full grid-cols-2 gap-2 text-start">
        <div className="rounded-xl bg-background-secondary-default p-3">
          <p className="text-caption-1-medium text-text-tertiary">Pace</p>
          <p className="text-headline-semibold text-status-lime-text">+6% ahead</p>
        </div>
        <div className="rounded-xl bg-background-secondary-default p-3">
          <p className="text-caption-1-medium text-text-tertiary">Days left</p>
          <p className="text-headline-semibold text-text-primary">30</p>
        </div>
      </div>
    </FxCard>
  );
}

/* 17 — Activity heatmap, ultra-wide. Calls per hour, a GitHub-style grid. */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const HOURS = Array.from({ length: 10 }, (_, i) => i + 8);
const heat = (d: number, h: number) => {
  const peak = Math.exp(-((h - 11) ** 2) / 6) + 0.7 * Math.exp(-((h - 15) ** 2) / 4);
  return Math.min(4, Math.round(peak * 3.2 + ((d * 7 + h * 3) % 5) * 0.2 - (d === 4 && h > 14 ? 1.5 : 0)));
};

export function ActivityHeatmap() {
  return (
    <FxCard label="Best time to call heatmap" className="p-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-body-medium text-text-secondary">Best time to call</p>
          <p className="mt-1 text-title-3-semibold text-text-primary">Tue–Thu, 10–12 · 3.4× connect rate</p>
        </div>
        <div className="flex items-center gap-1 text-caption-1-medium text-text-tertiary">
          Less
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className="size-3 rounded-[3px] bg-chart-1" style={{ opacity: level === 0 ? 0.08 : level * 0.24 }} />
          ))}
          More
        </div>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-separate border-spacing-1">
          <thead>
            <tr>
              <th className="w-8" />
              {HOURS.map((h) => (
                <th key={h} scope="col" className="text-caption-2-medium text-text-tertiary">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS.map((day, d) => (
              <tr key={day}>
                <th scope="row" className="text-start text-caption-1-medium text-text-tertiary">{day}</th>
                {HOURS.map((h, i) => {
                  const level = heat(d, h);
                  return (
                    <td key={h} className="p-0">
                      <span
                        title={`${day} ${h}:00 — level ${level}`}
                        className="fx-bar-y block h-6 min-w-5 rounded-md bg-chart-1 transition-transform duration-150 hover:scale-110"
                        style={vars({ opacity: level === 0 ? 0.08 : level * 0.24, "--i": d + i })}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FxCard>
  );
}

/* 18 — Win/loss split, compact 1:1. Two numbers fighting over one bar. */
export function WinLoss() {
  const won = 64;
  return (
    <FxCard label="Win rate 64%" className="flex aspect-square flex-col p-5">
      <p className="text-body-medium text-text-secondary">Win rate · last 90d</p>
      <div className="my-auto grid grid-cols-2 gap-3">
        <div>
          <p className="text-display-3-semibold text-status-lime-text tabular-nums">{won}%</p>
          <p className="text-body-2-medium text-text-secondary">Won · 48 deals</p>
        </div>
        <div className="text-end">
          <p className="text-display-3-semibold text-text-tertiary tabular-nums">{100 - won}%</p>
          <p className="text-body-2-medium text-text-secondary">Lost · 27 deals</p>
        </div>
      </div>
      <div className="flex h-3 gap-1">
        <span className="fx-bar rounded-full bg-status-lime-text" style={{ flex: won }} />
        <span className="fx-bar rounded-full bg-background-tertiary-default !origin-right" style={vars({ flex: 100 - won, "--i": 3 })} />
      </div>
      <p className="mt-3 inline-flex items-center gap-1 text-caption-1-medium text-text-tertiary">
        <RiArrowDownLine className="size-3.5 text-status-rose-text" aria-hidden /> Top loss reason: price (41%)
      </p>
    </FxCard>
  );
}

/* 19 — Pipeline by stage, horizontal bars with a stacked legend. */
const PIPE = [
  { stage: "Qualified", value: 820000 },
  { stage: "Demo", value: 640000 },
  { stage: "Proposal", value: 410000 },
  { stage: "Negotiation", value: 286000 },
];

export function PipelineBars() {
  const max = PIPE[0].value;
  const total = PIPE.reduce((s, p) => s + p.value, 0);
  return (
    <FxCard label="Open pipeline by stage" className="p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-body-medium text-text-secondary">Open pipeline</p>
        <p className="text-title-3-semibold text-text-primary tabular-nums">{usd(total, true)}</p>
      </div>
      <div className="mt-3 flex h-2 overflow-hidden rounded-full">
        {PIPE.map((p, i) => (
          <span key={p.stage} className="fx-bar h-full" style={vars({ flex: p.value, background: `var(--color-chart-${i + 1})`, "--i": i })} />
        ))}
      </div>
      <ul className="mt-5 flex flex-col gap-3" role="list">
        {PIPE.map((p, i) => (
          <li key={p.stage} className="grid grid-cols-[6rem_1fr_auto] items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-body-2-medium text-text-secondary">
              <span className="size-2 rounded-full" style={{ background: `var(--color-chart-${i + 1})` }} aria-hidden />
              {p.stage}
            </span>
            <span className="h-6 rounded-md bg-background-secondary-default">
              <span className="fx-bar block h-full rounded-md" style={vars({ width: `${(p.value / max) * 100}%`, background: `var(--color-chart-${i + 1})`, "--i": i + 2 })} />
            </span>
            <span className="w-14 text-end text-body-2-semibold text-text-primary tabular-nums">{usd(p.value, true)}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}
