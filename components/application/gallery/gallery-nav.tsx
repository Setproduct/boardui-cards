"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiGithubFill } from "@/components/foundations/icons/remix/RiGithubFill";
import { RiMenuLine } from "@/components/foundations/icons/remix/RiMenuLine";
import { RiPushpin2Fill } from "@/components/foundations/icons/remix/RiPushpin2Fill";

import { ThemeToggle } from "@/components/application/theme/theme-toggle";
import { ButtonLink } from "@/components/base/buttons/button";
import { IconButton, IconLinkButton } from "@/components/base/buttons/icon-button";
import {
  BOARDUI_PRO_URL,
  GITHUB_URL,
  PINNED_CATEGORIES,
  PLANNED_A_Z,
  SHIPPED_A_Z,
  PLANNED_FORMATS,
  SHIPPED_FORMATS,
  SHIPPED_SECTIONS,
  categoryForPath,
  formatsFor,
  type GalleryCategory,
  type SubNavItem,
} from "@/components/application/gallery/site-config";
import { cx } from "@/utils/cx";

/* ---------------------------------------------------------------------------
 * Navigation rows
 *
 * Geometry follows the BoardUI sidebar exactly — 36px rows, 20px icons, p-2,
 * radius/2lg, the accent gradient on the selected row — because this is the
 * same shell in a different product. What it drops is everything the starter's
 * sidebar carries for a chat app: the workspace switcher, the team card, the
 * settings modal, the collapse rail. A gallery has one list, so the list is all
 * there is.
 * ------------------------------------------------------------------------- */

type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

