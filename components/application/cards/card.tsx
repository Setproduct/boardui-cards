"use client";

import type { ReactNode, Ref } from "react";
import { cx } from "@/utils/cx";
import { Img } from "@/components/foundations/image/img";

/**
 * Card primitive for the lab.
 *
 * Eight zones from the article map one-to-one onto the slots below, and only
 * `title` plus one action is required. The interesting parts are not the zones
 * but the mechanics: the stretched link, the focus ring that moves to the card,
 * and the state attribute that every visual variation reads.
 *
 *   <Card title="Atlas redesign" href="/projects/atlas" media={<img … />}
 *         meta="Product design · 12 lessons" status={<Chip …/>}
 *         value="$49" actions={<Button …/>} footer={<Footer … />} />
 *
 * A grid of cards is a `<ul className="card-grid">` with one `<li>` per card:
 * screen readers then announce "list, 12 items", and Safari keeps the semantics
 * only because the role is explicit.
 */

/** The eight zones, plus the surface and state switches. */
export type CardState =
  | "default"
  | "hover"
  | "focus"
  | "selected"
  | "dragging"
  | "loading"
  | "error"
  | "disabled";

export type CardSurface = "flat" | "glass" | "neumorphic" | "clay";

export type CardSize = "compact" | "standard" | "feature";

export interface CardProps {
  /** Zone ❸ — the only required text. Rendered as the card's single heading. */
  title: ReactNode;
  /** Turns the title into a real link and stretches its hit area over the card. */
  href?: string;
  /** Heading level that fits the page outline. Defaults to h3. */
  headingLevel?: 2 | 3 | 4;
  /** Zone ❶ — media, usually an <img> or an SVG block. */
  media?: ReactNode;
  /** Zone ❷ — category, date, author, chips. */
  meta?: ReactNode;
  /** Zone ❹ — one or two lines of description. */
  body?: ReactNode;
  /** Zone ❺ — status chip, priority, availability. */
  status?: ReactNode;
  /** Zone ❻ — the number that leads, e.g. "$48.2k". */
  value?: ReactNode;
  /** Small qualifier next to the value, e.g. "this month". */
  valueUnit?: ReactNode;
  /** Zone ❼ — one primary, up to two secondary. The rest belongs in a menu. */
  actions?: ReactNode;
  /** Zone ❽ — pinned to the bottom edge, so rows stay aligned. */
  footer?: ReactNode;
  /** A control sitting on top of the media (heart, compare). Above the link. */
  mediaOverlay?: ReactNode;
  /** Extra content between body and actions, e.g. a rating row. */
  children?: ReactNode;
  /** `compact | standard | feature`. The feature card spans two columns. */
  size?: CardSize;
  surface?: CardSurface;
  state?: CardState;
  /** Lifts on hover. Only meaningful when the card leads somewhere. */
  interactive?: boolean;
  /** Error message under the content; required by the article's error state. */
  errorText?: string;
  className?: string;
  mediaClassName?: string;
  /** Screen-reader text for a card whose body is hidden when disabled. */
  reason?: string;
  ref?: Ref<HTMLElement>;
}

const HEADINGS = { 2: "h2", 3: "h3", 4: "h4" } as const;

export function Card({
  title,
  href,
  headingLevel = 3,
  media,
  meta,
  body,
  status,
  value,
  valueUnit,
  actions,
  footer,
  mediaOverlay,
  children,
  size = "standard",
  surface = "flat",
  state = "default",
  interactive,
  errorText,
  className,
  mediaClassName,
  reason,
  ref,
}: CardProps) {
  const Heading = HEADINGS[headingLevel];
  const isInteractive = interactive ?? Boolean(href);
  const isDisabled = state === "disabled";

  return (
    <article
      ref={ref}
      data-state={state}
      data-surface={surface}
      data-size={size}
      data-interactive={isInteractive && !isDisabled ? "true" : undefined}
      aria-busy={state === "loading" ? true : undefined}
      className={cx(
        "card",
        size === "compact" && "card--compact",
        size === "feature" && "card--feature",
        surface !== "flat" && "card--surface",
        className,
      )}
    >
      {media ? (
        <div className={cx("card__media-wrap", mediaClassName)}>{media}</div>
      ) : null}

      {mediaOverlay ? <div className="card__overlay-control">{mediaOverlay}</div> : null}

      <div className="card__body-stack flex flex-col flex-1">
        {meta ? <p className="card__meta">{meta}</p> : null}

        <Heading className={cx("card__title", !body && !children && "card__title--single")}>
          {href && !isDisabled ? (
            <a className="card__link" href={href}>
              {title}
            </a>
          ) : (
            /* No `role="link"` here. A disabled card is not a link, and telling
               a screen reader it is puts a promise in the tab order that the
               element cannot keep. The reason line is the affordance instead. */
            <span className={cx("card__link", isDisabled && "pointer-events-none")} aria-disabled={isDisabled || undefined}>
              {title}
            </span>
          )}
        </Heading>

        {status ? <div className="card__status">{status}</div> : null}

        {value !== undefined ? (
          <p className="card__value">
            {value}
            {valueUnit ? <span className="card__value-unit">{valueUnit}</span> : null}
          </p>
        ) : null}

        {body ? <p className="card__body">{body}</p> : null}

        {children}

        {errorText ? <p className="card__error-text">{errorText}</p> : null}

        {isDisabled && reason ? (
          <p className="card__footer-meta mt-2">{reason}</p>
        ) : null}

        {actions ? <div className="card__actions card__above">{actions}</div> : null}
      </div>

      {footer ? <div className="card__footer card__above">{footer}</div> : null}
    </article>
  );
}

/** Media element that keeps the card's aspect ratio and never shifts layout. */
export function CardMedia({
  src,
  alt = "",
  variant = "cover",
  flush,
  priority,
  className,
}: {
  src: string;
  /** Empty by default: the title already names the card, a second description is read twice. */
  alt?: string;
  variant?: "cover" | "product";
  flush?: boolean;
  /** Above-the-fold media: skip lazy loading and fetch at high priority. */
  priority?: boolean;
  className?: string;
}) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <Img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cx(
        "card__media",
        variant === "product" && "card__media--product",
        flush && "card__media--flush",
        className,
      )}
    />
  );
}

/**
 * Skeleton in the card's own shape, zone for zone. `aria-hidden` keeps it out of
 * the accessibility tree; put `aria-busy` on the list instead.
 */
export function CardSkeleton({
  withMedia = true,
  withButton = true,
  className,
}: {
  withMedia?: boolean;
  withButton?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("card", className)} aria-hidden="true">
      <div className="card-skeleton">
        {withMedia ? <div className="card-skeleton__block card-skeleton__block--media" /> : null}
        <div className="card-skeleton__block card-skeleton__block--line-short" />
        <div className="card-skeleton__block card-skeleton__block--title" />
        <div className="card-skeleton__block card-skeleton__block--line" />
        <div className="card-skeleton__block card-skeleton__block--line-short" />
        {withButton ? <div className="card-skeleton__block card-skeleton__block--button" /> : null}
      </div>
    </div>
  );
}

/**
 * Empty card. One icon, one sentence of at most 60 characters, one button —
 * the article's budget inside a card, which is smaller than a whole empty screen.
 */
export function CardEmpty({
  icon,
  title,
  text,
  action,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="card">
      <div className="card-empty">
        <span aria-hidden="true">{icon}</span>
        <p className="card-empty__title">{title}</p>
        <p className="card-empty__text">{text}</p>
        {action ? <div className="card-empty__action card__above">{action}</div> : null}
      </div>
    </div>
  );
}
