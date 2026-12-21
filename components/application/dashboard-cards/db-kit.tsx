"use client";

import { useEffect, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { cx } from "@/utils/cx";
import { vars } from "@/components/application/gallery/fx-kit";

export {
  AVATARS,
  CountUp,
  Delta,
  Eyebrow,
  FOCUS,
  FxCard,
  Faces,
  HoldButton,
  Odometer,
  Ring,
  Seg,
  Spark,
  money,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";

type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

/** Every Dashboard photo lives in /public/dashboard and is named by slug. */
export const img = (slug: string) => `/dashboard/${slug}.webp`;

/* eslint-disable @next/next/no-img-element */
/** Full-bleed photo that fills its positioned parent. */
export function Shot({ slug, className, alt = "", style }: { slug: string; className?: string; alt?: string; style?: CSSProperties }) {
  return <img src={img(slug)} alt={alt} loading="lazy" decoding="async" className={cx("fx-photo", className)} style={style} />;
}

/** A photo block with its own aspect ratio, for cards that stack media over text. */
export function Media({ slug, ratio, className, children }: { slug: string; ratio?: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cx("db-photo-dim relative overflow-hidden", className)} style={ratio ? { aspectRatio: ratio } : undefined}>
      <Shot slug={slug} />
      {children}
    </div>
  );
}

/** The header every non-photo card shares: icon tile, title, subline, an action slot. */
export function Head({
  title,
  sub,
  icon: IconCmp,
  tone = 1,
  action,
  className,
}: {
  title: string;
  sub?: ReactNode;
  icon?: Icon;
  tone?: number;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("flex items-start gap-3", className)}>
      {IconCmp ? (
        <span className="grid size-9 shrink-0 place-items-center rounded-xl" style={tint(tone)} aria-hidden>
          <IconCmp className="size-[18px]" aria-hidden />
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-body-semibold text-text-primary">{title}</h3>
        {sub ? <p className="truncate text-caption-1-medium text-text-tertiary">{sub}</p> : null}
      </div>
      {action}
    </div>
  );
}

/** A pulsing live dot. Colour comes from the parent's text colour. */
export function Live({ className }: { className?: string }) {
  return <span className={cx("db-live", className)} aria-hidden />;
}

/** Tinted ground for icon tiles and swatches — always a chart token. */
export const tint = (tone: number, pct = 22): CSSProperties => ({
  background: `color-mix(in srgb, var(--color-chart-${tone}) ${pct}%, var(--color-background-primary-default))`,
  color: `var(--color-chart-${tone}-active)`,
});

export const chart = (tone: number, active = false) => `var(--color-chart-${tone}${active ? "-active" : ""})`;

/** Ticks every `ms` while `on`. Cards use it for live counters and scrolling charts. */
export function useTick(ms: number, on = true) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(id);
  }, [ms, on]);
  return n;
}

/** Deterministic pseudo-random, so decorative data matches on server and client. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** A believable random walk: `n` points around `base`, `vol` wide, with a drift. */
export function series(n: number, seed = 1, base = 50, vol = 10, drift = 0) {
  const r = seeded(seed);
  let v = base;
  return Array.from({ length: n }, (_, i) => {
    v += (r() - 0.5) * vol + drift;
    return Math.max(1, Math.round(v * 10) / 10 + (i === 0 ? 0 : 0));
  });
}

export const num = (v: number, digits = 1) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: digits }).format(v);

export const int = (v: number) => Math.round(v).toLocaleString("en-US");

/** Points + path for a series inside a w×h box. */
export function linePath(data: number[], w: number, h: number, pad = 6, min?: number, max?: number) {
  const lo = min ?? Math.min(...data);
  const hi = max ?? Math.max(...data);
  const span = hi - lo || 1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - pad - ((v - lo) / span) * (h - pad * 2)] as const);
  /* Catmull-Rom → cubic bezier, so lines read as data, not a zig-zag. */
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return { d, pts, area: `${d} L${w},${h} L0,${h} Z` };
}

/**
 * Donut whose segments sweep in on reveal (slow in / out). Segments are
 * `pathLength=100` circles, so values are plain percentages.
 */
