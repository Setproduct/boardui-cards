"use client";

import type { ReactNode } from "react";
import { cx } from "@/utils/cx";
import { ShotImg } from "@/components/application/gallery/fx-kit";

export {
  AVATARS,
  CountUp,
  Delta,
  Eyebrow,
  Faces,
  FOCUS,
  FxCard,
  HoldButton,
  Mono,
  Odometer,
  Ring,
  Seg,
  Spark,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";

/** Every Health photo lives in /public/health and is named by slug. */
export const img = (slug: string) => `/health/${slug}.webp`;

/* eslint-disable @next/next/no-img-element */
/** Full-bleed photo that fills its positioned parent. */
export function Shot({ slug, className, alt = "" }: { slug: string; className?: string; alt?: string }) {
  return <ShotImg src={img(slug)} alt={alt} className={cx("fx-photo", className)} />;
}

/** A photo block with its own aspect ratio, for cards that stack media over text. */
export function Media({ slug, ratio, className, children }: { slug: string; ratio: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cx("relative overflow-hidden", className)} style={{ aspectRatio: ratio }}>
      <Shot slug={slug} />
      {children}
    </div>
  );
}

/** Minutes → "1h 24m" / "42m". */
export const hm = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
};

/** Seconds → "4:05". */
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.max(0, seconds) % 60).padStart(2, "0")}`;

/** A labelled number in the small-stat style used across the family. */
export function Stat({ label, value, unit, className }: { label: string; value: ReactNode; unit?: string; className?: string }) {
  return (
    <div className={cx("min-w-0", className)}>
      <p className="truncate text-caption-1-medium text-text-tertiary">{label}</p>
      <p className="text-headline-semibold text-text-primary tabular-nums">
        {value}
        {unit ? <span className="ms-0.5 text-caption-1-medium text-text-tertiary">{unit}</span> : null}
      </p>
    </div>
  );
}

/**
 * Three concentric activity rings (move / exercise / stand), each one drawn
 * after the last so they read as three goals, not one chart.
 */
export function TripleRing({ values, size = 140, width = 13, children }: { values: [number, number, number]; size?: number; width?: number; children?: ReactNode }) {
  const tones = ["stroke-chart-3", "stroke-chart-2", "stroke-chart-4"];
  const gap = 3;
  return (
    <div className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90" aria-hidden>
        {values.map((pct, i) => {
          const r = (size - width) / 2 - i * (width + gap);
          const c = 2 * Math.PI * r;
          return (
            <g key={i}>
              <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={width} className="stroke-chart-track" />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                strokeWidth={width}
                strokeLinecap="round"
                className={cx("fx-draw", tones[i])}
                style={{ ["--len" as string]: c, ["--to" as string]: c * (1 - Math.min(1, pct)), animationDelay: `${200 + i * 220}ms` }}
              />
            </g>
          );
        })}
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  );
}
