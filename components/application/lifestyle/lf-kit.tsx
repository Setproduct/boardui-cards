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
  Ring,
  Seg,
  Spark,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";

/** Every Lifestyle photo lives in /public/lifestyle and is named by slug. */
export const img = (slug: string) => `/lifestyle/${slug}.webp`;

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

/** Tinted square used for colour swatches and soft icon tiles — always a chart token. */
export const tint = (tone: number, pct = 26) => ({
  background: `color-mix(in srgb, var(--color-chart-${tone}) ${pct}%, var(--color-background-primary-default))`,
});
