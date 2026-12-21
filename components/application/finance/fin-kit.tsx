"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { RiArrowDownLine } from "@/components/foundations/icons/remix/RiArrowDownLine";
import { RiArrowUpLine } from "@/components/foundations/icons/remix/RiArrowUpLine";
import { cx } from "@/utils/cx";
import { useCountUp } from "@/hooks/use-count-up";
import { ShotImg, vars } from "@/components/application/gallery/fx-kit";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";

/** SegmentedControl with a plain value/onChange API, so cards stay short. */
export function Seg<T extends string>({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly (readonly [T, string])[];
  className?: string;
}) {
  return (
    <SegmentedControl
      aria-label={label}
      className={className}
      selectedKeys={[value]}
      onSelectionChange={(keys) => {
        const next = [...(keys as Set<string>)][0] as T | undefined;
        if (next) onChange(next);
      }}
    >
      {options.map(([id, text]) => (
        <SegmentedControlItem key={id} id={id}>
          {text}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}

/**
 * Hold-to-confirm. Anticipation: the fill is slow and linear while the user
 * decides (1.2s), the release snaps back in 220ms. Keyboard users get the
 * same action on Enter/Space without the hold, because a timed press is not
 * an accessible requirement.
 */
export function HoldButton({
  children,
  done,
  onDone,
  className,
  fillClassName = "bg-accent-500",
  ariaLabel,
}: {
  children: ReactNode;
  done?: ReactNode;
  onDone: () => void;
  className?: string;
  fillClassName?: string;
  /** Accessible name for icon-only buttons; text buttons use their content. */
  ariaLabel?: string;
}) {
  const [holding, setHolding] = useState(false);
  const [complete, setComplete] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = () => {
    setHolding(false);
    if (timer.current) clearTimeout(timer.current);
  };
  const finish = () => {
    stop();
    setComplete(true);
    onDone();
    setTimeout(() => setComplete(false), 2200);
  };
  useEffect(() => () => stop(), []);
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      data-holding={holding}
      onPointerDown={() => {
        setHolding(true);
        timer.current = setTimeout(finish, 1200);
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          finish();
        }
      }}
      className={cx(
        "fin-hold relative isolate inline-flex h-11 cursor-pointer select-none items-center justify-center overflow-hidden rounded-xl bg-background-secondary-default px-4 text-body-semibold text-text-primary",
        FOCUS,
        className,
      )}
    >
      <span className={cx("fin-hold-fill absolute inset-0 -z-10", fillClassName)} aria-hidden />
      <span className={cx("relative transition-colors duration-200", holding && "text-text-white")}>{complete && done ? done : children}</span>
    </button>
  );
}

/**
 * A number that rolls up from zero once its card is on screen. `play` comes
 * from `FxCard`; the hook starts at its first target, so feeding it 0 until
 * the reveal is what makes the roll happen at the right moment.
 */
export function CountUp({
  to,
  play,
  format = (v: number) => v.toLocaleString("en-US"),
  duration = 1100,
  className,
}: {
  to: number;
  play: boolean;
  format?: (value: number) => string;
  duration?: number;
  className?: string;
}) {
  const shown = useCountUp(play ? to : 0, duration);
  return <span className={cx("tabular-nums", className)}>{format(shown)}</span>;
}

/**
 * Mechanical odometer: each digit is a 0–9 column translated to its value, so
 * changing the number rolls every column on a spring with a small per-column
 * delay (follow-through). Non-digits render as-is.
 */
export function Odometer({ value, className }: { value: string; className?: string }) {
  return (
    <span className={cx("inline-flex tabular-nums", className)} aria-label={value} role="text">
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="fin-odo" aria-hidden>
            <span className="fin-odo-col" style={vars({ "--i": i, transform: `translateY(-${Number(ch) * 10}%)` })}>
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d} className="block h-[1lh]">{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden>{ch}</span>
        ),
      )}
    </span>
  );
}

export { AVATARS, FxCard, Faces, usePrefersReducedMotion, vars } from "@/components/application/gallery/fx-kit";

/** Every Finance photo lives in /public/finance and is named by slug. */
export const img = (slug: string) => `/finance/${slug}.webp`;

export const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring";

export const money = (value: number, { cents = false, currency = "USD", compact = false } = {}) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation: compact ? "compact" : "standard",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : compact ? 1 : 0,
  }).format(value);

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

