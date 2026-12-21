"use client";

import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/utils/cx";
import { ShotImg } from "@/components/application/gallery/fx-kit";

export {
  AVATARS,
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  Faces,
  HoldButton,
  Odometer,
  Ring,
  Seg,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";
export { clock, tint, useTicker } from "@/components/application/music/mu-kit";

/** Every Productivity photo lives in /public/productivity and is named by slug. */
export const img = (slug: string) => `/productivity/${slug}.webp`;

/* eslint-disable @next/next/no-img-element */
/** Full-bleed photo that fills its positioned parent. */
export function Shot({ slug, className, alt = "", style }: { slug: string; className?: string; alt?: string; style?: CSSProperties }) {
  return <ShotImg src={img(slug)} alt={alt} className={cx("fx-photo", className)} style={style} />;
}

/** A photo block with its own aspect ratio, for cards that stack media over text. */
export function Media({ slug, ratio, className, children }: { slug: string; ratio?: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cx("relative overflow-hidden", className)} style={ratio ? { aspectRatio: ratio } : undefined}>
      <Shot slug={slug} />
      {children}
    </div>
  );
}

/**
 * A ticked checkbox that squashes when it lands and draws its mark (fx.css).
 * `round` is for habits and subtasks, square for tasks.
 *
 * The tick's stroke is hidden by default (`stroke-dashoffset: 16`) and only
 * drawn by `.fx-check[data-checked="true"] .fx-check-mark`. A caller that
 * forgot the `.fx-check` wrapper therefore got a filled black disc with an
 * invisible white mark — which is how the paper checklist shipped. The wrapper
 * lives here so `on` alone is enough to make a visible tick.
 */
export function Tick({
  on,
  round,
  tone = "accent",
  className,
}: {
  on: boolean;
  round?: boolean;
  tone?: "accent" | "lime" | "ink";
  className?: string;
}) {
  const fill = { accent: "border-accent-500 bg-accent-500 text-text-white", lime: "border-status-lime-text bg-status-lime-text text-text-white", ink: "border-text-primary bg-text-primary text-background-primary-default" }[tone];
  return (
    <span className="fx-check" data-checked={on}>
      <span
        className={cx(
          "fx-check-box grid size-5 shrink-0 place-items-center border-2 transition-colors duration-200",
          round ? "rounded-full" : "rounded-md",
          on ? fill : "border-border-checkbox-default",
          className,
        )}
        aria-hidden
      >
        <svg viewBox="0 0 16 16" className="size-3">
          <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark" />
        </svg>
      </span>
    </span>
  );
}

/** A priority flag rendered as a short bar stack, so it is not colour alone. */
export function Priority({ level }: { level: 1 | 2 | 3 }) {
  const label = ["", "Low", "Medium", "High"][level];
  return (
    <span className="inline-flex items-end gap-[2px]" role="img" aria-label={`${label} priority`}>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={cx("w-[3px] rounded-full", n <= level ? (level === 3 ? "bg-status-rose-text" : level === 2 ? "bg-status-orange-text" : "bg-status-blue-text") : "bg-background-tertiary-default")}
          style={{ height: 4 + n * 3 }}
        />
      ))}
    </span>
  );
}

/** Paper object (sticky note, index card). Colour stays paper in both themes. */
export function Paper({
  tone = "yellow",
  className,
  style,
  children,
}: {
  tone?: "yellow" | "pink" | "mint" | "blue";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div data-tone={tone} className={cx("pr-paper", className)} style={style}>
      {children}
    </div>
  );
}

/** A file-type badge: extension in a folded-corner sheet coloured by a chart token. */
export function FileGlyph({ ext, tone = 1, className }: { ext: string; tone?: number; className?: string }) {
  return (
    <span className={cx("relative inline-grid h-11 w-9 shrink-0 place-items-end overflow-hidden rounded-md pb-1", className)} style={{ background: `color-mix(in srgb, var(--color-chart-${tone}) 22%, var(--color-background-primary-default))` }} aria-hidden>
      <span className="absolute end-0 top-0 size-2.5 rounded-es-sm" style={{ background: `color-mix(in srgb, var(--color-chart-${tone}) 50%, var(--color-background-primary-default))` }} />
      <span className="w-full text-center text-caption-2-bold uppercase" style={{ color: `var(--color-chart-${tone}-active)` }}>{ext}</span>
    </span>
  );
}

/** Seconds → "25:00". */
export const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
