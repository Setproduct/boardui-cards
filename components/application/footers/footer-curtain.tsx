"use client";

import { useEffect, useRef, type RefObject } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { RiArrowRightUpLine } from "@remixicon/react";

import {
  CARD_UI_LINKS,
  LEGAL_LINKS,
  SETPRODUCT_SECTIONS,
  YEAR,
  sp,
  type FooterLink,
} from "@/components/application/footers/footer-links";
import { FooterAnchor, linkFocus } from "@/components/application/footers/footer-parts";
import { SetproductLogo } from "@/components/application/footers/setproduct-logo";
import { cx } from "@/utils/cx";

const EASE_OUT = "ease-[cubic-bezier(0.23,1,0.32,1)]";

/**
 * 0 → 1 as the content's bottom edge lifts off the footer.
 *
 * Measured from `contentRef` (the curtain), not the footer: a sticky footer's
 * own rect never moves while it is stuck, so it cannot report its own reveal.
 */
function useCurtainProgress(
  contentRef: RefObject<HTMLElement | null>,
  footerRef: RefObject<HTMLElement | null>,
) {
  const progress = useMotionValue(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const content = contentRef.current;
      const footer = footerRef.current;
      if (!content || !footer) return;
      const revealed = window.innerHeight - content.getBoundingClientRect().bottom;
      progress.set(Math.min(1, Math.max(0, revealed / footer.offsetHeight)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [contentRef, footerRef, progress]);

  return progress;
}

/** A layer that trails the curtain by `from` (% of its own height), fading in. */
function useLayer(progress: MotionValue<number>, from: number, range: [number, number] = [0, 1]) {
  const reduce = useReducedMotion();
  const y = useTransform(progress, range, reduce ? ["0%", "0%"] : [`${from}%`, "0%"]);
  const opacity = useTransform(
    progress,
    [range[0], range[0] + (range[1] - range[0]) * 0.7],
    reduce ? [1, 1] : [0, 1],
  );
  return { y, opacity };
}

/** Rows fan open by depth: the first trails least, the last most. */
const ROW_DEPTH = [-50, -75, -100, -125];

/**
 * The footer: a curtain, and an index of one thing — setproduct.com.
 *
 * The page above lifts away (`sticky bottom-0` footer at `z-0` under a `z-10`
 * content block, CSS only) and four rows open in layers, each trailing the
 * curtain at its own depth. No descriptions, no article list, no second
 * paragraph: a footer gets skimmed, so it carries labels and one sentence.
 *
 * Below md the footer is a normal block — a phone's short viewport cannot hold
 * a sticky footer, so the reveal is desktop-only and the content is not.
 */
export function FooterCurtain({ contentRef }: { contentRef: RefObject<HTMLElement | null> }) {
  const footerRef = useRef<HTMLElement>(null);
  const progress = useCurtainProgress(contentRef, footerRef);
  const head = useLayer(progress, -12, [0, 0.7]);

  return (
    <footer
      ref={footerRef}
      className="relative z-0 overflow-hidden bg-background-secondary-default md:sticky md:bottom-0"
    >
      <div className="mx-auto flex max-w-[88rem] flex-col gap-8 px-4 pt-12 pb-8 sm:px-6 md:pt-14">
        <motion.div style={head} className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <SetproductLogo />
            <p className="max-w-[38ch] text-body-regular text-pretty text-text-secondary">
              card-ui.com is an open sample from Setproduct, a publication for founders and builders.
            </p>
          </div>
          <a
            href={sp("/")}
            target="_blank"
            rel="noopener"
            className={cx(
              "group inline-flex items-center gap-2 text-body-medium text-text-primary transition-colors duration-150 ease hover:text-accent-600",
              linkFocus,
            )}
          >
            setproduct.com
            <RiArrowRightUpLine
              aria-hidden
              className={cx(
                "size-4 text-foreground-icon-tertiary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground-icon-primary",
                EASE_OUT,
              )}
            />
          </a>
        </motion.div>

        <ul role="list" className="flex flex-col border-t border-separator-border">
          {SETPRODUCT_SECTIONS.map((section, i) => (
            <IndexRow key={section.href} index={i} progress={progress} link={section} />
          ))}
        </ul>
      </div>

      <div className="mx-auto flex max-w-[88rem] flex-col gap-2 border-t border-separator-border px-4 py-4 text-caption-1-medium text-text-tertiary sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:px-6">
        <span>© {YEAR} Setproduct · MIT</span>
        <ul role="list" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {CARD_UI_LINKS.map((link) => (
            <li key={link.href}>
              <FooterAnchor link={link} className="text-caption-1-medium text-text-tertiary" />
            </li>
          ))}
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <FooterAnchor link={link} className="text-caption-1-medium text-text-tertiary" />
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

function IndexRow({
  index,
  progress,
  link,
}: {
  index: number;
  progress: MotionValue<number>;
  link: FooterLink;
}) {
  const layer = useLayer(progress, ROW_DEPTH[index] ?? -125, [0.05 + index * 0.06, 1]);

  return (
    <motion.li style={layer} className="border-b border-separator-border last:border-b-0">
      <a
        href={link.href}
        target="_blank"
        rel="noopener"
        className={cx(
          "group grid grid-cols-[2rem_1fr_auto] items-center gap-4 py-4 md:grid-cols-[2.5rem_1fr_auto] md:py-5",
          linkFocus,
        )}
      >
        <span className="text-caption-1-semibold tabular-nums text-text-tertiary">0{index + 1}</span>
        <span
          className={cx(
            "text-display-4-semibold text-text-primary transition-transform duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2",
            EASE_OUT,
          )}
        >
          {link.label}
        </span>
        <span
          className={cx(
            "grid size-9 place-items-center rounded-full border border-border-button-default text-foreground-icon-secondary transition-[background-color,border-color,color,transform] duration-200 group-hover:border-accent-500 group-hover:bg-accent-500 group-hover:text-text-white group-active:scale-95",
            EASE_OUT,
          )}
        >
          <RiArrowRightUpLine aria-hidden className="size-4" />
        </span>
      </a>
    </motion.li>
  );
}