/** Up or down change, with the arrow carrying the meaning so colour is never alone. */
export function Delta({ value, suffix = "%", className }: { value: number; suffix?: string; className?: string }) {
  const up = value >= 0;
  const Icon = up ? RiArrowUpLine : RiArrowDownLine;
  return (
    <span className={cx("inline-flex items-center gap-0.5 tabular-nums", up ? "text-status-lime-text" : "text-status-rose-text", className)}>
      <Icon className="size-3.5" aria-hidden />
      {Math.abs(value).toFixed(1)}
      {suffix}
    </span>
  );
}

/** Line that draws in on reveal (slow in / slow out), with an optional soft area. */
export function Spark({
  data,
  className,
  stroke = "stroke-chart-1",
  fill,
  width = 300,
  height = 100,
  id,
}: {
  data: number[];
  className?: string;
  stroke?: string;
  fill?: string;
  width?: number;
  height?: number;
  id?: string;
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const points = data.map((v, i) => `${((i / (data.length - 1)) * width).toFixed(1)},${(height - 6 - ((v - min) / span) * (height - 14)).toFixed(1)}`);
  const line = `M${points.join(" L")}`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className={className} aria-hidden>
      {fill && id ? (
        <>
          <defs>
            <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={fill} stopOpacity="0.3" />
              <stop offset="100%" stopColor={fill} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line} L${width},${height} L0,${height} Z`} fill={`url(#${id})`} className="fx-fade-late" style={{ animationDelay: "900ms" }} />
        </>
      ) : null}
      {/* No `vectorEffect="non-scaling-stroke"` here. With it, the browser
          reads stroke-dasharray in *screen* pixels while pathLength={1}
          normalises the path to one unit, so a 1-unit dash paints one pixel:
          the line stopped a fifth short and the area fill ran on to the
          corner. Without it the dash is one normalised unit — the whole
          path — and the stroke-draw animation still reads correctly. */}
      <path d={line} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className={cx("fx-draw", stroke)} style={vars({ "--len": 1, "--to": 0 })} />
    </svg>
  );
}

/** Progress ring that sweeps to its value on reveal. */
export function Ring({
  pct,
  size = 120,
  width = 12,
  className,
  stroke = "stroke-chart-1",
  children,
}: {
  pct: number;
  size?: number;
  width?: number;
  className?: string;
  stroke?: string;
  children?: ReactNode;
}) {
  const r = (size - width) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className={cx("relative inline-grid shrink-0 place-items-center", className)} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={width} className="stroke-chart-track" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={width} strokeLinecap="round" className={cx("fx-draw", stroke)} style={vars({ "--len": c, "--to": c * (1 - Math.min(1, pct)) })} />
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  );
}

/**
 * A bank card drawn in CSS rather than photographed, so its colour rides the
 * theme ramp and the numbers on it stay crisp at any size.
 */
export function Plastic({
  a = "var(--color-accent-500)",
  b = "var(--color-accent-900)",
  last4 = "4821",
  name = "Alex Morgan",
  brand = "VISA",
  className,
  style,
  children,
}: {
  a?: string;
  b?: string;
  last4?: string;
  name?: string;
  brand?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    // isolate: the z-10 layers inside are card-local; without a stacking context they paint over later cards.
    <div className={cx("fin-plastic relative isolate flex flex-col justify-between p-4", className)} style={{ ...vars({ "--fin-a": a, "--fin-b": b }), ...style }}>
      <div className="relative z-10 flex items-start justify-between">
        <span className="fin-chip" aria-hidden />
        <span className="text-caption-1-bold tracking-widest opacity-90">{brand}</span>
      </div>
      {children}
      <div className="relative z-10">
        <p className="text-body-semibold tracking-[0.2em] tabular-nums">•••• {last4}</p>
        <p className="mt-0.5 text-caption-1-medium uppercase opacity-80">{name}</p>
      </div>
    </div>
  );
}

/** Letter monogram for merchants and tickers, coloured by a chart token. */
export function Mono({ label, tone = 1, className }: { label: string; tone?: number; className?: string }) {
  return (
    <span
      className={cx("inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-caption-1-bold text-text-primary", className)}
      style={{ background: `color-mix(in srgb, var(--color-chart-${tone}) 28%, var(--color-background-primary-default))` }}
      aria-hidden
    >
      {label}
    </span>
  );
}

/** Small uppercase label used as an eyebrow inside cards. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("text-caption-1-semibold uppercase tracking-wider text-text-tertiary", className)}>{children}</p>;
}
