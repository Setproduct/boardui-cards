"use client";

import { useState, type ReactNode } from "react";
import { RiArrowDownLine } from "@/components/foundations/icons/remix/RiArrowDownLine";
import { RiArrowUpLine } from "@/components/foundations/icons/remix/RiArrowUpLine";
import { RiAttachmentLine } from "@/components/foundations/icons/remix/RiAttachmentLine";
import { RiCalendarEventLine } from "@/components/foundations/icons/remix/RiCalendarEventLine";
import { RiDraggable } from "@/components/foundations/icons/remix/RiDraggable";
import { RiDownloadLine } from "@/components/foundations/icons/remix/RiDownloadLine";
import { RiEditLine } from "@/components/foundations/icons/remix/RiEditLine";
import { RiHeartFill } from "@/components/foundations/icons/remix/RiHeartFill";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiMoreFill } from "@/components/foundations/icons/remix/RiMoreFill";
import { RiShareLine } from "@/components/foundations/icons/remix/RiShareLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiDeleteBinLine } from "@/components/foundations/icons/remix/RiDeleteBinLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import {
  Dropdown,
  DropdownGroup,
  DropdownItem,
  DropdownPopover,
  DropdownTrigger,
} from "@/components/base/dropdown/dropdown";
import { Avatar } from "@/components/base/avatar/avatar";
import { Chip } from "@/components/base/badges/chip";
import { Card, CardMedia } from "@/components/application/cards/card";
import { SceneMedia } from "@/components/application/cards/illustrations";
import { cx } from "@/utils/cx";

/* ------------------------------------------------------------------------- */
/* Data card — title, key value, status. The value leads.                     */
/* ------------------------------------------------------------------------- */

export function DataCard({
  title,
  value,
  unit,
  delta,
  caption,
  sparkline,
  href,
}: {
  title: string;
  value: string;
  unit?: string;
  delta?: { value: string; direction: "up" | "down" | "flat" };
  caption?: string;
  sparkline?: number[];
  href?: string;
}) {
  return (
    <Card
      title={title}
      href={href}
      value={value}
      valueUnit={unit}
      className="card-stat"
      footer={
        <>
          {caption ? <p className="card__footer-meta">{caption}</p> : null}
          {delta ? <DeltaPill {...delta} /> : null}
        </>
      }
    >
      {sparkline ? <Sparkline points={sparkline} positive={delta?.direction !== "down"} /> : null}
    </Card>
  );
}

/** The sign and the arrow carry the direction, so colour is never the only cue. */
export function DeltaPill({
  value,
  direction,
}: {
  value: string;
  direction: "up" | "down" | "flat";
}) {
  const Icon = direction === "up" ? RiArrowUpLine : direction === "down" ? RiArrowDownLine : null;
  const color = direction === "up" ? "lime" : direction === "down" ? "rose" : "neutral";

  return (
    <Chip color={color} variant="caption" className="card-stat__delta">
      {Icon ? <Icon className="size-3.5" aria-hidden="true" /> : null}
      <span>
        {direction === "up" ? "+" : direction === "down" ? "−" : ""}
        {value}
      </span>
      <span className="sr-only">
        {direction === "up" ? "increase" : direction === "down" ? "decrease" : "no change"}
      </span>
    </Chip>
  );
}

