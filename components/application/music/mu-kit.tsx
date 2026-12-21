"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { cx } from "@/utils/cx";
import { ShotImg } from "@/components/application/gallery/fx-kit";
import { FOCUS, vars } from "@/components/application/finance/fin-kit";
import { Img } from "@/components/foundations/image/img";

export {
  AVATARS,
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

/** Every Music & Audio photo lives in /public/music and is named by slug. */
export const img = (slug: string) => `/music/${slug}.webp`;

/* eslint-disable @next/next/no-img-element */
/** Full-bleed photo that fills its positioned parent. */
export function Shot({ slug, className, alt = "" }: { slug: string; className?: string; alt?: string }) {
  return <ShotImg src={img(slug)} alt={alt} className={cx("fx-photo", className)} />;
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

/** Small square cover, for queues and rows. */
export function Cover({ slug, className }: { slug: string; className?: string }) {
  return <Img src={img(slug)} alt="" loading="lazy" decoding="async" className={cx("size-10 shrink-0 rounded-lg object-cover", className)} />;
}

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Ticks every `ms` while `on`, wrapping at `max`. */
export function useTicker(on: boolean, max: number, start = 0, ms = 1000) {
  const [t, setT] = useState(start);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setT((v) => (v + 1) % max), ms);
    return () => clearInterval(id);
  }, [on, max, ms]);
  return [t, setT] as const;
}

/** Deterministic peaks so the server and the client draw the same waveform. */
export const peaks = (n: number, seed = 7) =>
  Array.from({ length: n }, (_, i) => 0.22 + (((i * seed * 37 + seed * 11) % 97) / 97) * 0.78);

/** Live level bars on the shared `fx-wave` loop; pausing freezes them mid-bounce. */
export function Bars({ n = 5, playing = true, seed = 3, className }: { n?: number; playing?: boolean; seed?: number; className?: string }) {
  return (
    <span className={cx("fx-wave inline-flex h-4 items-center gap-[2px]", className)} data-paused={!playing} aria-hidden>
      {peaks(n, seed).map((h, i) => (
        <span key={i} style={{ height: `${Math.round(h * 100)}%`, ...vars({ "--i": i }) }} />
      ))}
    </span>
  );
}

/** Round glass control for type and buttons that sit on dark photography. */
export function GlassButton({
  icon: Icon,
  label,
  onClick,
  pressed,
  children,
  className,
}: {
  icon?: ComponentType<{ className?: string }>;
  label?: string;
  onClick?: () => void;
  pressed?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className={cx(
        "fx-glass inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full text-body-2-semibold text-text-white transition-transform duration-150 ease-out active:scale-95",
        children ? "px-3.5" : "w-10",
        FOCUS,
        className,
      )}
    >
      {Icon ? <Icon className="size-5 shrink-0" aria-hidden /> : null}
      {children}
    </button>
  );
}

/** Soft fill on a chart token, used for icon tiles, pads and chips. */
export const tint = (tone: number, pct = 26) => ({
  background: `color-mix(in srgb, var(--color-chart-${tone}) ${pct}%, var(--color-background-primary-default))`,
});
