import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";

import { cx } from "@/utils/cx";
import { Img } from "@/components/foundations/image/img";

/**
 * The seventh slide of every showcase row: a door into the section, not one
 * more specimen. It sits after the last card so a reader who has scrolled the
 * whole strip meets an exit instead of an edge.
 *
 * It is a server component. The motion is CSS only: the thumbnails in the fan
 * spread on hover, and the arrow nudges forward. Both use the same easing as
 * the cards beside it so the row moves as one piece.
 */
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export function ShowcaseMore({
  href,
  eyebrow,
  title,
  detail,
  height,
  preview,
}: {
  href: string;
  eyebrow: string;
  title: string;
  detail: string;
  height: number;
  preview: ReactNode;
}) {
  return (
    <Link
      href={href}
      style={{ height }}
      className={cx(
        "group/more relative flex w-72 shrink-0 snap-start flex-col overflow-hidden rounded-3xl p-4 outline-none",
        "bg-background-tertiary-default ring-1 ring-border-button-default",
        `transition-colors duration-500 ${EASE}`,
        "hover:bg-background-secondary-hover",
        "focus-visible:ring-2 focus-visible:ring-border-focus-ring",
      )}
    >
      <span className="relative block min-h-0 flex-1">{preview}</span>

      <span className="mt-3 flex items-end justify-between gap-3">
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="text-caption-1-semibold text-text-tertiary uppercase">{eyebrow}</span>
          <span className="text-headline-semibold text-text-primary">{title}</span>
          <span className="text-pretty text-body-2-regular text-text-tertiary">{detail}</span>
        </span>
        <span
          aria-hidden
          className={cx(
            "grid size-9 shrink-0 place-items-center rounded-full bg-accent-500 text-text-white shadow-sm",
            `transition-transform duration-500 ${EASE} group-hover/more:translate-x-1 rtl:-scale-x-100 rtl:group-hover/more:-translate-x-1`,
          )}
        >
          <RiArrowRightLine className="size-4" />
        </span>
      </span>
    </Link>
  );
}

export type FanThumb = { light: string; dark: string };

/**
 * Three real cards stacked like a hand of cards. Resting, they overlap; on
 * hover they open out. The offsets live in CSS variables so the hover rule can
 * scale them without a second set of inline styles.
 */
export function ShowcaseFan({ thumbs }: { thumbs: FanThumb[] }) {
  const tilt = [-7, 0, 7];
  const shift = [-20, 0, 20];
  const count = Math.min(thumbs.length, 3);

  return (
    <span aria-hidden className="absolute inset-0">
      {thumbs.slice(0, count).map((thumb, i) => {
        const style = {
          "--x": `${shift[i] ?? 0}px`,
          "--r": `${tilt[i] ?? 0}deg`,
          zIndex: i === 1 ? 3 : 2 - Math.abs(i - 1),
        } as CSSProperties;
        return (
          <span
            key={thumb.light}
            style={style}
            className={cx(
              "absolute inset-0 m-auto h-[11rem] w-[8.5rem] overflow-hidden rounded-2xl border border-border-button-default shadow-sm",
              "[transform:translateX(var(--x))_rotate(var(--r))]",
              `transition-transform duration-500 ${EASE}`,
              "group-hover/more:[transform:translateX(calc(var(--x)*1.7))_rotate(calc(var(--r)*1.5))]",
            )}
          >
            <Img src={thumb.light} alt="" sizes="136px" loading="lazy" decoding="async" className="size-full object-cover dark:hidden" />
            <Img src={thumb.dark} alt="" sizes="136px" loading="lazy" decoding="async" className="hidden size-full object-cover dark:block" />
          </span>
        );
      })}
    </span>
  );
}

