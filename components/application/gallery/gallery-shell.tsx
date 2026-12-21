"use client";

import { useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

import { FooterCurtain } from "@/components/application/footers/footer-curtain";
import { GalleryNav, GalleryTopBar } from "@/components/application/gallery/gallery-nav";
import { ScrollFade, useScrollFade } from "@/components/foundations/scroll-fade/scroll-fade";
import { cx } from "@/utils/cx";

// The mobile category drawer is the only thing on a gallery page that pulls in
// the modal/dialog stack; load it the first time the menu is opened.
const Drawer = dynamic(() => import("@/components/base/drawer/drawer").then((mod) => mod.Drawer), {
  ssr: false,
});

/**
 * The gallery's page frame: a sticky top bar, a sticky category rail, the page
 * content, and the footer that lifts out from under the page like a curtain.
 *
 * Why a rail and not a floating card: this is a browsing product, not a
 * dashboard. The reader is here to scan ten cards, jump to the ninth, and
 * leave — so the nav has to stay on screen while the content scrolls past it,
 * and it has to be a list of families rather than a single page's sections.
 *
 * Scroll behaviour: the bar sticks to the viewport, the rail sticks under it
 * and scrolls on its own only when the category list outgrows the viewport.
 * Both are `sticky`, not `fixed`, so the page keeps a single scroll axis and a
 * phone never gets a header eating a third of the screen.
 */
export function GalleryShell({
  children,
  activeFormat = "",
  contentClassName,
  actions,
}: {
  children: ReactNode;
  /** The format anchor the rail should highlight, if the page has formats. */
  activeFormat?: string;
  /** Overrides the content column, e.g. for a page that wants full width. */
  contentClassName?: string;
  /** Page-specific controls in the top bar, left of the theme switch. */
  actions?: ReactNode;
}) {
  const [navOpen, setNavOpen] = useState(false);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const fade = useScrollFade();
  // The page sheet the footer lifts out from under: same ref serves the
  // preview route and every gallery page.
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="gallery-shell">
      {/* The "curtain": everything above the footer lives in this opaque
          sheet. It scrolls up over the sticky footer (z-0), so the reveal is
          pure CSS and needs no JavaScript. */}
      <div
        ref={contentRef}
        className="relative z-10 rounded-b-3xl border-b border-border-button-default bg-background-full shadow-sm"
      >
        <GalleryTopBar
          onOpenNav={() => {
            setDrawerMounted(true);
            setNavOpen(true);
          }}
          actions={actions}
        />

        <div className="gallery-shell__body">
          <aside className="gallery-rail" aria-label="Secondary">
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div
                onScroll={fade.onScroll}
                className="gallery-rail__scroller"
              >
                <GalleryNav activeFormat={activeFormat} />
              </div>
              <ScrollFade progress={fade.progress} surfaceClassName="from-background-full" />
            </div>
          </aside>

          <main className={cx("gallery-main", contentClassName)}>{children}</main>
        </div>

        {/* Below lg the rail rides in as a drawer, so the same list serves a
            phone without a second implementation to keep in sync. */}
        {drawerMounted ? (
          <Drawer
            isOpen={navOpen}
            onOpenChange={setNavOpen}
            placement="start"
            size="sm"
            aria-label="Card categories"
          >
            {({ close }) => (
              <div className="flex h-full min-h-0 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                  <p className="m-0 text-body-medium font-semibold text-text-primary">Categories</p>
                  <button
                    type="button"
                    onClick={close}
                    className="cursor-pointer rounded-md px-2 py-1 text-caption-1-medium text-text-secondary outline-none transition-colors duration-150 ease hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                  >
                    Close
                  </button>
                </div>
                <div className="relative min-h-0 flex-1">
                  <div onScroll={fade.onScroll} className="h-full overflow-y-auto">
                    <GalleryNav
                      activeFormat={activeFormat}
                      onNavigate={close}
                      inline
                    />
                  </div>
                  <ScrollFade progress={fade.progress} surfaceClassName="from-background-primary-default" />
                </div>
              </div>
            )}
          </Drawer>
        ) : null}
      </div>

      <FooterCurtain contentRef={contentRef} />
    </div>
  );
}
