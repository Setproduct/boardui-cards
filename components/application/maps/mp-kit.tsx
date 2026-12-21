"use client";

import type { ReactNode } from "react";
import { cx } from "@/utils/cx";
import { ShotImg } from "@/components/application/gallery/fx-kit";

export {
  AVATARS,
  CountUp,
  Eyebrow,
  Faces,
  FOCUS,
  FxCard,
  HoldButton,
  Odometer,
  Seg,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";

/** Every Maps photo lives in /public/maps and is named by slug. */
export const img = (slug: string) => `/maps/${slug}.webp`;

/* eslint-disable @next/next/no-img-element */
export function Shot({ slug, className, alt = "" }: { slug: string; className?: string; alt?: string }) {
  return <ShotImg src={img(slug)} alt={alt} className={cx("fx-photo", className)} />;
}

/** Map fills are token mixes, so the same map reads in light and dark. */
export const WATER = "color-mix(in srgb, var(--color-chart-4) 34%, var(--color-background-primary-default))";
export const PARK = "color-mix(in srgb, var(--color-chart-7) 28%, var(--color-background-primary-default))";
export const tint = (tone: number, pct = 26) => ({
  background: `color-mix(in srgb, var(--color-chart-${tone}) ${pct}%, var(--color-background-primary-default))`,
});

const MINOR_X = [40, 80, 120, 200, 240, 280, 320, 360];
const MINOR_Y = [40, 80, 160, 200];

/**
 * A stylised city map in a 400×300 viewBox: land, a river, two parks, a street
 * grid and three arterials. Children draw in the same coordinate space, so a
 * route or a pin is just a path at known numbers. Geometry stays physical in
 * RTL — a map is not mirrored.
 */
export function MapBase({ children, className, river = true }: { children?: ReactNode; className?: string; river?: boolean }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={cx("absolute inset-0 size-full", className)} aria-hidden>
      <rect width="400" height="300" className="fill-background-secondary-default" />
      <rect x="248" y="22" width="84" height="56" rx="10" style={{ fill: PARK }} />
      <circle cx="62" cy="118" r="30" style={{ fill: PARK }} />
      {river ? <path d="M0 236 C 70 214, 130 262, 210 250 S 350 214, 400 232 L400 300 L0 300Z" style={{ fill: WATER }} /> : null}
      <g fill="none" strokeLinecap="round" className="stroke-background-primary-default">
        {MINOR_X.map((x) => <path key={x} d={`M${x} 0 V${river ? 232 : 300}`} strokeWidth="3" />)}
        {MINOR_Y.map((y) => <path key={y} d={`M0 ${y} H400`} strokeWidth="3" />)}
      </g>
      <g fill="none" strokeLinecap="round">
        {ARTERIALS.map((d) => <path key={d} d={d} strokeWidth="11" className="stroke-border-button-default" />)}
        {ARTERIALS.map((d) => <path key={`${d}-in`} d={d} strokeWidth="8" className="stroke-background-primary-default" />)}
      </g>
      {children}
    </svg>
  );
}
const ARTERIALS = ["M0 122 C 120 112, 220 140, 400 104", "M160 0 C 168 90, 150 180, 182 300", "M300 300 C 290 220, 330 160, 400 150"];

/** The blue "you are here" dot with a breathing halo. */
export function MeDot({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="16" className="mp-halo fill-accent-500" opacity="0.25" />
      <circle r="7.5" className="fill-background-primary-default" />
      <circle r="5" className="fill-accent-500" />
    </g>
  );
}

/** A teardrop pin, tip at (0,0). Drops in with squash & stretch on reveal. */
export function Pin({ x, y, i = 0, className = "fill-chart-3-active", children }: { x: number; y: number; i?: number; className?: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="lf-pin" style={{ ["--i" as string]: i, transformBox: "fill-box" }}>
        <path d="M0 0 C -4 -8, -11 -12, -11 -20 A 11 11 0 1 1 11 -20 C 11 -12, 4 -8, 0 0Z" className={className} />
        <circle cy="-20" r="4.2" className="fill-background-primary-default" />
        {children}
      </g>
    </g>
  );
}

/** Route stroke that draws itself on reveal (pathLength-normalised). */
export function Route({ d, className = "stroke-accent-500", width = 5, draw = true }: { d: string; className?: string; width?: number; draw?: boolean }) {
  return (
    <>
      <path d={d} fill="none" strokeWidth={width + 4} strokeLinecap="round" strokeLinejoin="round" className="stroke-background-primary-default" pathLength={1} />
      <path
        d={d}
        fill="none"
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className={cx(draw && "fx-draw", className)}
        style={draw ? ({ "--len": 1 } as React.CSSProperties) : undefined}
      />
    </>
  );
}

/** Small uppercase stat used across the family. */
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
