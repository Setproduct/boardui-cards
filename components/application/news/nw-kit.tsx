"use client";

import { useState, type ReactNode } from "react";
import { RiBookmarkFill } from "@/components/foundations/icons/remix/RiBookmarkFill";
import { RiBookmarkLine } from "@/components/foundations/icons/remix/RiBookmarkLine";
import { cx } from "@/utils/cx";
import { ShotImg, vars } from "@/components/application/gallery/fx-kit";
import { FOCUS } from "@/components/application/finance/fin-kit";
import { Img } from "@/components/foundations/image/img";

export {
  AVATARS,
  CountUp,
  Delta,
  Eyebrow,
  Faces,
  FOCUS,
  FxCard,
  Odometer,
  Ring,
  Seg,
  Spark,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/finance/fin-kit";

/** Seconds → "4:05". */
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.max(0, seconds) % 60).padStart(2, "0")}`;

/**
 * Bookmark toggle. The icon is keyed on its state, so every press remounts it
 * and the squash plays once (squash & stretch).
 */
export function SaveButton({ light, className, label = "Save story" }: { light?: boolean; className?: string; label?: string }) {
  const [saved, setSaved] = useState(false);
  const Icon = saved ? RiBookmarkFill : RiBookmarkLine;
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={label}
      onClick={() => setSaved((v) => !v)}
      className={cx(
        "grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl transition-colors duration-150",
        light ? "fx-glass text-text-white" : "text-foreground-icon-secondary hover:bg-background-secondary-default",
        saved && !light && "text-accent-500",
        FOCUS,
        className,
      )}
    >
      <Icon key={String(saved)} className="nw-squash size-5" aria-hidden />
    </button>
  );
}

/** Every News photo lives in /public/news and is named by slug. */
export const img = (slug: string) => `/news/${slug}.webp`;

/* eslint-disable @next/next/no-img-element */
/** Full-bleed photo; `push` adds the slow Ken Burns settle on reveal. */
export function Shot({ slug, className, alt = "", push }: { slug: string; className?: string; alt?: string; push?: boolean }) {
  return <ShotImg src={img(slug)} alt={alt} className={cx("fx-photo", push && "nw-kenburns", className)} />;
}

/** A photo block with its own aspect ratio, for cards that stack media over text. */
export function Media({ slug, ratio, className, children, push }: { slug: string; ratio: string; className?: string; children?: ReactNode; push?: boolean }) {
  return (
    <div className={cx("relative overflow-hidden", className)} style={{ aspectRatio: ratio }}>
      <Shot slug={slug} push={push} />
      {children}
    </div>
  );
}

/**
 * A headline that sets word by word on reveal (overlapping action). Screen
 * readers get the sentence once through the parent's text, not word spans.
 */
export function Words({ text, className, as: Tag = "h3" }: { text: string; className?: string; as?: "h2" | "h3" | "p" }) {
  return (
    <Tag className={cx("nw-words", className)} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden style={vars({ "--i": i })}>
          {word}
          {"\u00a0"}
        </span>
      ))}
    </Tag>
  );
}

/** Section label above a headline: "World", "Markets". Tone follows the desk. */
export function Kicker({ children, tone = "text-text-tertiary", className }: { children: ReactNode; tone?: string; className?: string }) {
  return <p className={cx("text-caption-1-bold uppercase tracking-wider", tone, className)}>{children}</p>;
}

/** Red "Live" pill with a breathing dot. */
export function LiveTag({ label = "Live", className }: { label?: string; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full bg-text-error-primary px-2 py-0.5 text-caption-1-bold uppercase tracking-wider text-text-white", className)}>
      <span className="nw-dot" aria-hidden />
      {label}
    </span>
  );
}

/** "Desk · 6 min read · 2h ago" — the meta row every story carries. */
export function Meta({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <p className={cx("flex flex-wrap items-center gap-x-1.5 text-caption-1-medium text-text-tertiary", className)}>
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-1.5">
          {i > 0 ? <span aria-hidden>·</span> : null}
          {item}
        </span>
      ))}
    </p>
  );
}

/** Small round byline photo + name. */
export function Byline({ src, name, role, light }: { src: string; name: string; role?: string; light?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Img src={src} alt="" className="size-7 shrink-0 rounded-full object-cover" />
      <span className="min-w-0">
        <span className={cx("block truncate text-caption-1-semibold", light ? "text-text-white" : "text-text-primary")}>{name}</span>
        {role ? <span className={cx("block truncate text-caption-2-medium", light ? "text-text-white/70" : "text-text-tertiary")}>{role}</span> : null}
      </span>
    </span>
  );
}
