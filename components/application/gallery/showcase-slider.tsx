"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { RiArrowLeftSLine } from "@/components/foundations/icons/remix/RiArrowLeftSLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";

import { IconButton } from "@/components/base/buttons/icon-button";
import { useDirection } from "@/components/foundations/direction/direction";
import { cx } from "@/utils/cx";

/**
 * A horizontal, snap-scrolling strip for the home page's showcase rows.
 *
 * The slides are rendered by the server and passed in as children; this
 * component only owns the scrolling: native overflow (trackpad, touch, and
 * Shift+wheel all work), snap points, and a pair of arrow buttons that appear
 * on hover and disappear at either end. The far edge fades into the page so
 * the strip reads as "there is more", not as cropped.
 */
export function ShowcaseSlider({
  label,
  children,
  surface = "page",
}: {
  label: string;
  children: ReactNode;
  /** The surface the strip sits on, so the edge fades into it rather than over it. */
  surface?: "page" | "secondary";
}) {
  const fadeFrom = surface === "page" ? "from-background-full" : "from-background-secondary-default";
  const track = useRef<HTMLDivElement>(null);
  const direction = useDirection();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    // scrollLeft is negative in RTL; the magnitude is what matters.
    const left = Math.abs(el.scrollLeft);
    setAtStart(left < 4);
    setAtEnd(left + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    measure();
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  const page = (sign: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const step = el.clientWidth * 0.8 * sign * (direction === "rtl" ? -1 : 1);
    el.scrollBy({ left: step, behavior: "smooth" });
  };

  return (
    <div className="group/slider relative min-w-0">
      <div
        ref={track}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        className={cx(
          // Vertical padding sits inside the scroll box so a lifted card and its
          // shadow are not clipped; the negative margin hands the space back.
          "-my-4 flex snap-x snap-mandatory scroll-ps-4 gap-3 overflow-x-auto overscroll-x-contain px-1 py-4",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
        )}
      >
        {children}
        {/* Room for the last slide to clear the fade. */}
        <span aria-hidden className="w-12 shrink-0" />
      </div>

      <div
        aria-hidden
        className={cx(
          "pointer-events-none absolute inset-y-0 start-0 w-12 bg-linear-to-r to-transparent transition-opacity duration-200 rtl:bg-linear-to-l",
          fadeFrom,
          atStart ? "opacity-0" : "opacity-100",
        )}
      />
      <div
        aria-hidden
        className={cx(
          "pointer-events-none absolute inset-y-0 end-0 w-20 bg-linear-to-l to-transparent transition-opacity duration-200 rtl:bg-linear-to-r",
          fadeFrom,
          atEnd ? "opacity-0" : "opacity-100",
        )}
      />

      <div className="pointer-events-none absolute inset-y-0 start-2 end-2 hidden items-center justify-between md:flex">
        <IconButton
          icon={RiArrowLeftSLine}
          size="small"
          aria-label="Previous cards"
          onClick={() => page(-1)}
          className={cx(
            "pointer-events-auto shadow-md transition-[opacity,scale] duration-200 ease-out rtl:-scale-x-100",
            atStart ? "invisible scale-90 opacity-0" : "opacity-0 group-hover/slider:opacity-100 focus-visible:opacity-100",
          )}
        />
        <IconButton
          icon={RiArrowRightSLine}
          size="small"
          aria-label="Next cards"
          onClick={() => page(1)}
          className={cx(
            "pointer-events-auto shadow-md transition-[opacity,scale] duration-200 ease-out rtl:-scale-x-100",
            atEnd ? "invisible scale-90 opacity-0" : "opacity-0 group-hover/slider:opacity-100 focus-visible:opacity-100",
          )}
        />
      </div>
    </div>
  );
}