export function Donut({
  parts,
  play,
  size = 140,
  width = 16,
  gap = 1.2,
  active,
  onActive,
  children,
  className,
}: {
  parts: { value: number; tone: number; label?: string }[];
  play: boolean;
  size?: number;
  width?: number;
  gap?: number;
  active?: number | null;
  onActive?: (i: number | null) => void;
  children?: ReactNode;
  className?: string;
}) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const r = (size - width) / 2 - 4;
  let start = 0;
  return (
    <div className={cx("relative inline-grid shrink-0 place-items-center", className)} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90 overflow-visible" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={width} className="stroke-chart-track" />
        {parts.map((p, i) => {
          const len = (p.value / total) * 100;
          const seg = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              pathLength={100}
              strokeWidth={active === i ? width + 6 : width}
              stroke={chart(p.tone)}
              strokeDasharray={`${play ? Math.max(0, len - gap) : 0} 100`}
              strokeDashoffset={-start}
              onPointerEnter={() => onActive?.(i)}
              onPointerLeave={() => onActive?.(null)}
              style={{
                transition: `stroke-dasharray 1100ms var(--fx-in-out) ${200 + i * 120}ms, stroke-width 260ms var(--fx-spring), opacity 200ms`,
                opacity: active == null || active === i ? 1 : 0.35,
                cursor: onActive ? "pointer" : undefined,
              }}
            />
          );
          start += len;
          return seg;
        })}
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  );
}

/**
 * Semicircle gauge with a needle. The needle uses `.db-needle`: it dips back
 * (anticipation) and overshoots before it settles (follow-through).
 */
export function Gauge({
  value,
  min = 0,
  max = 100,
  bands = [
    { to: 0.33, tone: 5 },
    { to: 0.66, tone: 4 },
    { to: 1, tone: 1 },
  ],
  live,
  className,
}: {
  value: number;
  min?: number;
  max?: number;
  bands?: { to: number; tone: number }[];
  live?: boolean;
  className?: string;
}) {
  const t = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const arc = (a: number, b: number) => {
    const p = (f: number) => {
      const ang = Math.PI * (1 - f);
      return [100 + 80 * Math.cos(ang), 100 - 80 * Math.sin(ang)];
    };
    const [x1, y1] = p(a);
    const [x2, y2] = p(b);
    return `M${x1.toFixed(1)},${y1.toFixed(1)} A80,80 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}`;
  };
  let from = 0;
  return (
    <svg viewBox="0 0 200 112" className={cx("w-full", className)} aria-hidden>
      {bands.map((b, i) => {
        const d = arc(from + (i ? 0.012 : 0), b.to);
        from = b.to;
        return <path key={i} d={d} fill="none" strokeWidth="14" strokeLinecap={i === 0 || i === bands.length - 1 ? "round" : "butt"} stroke={chart(b.tone)} opacity="0.85" />;
      })}
      <g className="db-needle" data-live={live ? "" : undefined} style={vars({ "--ox": "100px", "--oy": "100px", "--from": "-96deg", "--deg": `${-90 + t * 180}deg` })}>
        <path d="M100,100 L97,96 L100,30 L103,96 Z" className="fill-text-primary" />
      </g>
      <circle cx="100" cy="100" r="7" className="fill-text-primary" />
      <circle cx="100" cy="100" r="3" className="fill-background-primary-default" />
    </svg>
  );
}

/** Two-letter country / region code chip, so geography never depends on emoji fonts. */
export function Code({ children, tone = 1 }: { children: string; tone?: number }) {
  return (
    <span dir="ltr" className="inline-grid h-6 w-8 shrink-0 place-items-center rounded-md text-caption-2-bold" style={tint(tone, 20)}>
      {children}
    </span>
  );
}

/** Thin horizontal meter on the chart track, filled with a spring (fx-bar). */
export function Meter({ value, tone = 1, i = 0, className }: { value: number; tone?: number; i?: number; className?: string }) {
  return (
    <span className={cx("block h-1.5 overflow-hidden rounded-full bg-chart-track", className)}>
      <span className="fx-bar block h-full rounded-full" style={{ ...vars({ "--i": i }), width: `${Math.min(100, value)}%`, background: chart(tone) }} />
    </span>
  );
}

export const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;
