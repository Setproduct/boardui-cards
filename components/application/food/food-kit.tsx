"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiSubtractLine } from "@/components/foundations/icons/remix/RiSubtractLine";
import { cx } from "@/utils/cx";
import { vars } from "@/components/application/gallery/fx-kit";

/** Seedream 5.5 "Advertising" photos, shot high-key (scripts/generate-photo-art.mjs --set food). */
export const FOOD = {
  brunch: "/food/brunch-table.webp",
  burger: "/food/burger.webp",
  pasta: "/food/pasta.webp",
  sushi: "/food/sushi.webp",
  pizza: "/food/pizza.webp",
  poke: "/food/poke-bowl.webp",
  ramen: "/food/ramen.webp",
  tacos: "/food/tacos.webp",
  pancakes: "/food/pancakes.webp",
  croissants: "/food/croissants.webp",
  latte: "/food/latte.webp",
  iced: "/food/iced-coffee.webp",
  spritz: "/food/spritz.webp",
  wine: "/food/wine-pour.webp",
  smoothie: "/food/smoothie.webp",
  matcha: "/food/matcha.webp",
  lemonade: "/food/lemonade.webp",
  beer: "/food/beer-flight.webp",
  chef: "/food/chef.webp",
  restaurant: "/food/restaurant.webp",
  courier: "/food/courier.webp",
  market: "/food/market.webp",
  toast: "/food/avocado-toast.webp",
  cake: "/food/cake.webp",
  gelato: "/food/ice-cream.webp",
  ingredients: "/food/ingredients.webp",
  sourdough: "/food/sourdough.webp",
  steak: "/food/steak.webp",
  donuts: "/food/donuts.webp",
  tea: "/food/tea.webp",
  salad: "/food/salad.webp",
  dumplings: "/food/dumplings.webp",
} as const;

export const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring";

export const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(value);

export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, "0")}`;

/** Rising steam over a hot dish. Secondary action: it never competes with the copy. */
export function Steam({ className, count = 3 }: { className?: string; count?: number }) {
  return (
    <span className={cx("fd-steam pointer-events-none absolute", className)} aria-hidden>
      {Array.from({ length: count }, (_, i) => <i key={i} style={vars({ "--i": i })} />)}
    </span>
  );
}

/** Compact − value + stepper. The value re-mounts on change so it drops in. */
export function Stepper({
  value,
  onChange,
  min = 0,
  max = 99,
  label,
  format = (v: number) => String(v),
  className,
  tone = "solid",
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  label: string;
  format?: (v: number) => string;
  className?: string;
  tone?: "solid" | "glass";
}) {
  const btn = cx(
    "fd-press grid size-8 place-items-center rounded-full disabled:opacity-40",
    FOCUS,
    tone === "glass" ? "hover:bg-text-white/15" : "hover:bg-background-secondary-hover",
  );
  return (
    <div
      role="group"
      aria-label={label}
      className={cx(
        "inline-flex items-center gap-1 rounded-full p-0.5",
        tone === "glass" ? "fx-glass" : "border border-border-button-default bg-background-primary-default",
        className,
      )}
    >
      <button type="button" className={btn} aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
        <RiSubtractLine className="size-4" aria-hidden />
      </button>
      <span key={value} className="fd-drop min-w-8 text-center text-body-2-semibold tabular-nums" aria-live="polite">{format(value)}</span>
      <button type="button" className={btn} aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        <RiAddLine className="size-4" aria-hidden />
      </button>
    </div>
  );
}

/** One-second clock that only starts on the client, so SSR never mismatches. */
export function useNow(active = true) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    if (!active) return;
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, [active]);
  return now;
}

/** Counts from 0 to `to` with an ease-out once `play` flips. */
export function useCount(to: number, play: boolean, ms = 1100) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!play) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, play, ms]);
  return value;
}

/** Index-driven styles for staggered children. */
export const at = (i: number, extra?: Record<string, string | number>): CSSProperties => vars({ "--i": i, ...extra });
