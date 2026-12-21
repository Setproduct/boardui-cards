"use client";

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categoryForPath } from "@/components/application/gallery/site-config";
import { Img } from "@/components/foundations/image/img";
import { CARD_SIZES } from "@/utils/image";
import { cx } from "@/utils/cx";

/**
 * True inside the first tile of a category page. That card is the mobile LCP,
 * so it renders visible from SSR and its photo loads eager at high priority.
 */
export const FxPriority = createContext(false);

export function usePriorityImage() {
  return useContext(FxPriority)
    ? ({ loading: "eager", fetchPriority: "high" } as const)
    : ({ loading: "lazy" } as const);
}

/** Full-bleed card photo shared by every category kit. */
export function ShotImg({
  src,
  alt = "",
  className,
  style,
}: {
  src: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const priority = usePriorityImage();
  return (
    <Img
      src={src}
      alt={alt}
      sizes={CARD_SIZES}
      decoding="async"
      className={cx("fx-photo", className)}
      style={style}
      {...priority}
    />
  );
}

/** Must match slugify() in scripts/shoot-cards.mjs, which names the family pages. */
const familySlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/^the\s+/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** CSS custom properties in a style prop without a cast at every call site. */
export const vars = (values: Record<string, string | number>) => values as CSSProperties;

export const usd = (value: number, compact = false) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: compact ? 1 : 0,
    notation: compact ? "compact" : "standard",
  }).format(value);

/**
 * Flips to `true` once the element is a little way into the viewport, then
 * stops observing. Every reveal in the family keys off this one moment, so a
 * card never animates off-screen where nobody sees it.
 */
export function useReveal<T extends HTMLElement>(instant = false) {
  const ref = useRef<T>(null);
  const [play, setPlay] = useState(instant);

  useEffect(() => {
    const node = ref.current;
    if (!node || instant) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [instant]);

  return [ref, play] as const;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export function FxCard({
  children,
  className,
  lift = true,
  label,
}: {
  children: ReactNode | ((play: boolean) => ReactNode);
  className?: string;
  lift?: boolean;
  label: string;
}) {
  const priority = useContext(FxPriority);
  const [ref, play] = useReveal<HTMLElement>(priority);
  return (
    <article
      ref={ref}
      aria-label={label}
      data-play={play ? "" : undefined}
      data-instant={priority ? "" : undefined}
      className={cx("fx-card", lift && "fx-card--lift", !play && "opacity-0", className)}
    >
      {typeof children === "function" ? children(play) : children}
    </article>
  );
}

export function Photo({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  const priority = usePriorityImage();
  return <Img src={src} alt={alt} sizes={CARD_SIZES} decoding="async" className={cx("fx-photo", className)} {...priority} />;
}

/** Overlapping avatar stack; the parent decides whether it fans out. */
export function Faces({
  people,
  size = "size-8",
  ring = "ring-background-primary-default",
}: {
  people: string[];
  size?: string;
  ring?: string;
}) {
  const arcs = [0, 6, 9, 6, 0];
  const tilts = [-8, -4, 0, 4, 8];
  return (
    <span className="fx-fan flex">
      {people.map((src, index) => (
        <Img
          key={src}
          src={src}
          alt=""
          className={cx(size, "rounded-full object-cover ring-2", ring, index > 0 && "-ms-2.5")}
          style={vars({ "--i": index, "--arc": arcs[index] ?? 0, "--tilt": tilts[index] ?? 0 })}
        />
      ))}
    </span>
  );
}

export const AVATARS = {
  ann: "/avatars/ann-press.webp",
  aspen: "/avatars/aspen-lubin.webp",
  jaydon: "/avatars/jaydon-aminoff.webp",
  john: "/avatars/john-clarkson.webp",
  kianna: "/avatars/kianna-vaccaro.webp",
  livia: "/avatars/livia-saris.webp",
  maria: "/avatars/maria-lubin.webp",
  michael: "/avatars/michael-ekstrom.webp",
} as const;

/**
 * Plays the reveal for a card that was not built on `FxCard` — the older
 * shopping tiles. It adds `data-play` around them, so any `.fx-bar`,
 * `.fx-draw` or `.fx-stagger` inside starts on the same scroll moment, and the
 * wrapper itself rises in.
 */
export function FxReveal({ children, className }: { children: ReactNode; className?: string }) {
  const priority = useContext(FxPriority);
  const [ref, play] = useReveal<HTMLDivElement>(priority);
  return (
    <div
      ref={ref}
      data-play={play ? "" : undefined}
      data-instant={priority ? "" : undefined}
      className={cx("fx-reveal flex min-w-0 [&>*]:w-full", className)}
    >
      {children}
    </div>
  );
}

/* Page furniture --------------------------------------------------------- */

/**
 * One gallery entry: the card, then a caption with its running number, its
 * name and format, and the motion principle it demonstrates. The numbering is
 * continuous across a page so "card 23" means one thing.
 */
export function FxTile({
  n,
  name,
  motion,
  className,
  children,
}: {
  n: number;
  name: string;
  motion: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure className={cx("flex min-w-0 flex-col", className)}>
      {n === 1 ? <FxPriority.Provider value={true}>{children}</FxPriority.Provider> : children}
      <figcaption className="mt-2.5 flex items-center gap-2 px-1 text-caption-1-medium text-text-tertiary">
        <span className="tabular-nums text-text-secondary">{String(n).padStart(2, "0")}</span>
        <span className="truncate">{name}</span>
        <span className="ms-auto shrink-0 rounded-full bg-background-secondary-default px-2 py-0.5">{motion}</span>
      </figcaption>
    </figure>
  );
}

export function FxSection({
  id,
  title,
  range,
  note,
  children,
}: {
  id: string;
  title: string;
  /** "01–07", shown next to the title so the numbering reads as a map. */
  range?: string;
  note: ReactNode;
  children: ReactNode;
}) {
  const category = categoryForPath(usePathname() ?? "");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="fx-section gallery-anchor">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={`${id}-title`} className="flex items-baseline gap-2 text-title-2-semibold text-text-primary">
          {title}
          {range ? <span className="text-body-medium text-text-tertiary tabular-nums">{range}</span> : null}
        </h2>
        {category ? (
          <Link
            href={`/designs/${category.id}/${familySlug(title)}-cards`}
            className="rounded-md text-caption-1-medium text-text-tertiary outline-none transition-colors hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            {title} card designs as a gallery
          </Link>
        ) : null}
      </div>
      <p className="mt-1 mb-6 max-w-[64ch] text-body-regular text-text-secondary">{note}</p>
      {children}
    </section>
  );
}

export function FxHeader({
  eyebrow,
  title,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="fx-section flex flex-col gap-4 !border-0 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <span className="inline-flex rounded-md bg-background-secondary-default px-1.5 py-1 text-caption-1-medium text-text-secondary">
          {eyebrow}
        </span>
        <h1 className="mt-3 text-title-1-semibold text-text-primary sm:text-display-4-semibold">{title}</h1>
        <p className="mt-2 max-w-[62ch] text-body-regular text-text-secondary">{children}</p>
      </div>
      {aside}
    </header>
  );
}
