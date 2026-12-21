"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "@/utils/cx";
import { usePrefersReducedMotion as useReduced } from "@/components/application/gallery/fx-kit";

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

/** Every Travel photo lives in /public/travel and is named by slug. */
export const img = (slug: string) => `/travel/${slug}.webp`;

/* eslint-disable @next/next/no-img-element */
/** Full-bleed photo that fills its positioned parent. */
export function Shot({ slug, className, alt = "" }: { slug: string; className?: string; alt?: string }) {
  return <img src={img(slug)} alt={alt} loading="lazy" decoding="async" className={cx("fx-photo", className)} />;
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
export function Stat({ label, value, unit, className, onPhoto }: { label: string; value: ReactNode; unit?: string; className?: string; onPhoto?: boolean }) {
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

/** Tinted ground for icon tiles and swatches — always a chart token. */
export const tint = (tone: number, pct = 24) => ({
  background: `color-mix(in srgb, var(--color-chart-${tone}) ${pct}%, var(--color-background-primary-default))`,
});

/** IATA-style code + city, the one piece of type every flight card shares. */
export function Airport({ code, city, align = "start", onPhoto }: { code: string; city: string; align?: "start" | "end"; onPhoto?: boolean }) {
  return (
    <div className={cx("min-w-0", align === "end" && "text-end")}>
      <p dir="ltr" className={cx("text-title-1-semibold tracking-tight", onPhoto ? "text-text-white" : "text-text-primary")}>{code}</p>
      <p className={cx("truncate text-caption-1-medium", onPhoto ? "text-text-white/70" : "text-text-tertiary")}>{city}</p>
    </div>
  );
}

/**
 * Moves its children along an SVG path (arcs). SMIL `animateMotion` is used
 * instead of CSS `offset-path` because it lives in the viewBox, so the route
 * and the vehicle scale together at any card width. It starts on `play`
 * (the card's reveal), eases in and out, and can stop part-way (`to`).
 */
export function Mover({
  path,
  play,
  dur = 2.4,
  to = 1,
  loop = false,
  delay = 0,
  children,
}: {
  path: string;
  play: boolean;
  dur?: number;
  to?: number;
  loop?: boolean;
  delay?: number;
  children: ReactNode;
}) {
  const ref = useRef<SVGAnimateMotionElement>(null);
  const reduced = useReduced();
  useEffect(() => {
    if (!play) return;
    const id = setTimeout(() => ref.current?.beginElement(), delay);
    return () => clearTimeout(id);
  }, [play, delay]);
  return (
    <g style={{ opacity: play ? 1 : 0, transition: "opacity 300ms ease" }}>
      <animateMotion
        ref={ref}
        begin="indefinite"
        dur={reduced ? "0.01s" : `${dur}s`}
        path={path}
        rotate="auto"
        keyPoints={`0;${to}`}
        keyTimes="0;1"
        calcMode="spline"
        keySplines="0.77 0 0.175 1"
        fill="freeze"
        repeatCount={loop && !reduced ? "indefinite" : undefined}
      />
      {children}
    </g>
  );
}

/** A small plane glyph drawn around 0,0 pointing along +x, for `Mover`. */
export function PlaneGlyph({ className = "fill-text-primary", scale = 1 }: { className?: string; scale?: number }) {
  return (
    <path
      transform={`scale(${scale})`}
      className={className}
      d="M9 0 L3 -1.2 L-2 -7 L-4 -7 L-1.6 -1.2 L-6 -1 L-8 -3.5 L-9.5 -3.5 L-8 0 L-9.5 3.5 L-8 3.5 L-6 1 L-1.6 1.2 L-4 7 L-2 7 L3 1.2 Z"
    />
  );
}

/** Deterministic pseudo-random, so decorative patterns match on server and client. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** Price formatting kept in one place so every card reads the same. */
export const price = (value: number, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
