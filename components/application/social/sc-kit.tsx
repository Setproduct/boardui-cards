"use client";

import { useState, type ReactNode } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiHeart3Line } from "@/components/foundations/icons/remix/RiHeart3Line";
import { RiVerifiedBadgeFill } from "@/components/foundations/icons/remix/RiVerifiedBadgeFill";
import { cx } from "@/utils/cx";
import { ShotImg } from "@/components/application/gallery/fx-kit";
import { FOCUS, vars } from "@/components/application/finance/fin-kit";
import { Img } from "@/components/foundations/image/img";

export {
  AVATARS,
  CountUp,
  Faces,
  FOCUS,
  FxCard,
  Ring,
  Seg,
  Spark,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";

/** Every Social photo lives in /public/social and is named by slug. */
export const img = (slug: string) => `/social/${slug}.webp`;

/** The cast. Generated portraits first, the shared avatar set after. */
export const PEOPLE = {
  maya: { name: "Maya Okafor", handle: "maya.makes", src: img("maya") },
  leo: { name: "Leo Marchetti", handle: "leo.m", src: img("leo") },
  zara: { name: "Zara Bell", handle: "zarabell", src: img("zara") },
  kenji: { name: "Kenji Arai", handle: "kenji.film", src: img("kenji") },
  amara: { name: "Amara Stone", handle: "amarastone", src: img("amara") },
  ann: { name: "Ann Press", handle: "annpress", src: "/avatars/ann-press.webp" },
  aspen: { name: "Aspen Lubin", handle: "aspen", src: "/avatars/aspen-lubin.webp" },
  jaydon: { name: "Jaydon Aminoff", handle: "jaydon.a", src: "/avatars/jaydon-aminoff.webp" },
  john: { name: "John Clarkson", handle: "jclarkson", src: "/avatars/john-clarkson.webp" },
  kianna: { name: "Kianna Vaccaro", handle: "kianna.v", src: "/avatars/kianna-vaccaro.webp" },
  livia: { name: "Livia Saris", handle: "livia", src: "/avatars/livia-saris.webp" },
  maria: { name: "Maria Lubin", handle: "marialubin", src: "/avatars/maria-lubin.webp" },
  michael: { name: "Michael Ekstrom", handle: "m.ekstrom", src: "/avatars/michael-ekstrom.webp" },
} as const;
export type PersonKey = keyof typeof PEOPLE;

/** 12400 → "12.4K". Social counts are always compact. */
export const compact = (value: number) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);

/* eslint-disable @next/next/no-img-element */
export function Shot({ slug, className, alt = "" }: { slug: string; className?: string; alt?: string }) {
  return <ShotImg src={img(slug)} alt={alt} className={cx("fx-photo", className)} />;
}

export function Media({ slug, ratio, className, children, alt }: { slug: string; ratio: string; className?: string; children?: ReactNode; alt?: string }) {
  return (
    <div className={cx("relative overflow-hidden", className)} style={{ aspectRatio: ratio }}>
      <Shot slug={slug} alt={alt} />
      {children}
    </div>
  );
}

/** Round portrait. `ring` draws the story gradient around it. */
export function Face({ who, size = "size-10", ring, className }: { who: PersonKey; size?: string; ring?: boolean; className?: string }) {
  const face = <Img src={PEOPLE[who].src} alt="" className={cx(size, "shrink-0 rounded-full object-cover", ring && "ring-2 ring-background-primary-default", className)} />;
  return ring ? <span className="sc-ring inline-flex shrink-0 rounded-full p-[2px]">{face}</span> : face;
}

export function Verified({ className }: { className?: string }) {
  return <RiVerifiedBadgeFill className={cx("size-4 shrink-0 text-accent-500", className)} aria-label="Verified" />;
}