function NavRow({
  category,
  isActive,
  onNavigate,
}: {
  category: GalleryCategory;
  isActive: boolean;
  onNavigate?: () => void;
}) {
  const Icon: IconComponent = category.icon;
  const href = category.status === "shipped" ? category.href : undefined;

  const inner = (
    <>
      <span className="flex min-w-0 items-center gap-2">
        <Icon
          className={cx(
            "size-5 shrink-0",
            isActive ? "text-text-white" : "text-foreground-icon-secondary",
          )}
          aria-hidden
        />
        <span
          className={cx(
            "truncate text-body-medium",
            isActive ? "text-text-white" : "text-text-secondary",
          )}
        >
          {category.label}
        </span>
      </span>
      {category.count !== undefined ? (
        <span
          className={cx(
            "shrink-0 rounded-sm px-1 py-px text-caption-1-semibold tabular-nums",
            isActive ? "bg-white/20 text-text-white" : "bg-badge-neutral-background text-text-secondary",
          )}
        >
          {category.count}
        </span>
      ) : category.target !== undefined ? (
        /* A planned row carries the number the section is aiming for rather
         * than a word: "~38" says more about scope than "Soon" ever will.
         * The tilde keeps it honest — it is a plan, not a promise. */
        <span
          className={cx(
            "shrink-0 text-caption-2-medium tabular-nums",
            isActive ? "text-text-white/70" : "text-text-tertiary",
          )}
          title={`Planned: about ${category.target} cards`}
        >
          ~{category.target}
        </span>
      ) : (
        <span
          className={cx(
            "shrink-0 text-caption-2-medium",
            isActive ? "text-text-white/70" : "text-text-tertiary",
          )}
        >
          Soon
        </span>
      )}
    </>
  );

  const className = cx(
    "flex w-full items-center justify-between gap-2 rounded-2lg p-2.5",
    isActive
      ? "bg-linear-to-b from-accent-500 to-accent-600 shadow-nav-selected"
      : href
        ? "transition-colors duration-150 ease hover:bg-background-secondary-hover"
        : "cursor-default",
  );

  // A category without a page is a label, not a link: a row that navigates
  // nowhere is the fastest way to make a nav feel broken.
  if (!href) {
    return (
      <span aria-disabled="true" className={cx(className, "opacity-60")} title="Not built yet">
        {inner}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
      className={className}
    >
      {inner}
    </Link>
  );
}

/**
 * The second level: the format anchors of the category being viewed.
 *
 * It renders only under the open category, so the rail never shows two lists at
 * once — and it is the reason the rail earns its width on a single page: ten
 * formats is a long scroll, and a jump list beats thirty swipes.
 */
function SubNav({
  items,
  activeId,
  onNavigate,
}: {
  items: readonly SubNavItem[];
  activeId: string;
  onNavigate?: () => void;
}) {
  if (items.length === 0) return null;

  // A heading is written when the group changes, not when each item declares
  // one, so the same list works with or without groups.
  let seen = "";

  return (
    <ul className="m-0 flex list-none flex-col gap-px ps-4">
      {items.map((item) => {
        const isActive = activeId === item.id;
        const heading = item.group && item.group !== seen ? item.group : null;
        if (item.group) seen = item.group;

        return (
          <li key={item.id} className="relative">
            {heading ? (
              <p className="m-0 pb-1 pt-2.5 ps-3 text-caption-2-semibold uppercase tracking-wide text-text-tertiary">
                {heading}
              </p>
            ) : null}
            <span
              aria-hidden
              className={cx(
                "absolute inset-y-0 start-0 w-px",
                isActive ? "bg-accent-500" : "bg-separator-border",
              )}
            />
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              aria-current={isActive ? "true" : undefined}
              className={cx(
                "block truncate rounded-md py-1.5 pe-2 ps-3 text-body-2-regular outline-none transition-colors duration-150 ease",
                "focus-visible:ring-2 focus-visible:ring-border-focus-ring",
                isActive ? "text-text-primary" : "text-text-tertiary hover:text-text-secondary",
              )}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Reports which format section is in view.
 *
 * The root margin makes "active" mean the section whose heading has passed the
 * top bar, not the one merely touching the viewport edge — otherwise two rows
 * light up at once through the whole page.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  const key = ids.join("|");

  useEffect(() => {
    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-88px 0px -60% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

/**
 * The rail's contents, shared by the desktop panel and the phone drawer.
 *
 * `inline` drops the panel surface: inside the drawer the panel *is* the
 * surface, and a second border inside it would read as a nested box.
 */
export function GalleryNav({
  activeFormat = "",
  onNavigate,
  inline = false,
}: {
  activeFormat?: string;
  onNavigate?: () => void;
  inline?: boolean;
}) {
  const pathname = usePathname() ?? "";
  const active = categoryForPath(pathname);
  const formats = formatsFor(active?.id);

  const renderRow = (category: GalleryCategory) => (
    <div key={category.id} className="flex flex-col gap-1">
      <NavRow category={category} isActive={active?.id === category.id} onNavigate={onNavigate} />
      {active?.id === category.id ? (
        <SubNav items={formats} activeId={activeFormat} onNavigate={onNavigate} />
      ) : null}
    </div>
  );

  return (
    <nav
      aria-label="Card categories"
      className={cx("flex min-h-0 flex-col gap-5", inline && "gap-3")}
    >
      {PINNED_CATEGORIES.length > 0 ? (
        // Pinned sits outside the A–Z order on purpose: a dashed hairline
        // under it says "held here", the same way a pinned chat does.
        <div className="flex flex-col gap-1 border-b border-dashed border-separator-border pb-4">
          <p className="gallery-nav__group">
            <span className="inline-flex items-center gap-1">
              <RiPushpin2Fill className="size-3 rotate-45 text-accent-500" aria-hidden />
              Pinned
            </span>
          </p>
          {PINNED_CATEGORIES.map(renderRow)}
        </div>
      ) : null}

      <div className="flex flex-col gap-1">
        <p className="gallery-nav__group">
          Categories
          <span className="gallery-nav__group-count">A–Z</span>
        </p>
        {SHIPPED_A_Z.map(renderRow)}
      </div>

      <div className="flex flex-col gap-1">
        <p className="gallery-nav__group">
          Coming next
          <span className="gallery-nav__group-count">{PLANNED_FORMATS} cards</span>
        </p>
        {PLANNED_A_Z.map((category) => (
          <NavRow key={category.id} category={category} isActive={false} />
        ))}
      </div>

      <div className="mt-auto hidden flex-col gap-2 pt-4 lg:flex">
        <p className="gallery-nav__note">
          {SHIPPED_FORMATS} cards shipped, plus {SHIPPED_SECTIONS} lab sections. Every one is a real
          component, on semantic tokens, dark mode included.
        </p>
      </div>
    </nav>
  );
}

/* ---------------------------------------------------------------------------
 * Top bar
 *
 * One sticky row above everything: the drawer trigger, the product name, then
 * the three things a visitor may want — the theme, the repository, and the way
 * to BoardUI Pro. Staying put while the page scrolls is the whole point: it is
 * what makes the theme control reachable from the bottom of a ten-format page.
 * ------------------------------------------------------------------------- */

export function GalleryTopBar({
  onOpenNav,
  actions,
}: {
  onOpenNav: () => void;
  actions?: ReactNode;
}) {
  return (
    <header className="gallery-topbar">
      <div className="gallery-topbar__inner">
        <div className="flex min-w-0 items-center gap-1.5">
          <IconButton
            icon={RiMenuLine}
            size="small"
            aria-label="Open card categories"
            aria-haspopup="dialog"
            onClick={onOpenNav}
            className="lg:hidden"
          />
          <Link href="/" className="gallery-brand" aria-label="BoardUI cards, home">
            <span aria-hidden className="gallery-brand__mark">
              <span className="gallery-brand__mark-inner" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="gallery-brand__name">BoardUI cards</span>
              <span className="gallery-brand__tag">Card inspiration, one component at a time</span>
            </span>
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {actions}
          <ThemeToggle appearance="segmented" size="small" />
          {GITHUB_URL ? (
            <IconLinkButton
              icon={RiGithubFill}
              size="small"
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Card repository on GitHub"
            />
          ) : (
            <IconButton
              icon={RiGithubFill}
              size="small"
              aria-label="GitHub repository — opens once every category ships"
              title="The repository opens when all categories ship"
              disabled
            />
          )}
          <ButtonLink
            href={BOARDUI_PRO_URL}
            target="_blank"
            rel="noreferrer"
            size="small"
            variant="secondary"
            trailingIcon={RiArrowRightUpLine}
            className="hidden sm:inline-flex"
          >
            BoardUI Pro
          </ButtonLink>
          <ButtonLink
            href={BOARDUI_PRO_URL}
            target="_blank"
            rel="noreferrer"
            size="small"
            variant="secondary"
            iconOnly
            leadingIcon={RiArrowRightUpLine}
            aria-label="BoardUI Pro"
            className="sm:hidden"
          />
        </div>
      </div>
    </header>
  );
}