/** No axes at this size: the shape of the trend is the whole message. */
function Sparkline({ points, positive }: { points: number[]; positive: boolean }) {
  const width = 220;
  const height = 48;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const step = width / (points.length - 1);
  const path = points
    .map((point, index) => {
      const x = index * step;
      const y = height - ((point - min) / range) * (height - 6) - 3;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      className="card-stat__sparkline"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ color: positive ? "var(--color-accent-500)" : "var(--color-status-rose-text)" }}
    >
      <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------------- */
/* Stat card — the compact dashboard row: label, value, delta.                */
/* ------------------------------------------------------------------------- */

export function StatCard({
  label,
  value,
  delta,
  caption,
  icon,
}: {
  label: string;
  value: string;
  delta?: { value: string; direction: "up" | "down" | "flat" };
  caption?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="card card--stat">
      <div className="card-stat__row">
        <div>
          {/* The label is the card's heading: a `<p>` here left the only card in
              the grid with no accessible name and no place in the outline. */}
          <h3 className="card-stat__label">{label}</h3>
          <p className="card__value">{value}</p>
        </div>
        {icon ? (
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-background-secondary-default text-foreground-icon-secondary">
            {icon}
          </span>
        ) : null}
      </div>
      <div className="card__footer">
        {caption ? <p className="card__footer-meta">{caption}</p> : null}
        {delta ? <DeltaPill {...delta} /> : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Product card — the image carries the decision.                             */
/* ------------------------------------------------------------------------- */

export function ProductCard({
  title,
  price,
  oldPrice,
  rating,
  reviews,
  scene,
  inStock = true,
  href = "#",
  variant = "shop",
}: {
  title: string;
  price: string;
  oldPrice?: string;
  rating?: number;
  reviews?: number;
  scene: "chair-violet" | "chair-pink" | "chair-blue";
  inStock?: boolean;
  href?: string;
  /**
   * `shop`   — title link + one primary button: two tab stops.
   * `wishlist` — title link + heart only, no CTA, like Airbnb's listing card.
   *
   * Never both. Three focusable elements in a card means 72 Tab presses to
   * cross a 24-card grid, and the article draws the ceiling at two.
   */
  variant?: "shop" | "wishlist";
}) {
  const wishlistOnly = variant === "wishlist";

  return (
    <Card
      title={title}
      href={href}
      media={<SceneMedia scene={scene} variant="product" />}
      mediaOverlay={wishlistOnly ? <WishlistButton title={title} /> : undefined}
      state={inStock ? "default" : "disabled"}
      reason={inStock ? undefined : "Out of stock until 12 Dec"}
      status={
        <>
          {rating !== undefined ? (
            <span className="inline-flex items-center gap-1 text-body-2-medium text-text-secondary">
              <RiStarFill className="size-3.5 text-status-yellow-text" aria-hidden="true" />
              <span className="font-semibold text-text-primary">{rating}</span>
              <span className="text-text-tertiary">
                {reviews} review{reviews === 1 ? "" : "s"}
              </span>
            </span>
          ) : null}
          {inStock ? null : <Chip color="rose">Out of stock</Chip>}
        </>
      }
      value={
        <span className="flex items-baseline gap-2">
          {price}
          {oldPrice ? (
            <span className="text-body-medium font-normal text-text-tertiary line-through">
              {oldPrice}
            </span>
          ) : null}
        </span>
      }
      actions={
        wishlistOnly ? undefined : (
          <Button variant="primary" size="medium" className="w-full" disabled={!inStock}>
            {inStock ? "Add to cart" : "Unavailable"}
          </Button>
        )
      }
    />
  );
}

/**
 * The heart in the wishlist layout. It has to actually toggle: an icon that
 * looks pressed and does nothing is the worst of both states. The fill plus
 * `aria-pressed` carries the meaning, so the colour is never the only signal.
 */
function WishlistButton({ title }: { title: string }) {
  const [saved, setSaved] = useState(false);
  return (
    <IconButton
      icon={saved ? RiHeartFill : RiHeartLine}
      size="medium"
      aria-label={saved ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
      aria-pressed={saved}
      onClick={() => setSaved((value) => !value)}
      className={cx("rounded-full", saved && "text-status-rose-text")}
    />
  );
}

/* ------------------------------------------------------------------------- */
/* Task card — Linear's lesson: fixed positions, tight padding, no media.      */
/* ------------------------------------------------------------------------- */

export function TaskCard({
  title,
  id,
  status,
  statusColor = "blue",
  due,
  assignee,
}: {
  title: string;
  id: string;
  status: string;
  statusColor?: "blue" | "purple" | "lime" | "orange" | "rose" | "neutral";
  due: string;
  assignee: string;
}) {
  return (
    <Card
      title={title}
      href="#"
      size="compact"
      className="card-task"
      meta={
        <span className="inline-flex items-center gap-1.5">
          <RiDraggable className="card-task__drag size-3.5" aria-hidden="true" />
          <span className="font-mono text-caption-1-medium">{id}</span>
        </span>
      }
      footer={
        <div className="card-task__meta !mt-0 w-full justify-between">
          <Chip color={statusColor} variant="caption">
            {status}
          </Chip>
          <span className="inline-flex items-center gap-1 text-caption-1-medium text-text-tertiary">
            <RiCalendarEventLine className="size-3.5" aria-hidden="true" />
            {due}
          </span>
          <Avatar size="xs" initials={assignee} color="blue" />
        </div>
      }
    />
  );
}

/* ------------------------------------------------------------------------- */
/* Event card — a 48px date block beats a full date string.                    */
/* ------------------------------------------------------------------------- */

export function EventCard({
  title,
  day,
  month,
  time,
  place,
}: {
  title: string;
  day: string;
  month: string;
  time: string;
  place: string;
}) {
  return (
    <div className="card">
      <div className="card-event">
        <div className="card-event__date" aria-hidden="true">
          <span className="card-event__day">{day}</span>
          <span className="card-event__month">{month}</span>
        </div>
        <div className="min-w-0">
          <h3 className="card__title !mt-0 !min-h-0 card__title--single">
            <a className="card__link" href="#">
              {title}
            </a>
          </h3>
          <p className="card__meta !mt-1">
            {time} · {place}
          </p>
          <span className="sr-only">
            {month} {day}, {time}, {place}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* File card — one primary, two secondary, the rest behind a menu.             */
/* ------------------------------------------------------------------------- */

/**
 * File card. The controls are wired: a demo where Download and the overflow
 * menu are painted on is a demo of a lie. Every action lands somewhere visible
 * — a status line, an inline rename, or a removable row with Undo.
 */
export function FileCard({
  name,
  meta,
  size,
}: {
  name: string;
  meta: string;
  size: string;
}) {
  const [title, setTitle] = useState(name);
  const [notice, setNotice] = useState<string | null>(null);
  const [renaming, setRenaming] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [draft, setDraft] = useState(name);
  /* DropdownItem is a plain button, not a react-aria menuitem, so nothing
   * closes the panel for us: left alone, the menu would hang over the inline
   * rename input. Every action closes it first, then does its work. */
  const [menuOpen, setMenuOpen] = useState(false);
  const choose = (action: () => void) => () => {
    setMenuOpen(false);
    action();
  };

  if (removed) {
    return (
      <div className="card">
        <div className="card-empty">
          <p className="card-empty__title">{title} deleted</p>
          <p className="card-empty__text">It leaves the folder and comes back on Undo.</p>
          <div className="card-empty__action card__above">
            <Button
              variant="secondary"
              size="small"
              onClick={() => {
                setRemoved(false);
                setNotice("Restored");
              }}
            >
              Undo
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background-secondary-default text-foreground-icon-secondary">
          <RiAttachmentLine className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="card__title !mt-0 !min-h-0 card__title--single">
            {renaming ? (
              <input
                autoFocus
                value={draft}
                aria-label={`New name for ${title}`}
                onChange={(event) => setDraft(event.target.value)}
                onBlur={() => {
                  setRenaming(false);
                  setTitle(draft.trim() || title);
                  setNotice("Renamed");
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") event.currentTarget.blur();
                  if (event.key === "Escape") {
                    setDraft(title);
                    setRenaming(false);
                  }
                }}
                className="w-full rounded-md border border-border-button-default bg-background-primary-default px-2 py-1 text-body-2-regular text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
              />
            ) : (
              <a className="card__link" href="#">
                {title}
              </a>
            )}
          </h3>
          <p className="card__meta !mt-1">
            {meta} · {size}
          </p>
          <p className="card__footer-meta mt-1 min-h-4" role="status">
            {notice ?? ""}
          </p>
        </div>
      </div>
      {/* Two tab stops, not three: the title link is one and the menu is two.
          Download used to be a third button here, which broke the lab's own
          ceiling — every action beyond the title belongs in the menu. */}
      <div className="card__footer !justify-end">
        <Dropdown isOpen={menuOpen} onOpenChange={setMenuOpen}>
          <DropdownTrigger
            aria-label={`More actions for ${title}`}
            className="card__above flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-foreground-icon-secondary outline-none transition-colors duration-150 ease hover:bg-background-secondary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            <RiMoreFill className="size-4 shrink-0" aria-hidden />
          </DropdownTrigger>
          <DropdownPopover aria-label={`More actions for ${title}`} placement="bottom end" className="w-[180px] p-2">
            <DropdownGroup>
              <DropdownItem
                onSelect={choose(() => setNotice(`Downloading ${title} · ${size}`))}
                className="px-2 py-1.5"
              >
                <span className="flex items-center gap-2 text-body-medium text-text-primary">
                  <RiDownloadLine className="size-4 shrink-0" aria-hidden /> Download
                </span>
              </DropdownItem>
              <DropdownItem
                onSelect={choose(() => {
                  void navigator.clipboard?.writeText(`${title} · ${meta}`);
                  setNotice("Link copied");
                })}
                className="px-2 py-1.5"
              >
                <span className="flex items-center gap-2 text-body-medium text-text-primary">
                  <RiShareLine className="size-4 shrink-0" aria-hidden /> Share
                </span>
              </DropdownItem>
              <DropdownItem onSelect={choose(() => setRenaming(true))} className="px-2 py-1.5">
                <span className="flex items-center gap-2 text-body-medium text-text-primary">
                  <RiEditLine className="size-4 shrink-0" aria-hidden /> Rename
                </span>
              </DropdownItem>
              <DropdownItem onSelect={choose(() => setRemoved(true))} className="px-2 py-1.5">
                <span className="flex items-center gap-2 text-body-medium text-text-error-primary">
                  <RiDeleteBinLine className="size-4 shrink-0" aria-hidden /> Delete
                </span>
              </DropdownItem>
            </DropdownGroup>
          </DropdownPopover>
        </Dropdown>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Content card — content preset: meta, title, body, footer.                   */
/* ------------------------------------------------------------------------- */

export function ContentCard({
  meta,
  title,
  body,
  authors,
  footer,
  scene,
  href = "#",
}: {
  meta: ReactNode;
  title: string;
  body: string;
  authors?: string[];
  footer?: string;
  scene?: "desk" | "handbook" | "chart";
  href?: string;
}) {
  return (
    <Card
      title={title}
      href={href}
      meta={meta}
      body={body}
      media={scene ? <SceneMedia scene={scene} /> : undefined}
      footer={
        <>
          <div className="card__avatars">
            {authors?.map((author) => (
              <Avatar key={author} size="sm" initials={author} color="neutral" />
            ))}
          </div>
          {footer ? <p className="card__footer-meta">{footer}</p> : null}
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------------- */
/* Horizontal card — media left, text right, flips at 480px of card width.     */
/* ------------------------------------------------------------------------- */

export function HorizontalCard({
  title,
  body,
  meta,
  src,
  href = "#",
  priority,
}: {
  title: string;
  body: string;
  meta: string;
  src: string;
  href?: string;
  priority?: boolean;
}) {
  return (
    <article className="card card-horizontal" data-interactive="true">
      <div className="card__media-wrap">
        <CardMedia src={src} priority={priority} className="card-horizontal__media" />
      </div>
      <div className="flex min-w-0 flex-col">
        <p className="card__meta !mt-0">{meta}</p>
        <h3 className="card__title card__title--single">
          <a className="card__link" href={href}>
            {title}
          </a>
        </h3>
        <p className="card__body">{body}</p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------------- */
/* Library card — the anatomy demo: all eight zones, named.                    */
/* ------------------------------------------------------------------------- */

export function AnatomyCard({ onAction }: { onAction?: () => void }) {
  return (
    <Card
      title="Design systems that ship"
      href="#"
      meta="Product design · 12 lessons"
      body="Tokens, states and handoff for real products."
      status={
        <Chip color="yellow" variant="caption">
          Bestseller
        </Chip>
      }
      value="$49"
      valueUnit="one-time"
      media={<SceneMedia scene="handbook" />}
      actions={
        <Button variant="primary" size="medium" className="w-full" onClick={onAction}>
          Start course
        </Button>
      }
      footer={
        <div className="flex items-center gap-2">
          <Avatar size="sm" initials="RK" color="neutral" />
          <div className="min-w-0">
            <p className="text-body-2-medium text-text-primary">R. Kamushken</p>
            <p className="card__footer-meta">Updated Nov 2026</p>
          </div>
        </div>
      }
    />
  );
}

/* ------------------------------------------------------------------------- */
/* Pricing-adjacent feature card — spans two columns above 584px of container. */
/* ------------------------------------------------------------------------- */

export function FeatureCard() {
  return (
    <Card
      title="Design systems that ship"
      href="#"
      size="feature"
      meta="Featured course"
      body="Eight zones, grid math and states with working CSS. The same rules this lab was built from."
      media={<SceneMedia scene="chart" />}
      value="$49"
      valueUnit="one-time"
      actions={
        /* One CTA. A second visible button would make three tab stops on a card
           that already has a title link, and the article caps a card at two. */
        <Button variant="primary" size="medium">
          Start course
        </Button>
      }
    />
  );
}

/* ------------------------------------------------------------------------- */
/* Table and list views of the same data — the GitHub Projects lesson.        */
/* ------------------------------------------------------------------------- */

export type WorkItem = {
  id: string;
  title: string;
  status: string;
  statusColor: "blue" | "purple" | "lime" | "orange";
  owner: string;
  iteration: string;
  scene: "desk" | "handbook" | "chart" | "chair-violet";
};

export function WorkTable({ items }: { items: WorkItem[] }) {
  return (
    <table className="lab-table">
      <caption className="sr-only">The same work items as the card grid, in a table</caption>
      <thead>
        <tr>
          <th scope="col">ID</th>
          <th scope="col">Title</th>
          <th scope="col">Status</th>
          <th scope="col">Owner</th>
          <th scope="col">Iteration</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td className="font-mono text-caption-1-medium text-text-tertiary">{item.id}</td>
            <td className="text-body-2-medium text-text-primary">{item.title}</td>
            <td>
              <Chip color={item.statusColor} variant="caption">
                {item.status}
              </Chip>
            </td>
            <td className="text-text-secondary">{item.owner}</td>
            <td className="text-text-tertiary">{item.iteration}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function WorkList({ items }: { items: WorkItem[] }) {
  return (
    <ul className="m-0 flex list-none flex-col p-0">
      {items.map((item) => (
        <li key={item.id} className="lab-list-row">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background-secondary-default text-caption-1-semibold text-text-tertiary">
            {item.id.split("-")[1]}
          </span>
          <div className="min-w-0 flex-1">
            <p className="m-0 truncate text-body-2-medium text-text-primary">{item.title}</p>
            <p className="m-0 text-caption-1-regular text-text-tertiary">
              {item.owner} · {item.iteration}
            </p>
          </div>
          <Chip color={item.statusColor} variant="caption" className={cx("shrink-0")}>
            {item.status}
          </Chip>
        </li>
      ))}
    </ul>
  );
}
