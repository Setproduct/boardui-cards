"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cx } from "@/utils/cx";
import { ShotImg } from "@/components/application/gallery/fx-kit";

export {
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  HoldButton,
  Odometer,
  Ring,
  Seg,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";
export { Mover, seeded, tint } from "@/components/application/travel/tr-kit";

/** Every Utilities photo lives in /public/utilities and is named by slug. */
export const img = (slug: string) => `/utilities/${slug}.webp`;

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

/** Label + value in the small-stat style used across the family. */
export function Stat({ label, value, unit, onPhoto, className }: { label: string; value: ReactNode; unit?: string; onPhoto?: boolean; className?: string }) {
  return (
    <div className={cx("min-w-0", className)}>
      <p className={cx("truncate text-caption-1-medium", onPhoto ? "text-text-white/70" : "text-text-tertiary")}>{label}</p>
      <p className={cx("text-headline-semibold tabular-nums", onPhoto ? "text-text-white" : "text-text-primary")}>
        {value}
        {unit ? <span className={cx("ms-0.5 text-caption-1-medium", onPhoto ? "text-text-white/70" : "text-text-tertiary")}>{unit}</span> : null}
      </p>
    </div>
  );
}

/** Seconds ticking down while `running`; resets to `from` when it changes. */
export function useCountdown(from: number, running: boolean) {
  const [left, setLeft] = useState(from);
  useEffect(() => setLeft(from), [from]);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);
  return left;
}

export const bytes = (gb: number) => (gb >= 1 ? `${gb.toFixed(1)} GB` : `${Math.round(gb * 1024)} MB`);
