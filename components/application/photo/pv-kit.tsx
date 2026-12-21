"use client";

import type { ReactNode } from "react";
import { cx } from "@/utils/cx";
import { ShotImg } from "@/components/application/gallery/fx-kit";
import { Img } from "@/components/foundations/image/img";

export {
  AVATARS,
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  Faces,
  HoldButton,
  Ring,
  Seg,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";
export { Bars, GlassButton, clock, tint, useTicker } from "@/components/application/music/mu-kit";

/** Every Photo & Video image lives in /public/photo and is named by slug. */
export const img = (slug: string) => `/photo/${slug}.webp`;

/* eslint-disable @next/next/no-img-element */
/** Full-bleed photo that fills its positioned parent. */
export function Shot({ slug, className, alt = "", style }: { slug: string; className?: string; alt?: string; style?: React.CSSProperties }) {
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

/** Square thumbnail for rows, grids and queues. */
export function Thumb({ slug, className }: { slug: string; className?: string }) {
  return <Img src={img(slug)} alt="" loading="lazy" decoding="async" className={cx("size-10 shrink-0 rounded-lg object-cover", className)} />;
}

/** Monospace-ish camera readout: tabular digits on a dark glass pill. */
export function Readout({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("fx-glass inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-caption-1-semibold text-text-white tabular-nums", className)}>
      {children}
    </span>
  );
}

/** Four viewfinder corner brackets. They snap in on reveal (anticipation → settle). */
export function FocusBox({ className, locked = true }: { className?: string; locked?: boolean }) {
  return (
    <span className={cx("pv-af pointer-events-none absolute", className)} data-locked={locked} aria-hidden>
      {(["start-0 top-0 border-s-2 border-t-2 rounded-ss-md", "end-0 top-0 border-e-2 border-t-2 rounded-se-md", "start-0 bottom-0 border-s-2 border-b-2 rounded-es-md", "end-0 bottom-0 border-e-2 border-b-2 rounded-ee-md"] as const).map((pos) => (
        <span key={pos} className={cx("absolute size-4 border-current", pos)} />
      ))}
    </span>
  );
}

/** Thumbnail slugs used by the grid and strip cards, in a pleasing colour order. */
export const ROLL = [
  "sunflower",
  "drone-coast",
  "fox-snow",
  "neon-street",
  "still-life",
  "surfer",
  "dunes",
  "kingfisher",
  "skater",
  "wedding",
  "mountain-lake",
  "tokyo-story",
] as const;
