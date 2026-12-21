"use client";

import { useEffect, useRef, type RefObject } from "react";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";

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

/** Rows fan open by depth: the first trails least, the last most. */
const ROW_DEPTH = [-50, -75, -100, -125];

/**
 * Positions one layer for the current reveal: it trails the curtain by `depth`
 * (% of its own height) across `range` and fades in over the first 70% of it.
 */
function applyLayer(el: HTMLElement, reveal: number, depth: number, start: number, end: number) {
  const span = end - start;
  const y = Math.min(1, Math.max(0, (reveal - start) / span));
  const fade = Math.min(1, Math.max(0, (reveal - start) / (span * 0.7)));
  el.style.transform = `translateY(${(depth * (1 - y)).toFixed(2)}%)`;
  el.style.opacity = fade.toFixed(3);
}

/**
 * The footer: a curtain, and an index of one thing — setproduct.com.
 *
 * The page above lifts away (`sticky bottom-0` footer at `z-0` under a `z-10`
 * content block, CSS only) and four rows open in layers, each trailing the
 * curtain at its own depth. The reveal is driven by one rAF-throttled scroll
 * listener writing inline styles, so the shared pages ship no animation
 * library for it.
 *
 * Below md the footer is a normal block — a phone's short viewport cannot hold
 * a sticky footer, so the reveal is desktop-only and the content is not.
 */
export function FooterCurtain({ contentRef }: { contentRef: RefObject<HTMLElement | null> }) {
  const footerRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const content = contentRef.current;
    const footer = footerRef.current;
    if (!content || !footer) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const clear = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.transform = "";
      el.style.opacity = "";
    };

    const measure = () => {
      frame = 0;
      if (reduce.matches) {
        clear(headRef.current);
        rowRefs.current.forEach(clear);
        return;
      }
      // Measured from `contentRef` (the curtain), not the footer: a sticky
      // footer's own rect never moves while it is stuck.
      const revealed = window.innerHeight - content.getBoundingClientRect().bottom;
      const reveal = Math.min(1, Math.max(0, revealed / footer.offsetHeight));
      if (headRef.current) applyLayer(headRef.current, reveal, -12, 0, 0.7);
      rowRefs.current.forEach((row, i) => {
        if (row) applyLayer(row, reveal, ROW_DEPTH[i] ?? -125, 0.05 + i * 0.06, 1);
      });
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
  }, [contentRef]);

  return (
    <footer
      ref={footerRef}
      className="relative z-0 overflow-hidden bg-background-secondary-default md:sticky md:bottom-0"
    >
      <div className="mx-auto flex max-w-[88rem] flex-col gap-8 px-4 pt-12 pb-8 sm:px-6 md:pt-14">
        <div ref={headRef} className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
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
        </div>

        <ul role="list" className="flex flex-col border-t border-separator-border">
          {SETPRODUCT_SECTIONS.map((section, i) => (
            <IndexRow
              key={section.href}
              index={i}
              link={section}
              rowRef={(el) => {
                rowRefs.current[i] = el;
              }}
            />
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
  link,
  rowRef,
}: {
  index: number;
  link: FooterLink;
  rowRef: (el: HTMLLIElement | null) => void;
}) {
  return (
    <li ref={rowRef} className="border-b border-separator-border last:border-b-0">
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
    </li>
  );
}