/** Name + handle row used by posts, comments and lists. */
export function Who({ who, meta, light, verified, size = "size-9", ring }: { who: PersonKey; meta?: ReactNode; light?: boolean; verified?: boolean; size?: string; ring?: boolean }) {
  const p = PEOPLE[who];
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <Face who={who} size={size} ring={ring} />
      <span className="min-w-0">
        <span className={cx("flex items-center gap-1 truncate text-body-semibold", light ? "text-text-white" : "text-text-primary")}>
          <span className="truncate">{p.name}</span>
          {verified ? <Verified className={light ? "text-text-white" : undefined} /> : null}
        </span>
        <span className={cx("block truncate text-caption-1-medium", light ? "text-text-white/70" : "text-text-tertiary")}>
          @{p.handle}
          {meta ? <> · {meta}</> : null}
        </span>
      </span>
    </span>
  );
}

/**
 * Like toggle. Squash & stretch on the heart, exaggeration in the ring burst
 * and six particles thrown on arcs. The icon remounts on every press, so the
 * squash replays; the count rolls by one.
 */
export function LikeButton({ count, light, size = "md", className }: { count?: number; light?: boolean; size?: "sm" | "md"; className?: string }) {
  const [liked, setLiked] = useState(false);
  const Icon = liked ? RiHeart3Fill : RiHeart3Line;
  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      onClick={() => setLiked((v) => !v)}
      className={cx(
        "sc-like group/like inline-flex cursor-pointer items-center gap-1.5 rounded-full transition-colors duration-150",
        light ? "text-text-white" : "text-foreground-icon-secondary hover:text-text-primary",
        FOCUS,
        className,
      )}
    >
      <span className="relative grid place-items-center">
        <Icon key={String(liked)} className={cx(size === "sm" ? "size-4" : "size-6", "sc-heart", liked && "text-status-rose-text")} aria-hidden />
        {liked ? (
          <span className="sc-burst pointer-events-none absolute inset-0" aria-hidden>
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} style={vars({ "--a": `${i * 60}deg` })} />
            ))}
          </span>
        ) : null}
      </span>
      {count !== undefined ? (
        <span className={cx("tabular-nums", size === "sm" ? "text-caption-1-semibold" : "text-body-2-semibold")}>{compact(count + (liked ? 1 : 0))}</span>
      ) : null}
    </button>
  );
}

/**
 * Follow → Following. The pill squashes on press and the label swaps with a
 * short roll; the width change is eased so the row does not jump.
 */
export function FollowButton({ light, small, className, label = "Follow" }: { light?: boolean; small?: boolean; className?: string; label?: string }) {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setOn((v) => !v)}
      className={cx(
        "sc-follow inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full px-3.5 transition-[background-color,color,box-shadow] duration-200",
        small ? "h-8 text-caption-1-semibold" : "h-9 text-body-2-semibold",
        on
          ? light
            ? "fx-glass text-text-white"
            : "bg-background-secondary-default text-text-primary"
          : light
            ? "bg-background-primary-default text-text-primary"
            : "bg-button-primary text-text-white",
        FOCUS,
        className,
      )}
    >
      <span key={String(on)} className="sc-roll inline-flex items-center gap-1">
        {on ? <RiCheckLine className="size-4" aria-hidden /> : <RiAddLine className="size-4" aria-hidden />}
        {on ? "Following" : label}
      </span>
    </button>
  );
}

/** Small stat column: number over label. */
export function Stat({ value, label, light, className }: { value: ReactNode; label: string; light?: boolean; className?: string }) {
  return (
    <span className={cx("flex flex-col", className)}>
      <span className={cx("text-headline-semibold tabular-nums", light ? "text-text-white" : "text-text-primary")}>{value}</span>
      <span className={cx("text-caption-1-medium", light ? "text-text-white/70" : "text-text-tertiary")}>{label}</span>
    </span>
  );
}

/** Round icon action for photo overlays and toolbars. */
export function IconAct({ icon: Icon, label, light, onClick, pressed, className }: { icon: React.ComponentType<{ className?: string }>; label: string; light?: boolean; onClick?: () => void; pressed?: boolean; className?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className={cx(
        "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full transition-[background-color,transform] duration-150 active:scale-90",
        light ? "fx-glass text-text-white" : "text-foreground-icon-secondary hover:bg-background-secondary-default",
        FOCUS,
        className,
      )}
    >
      <Icon className="size-5" />
    </button>
  );
}
