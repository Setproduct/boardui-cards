"use client";

import { useState, type ReactNode } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiHeartFill } from "@/components/foundations/icons/remix/RiHeartFill";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiScalesLine } from "@/components/foundations/icons/remix/RiScalesLine";
import { RiShieldCheckLine } from "@/components/foundations/icons/remix/RiShieldCheckLine";
import { RiShoppingBagLine } from "@/components/foundations/icons/remix/RiShoppingBagLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiSubtractLine } from "@/components/foundations/icons/remix/RiSubtractLine";
import { RiTimerLine } from "@/components/foundations/icons/remix/RiTimerLine";
import { RiTruckLine } from "@/components/foundations/icons/remix/RiTruckLine";
import { RiVerifiedBadgeFill } from "@/components/foundations/icons/remix/RiVerifiedBadgeFill";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Input } from "@/components/base/input/input";
import { discount, money, type ShopProduct } from "@/components/application/shop/shop-data";
import { cx } from "@/utils/cx";
import { Img } from "@/components/foundations/image/img";

/* ---------------------------------------------------------------------------
 * Shared pieces
 *
 * One rule runs through all ten formats: the title carries the link, a stretched
 * pseudo-element makes the whole tile clickable, and every real control sits in
 * a layer above it. That gives the card exactly two tab stops — the card, and
 * one action — which is what keeps a 24-tile grid crossable by keyboard.
 * ------------------------------------------------------------------------- */

type AddHandler = (product: ShopProduct) => void;

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-0.5", className)} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <RiStarFill
          key={index}
          className={cx(
            "size-3",
            value >= index + 0.75
              ? "text-status-yellow-text"
              : value >= index + 0.25
                ? "text-status-yellow-text opacity-50"
                : "text-text-disabled",
          )}
        />
      ))}
    </span>
  );
}

function Rating({
  product,
  label = true,
}: {
  product: ShopProduct;
  label?: boolean;
}) {
  return (
    <span className="shop-rating">
      <Stars value={product.rating} />
      <b>{product.rating.toFixed(1)}</b>
      {label ? (
        <span>
          ({product.reviews.toLocaleString("en-US")})
        </span>
      ) : null}
    </span>
  );
}

function Price({
  product,
  size = "md",
}: {
  product: ShopProduct;
  size?: "md" | "lg";
}) {
  return (
    <span className="shop-price-row">
      <span className={cx("shop-price", size === "lg" && "shop-price--lg")}>
        {money(product.price)}
      </span>
      {product.compareAt && product.compareAt > product.price ? (
        <span className="shop-price--strike">{money(product.compareAt)}</span>
      ) : null}
    </span>
  );
}

function WishlistButton({ name, size = "md" }: { name: string; size?: "md" | "sm" }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      /* The card's stretched title link covers the whole surface at z-index 5.
         A control without its own stacking needs `shop-above`, or the press
         goes to the link and the heart never fills. */
      className="shop-icon-btn shop-above"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={() => setSaved((value) => !value)}
      style={size === "sm" ? { width: "2rem", height: "2rem" } : undefined}
    >
      {saved ? (
        <RiHeartFill className="size-4" aria-hidden="true" />
      ) : (
        <RiHeartLine className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}

function StockLine({ product }: { product: ShopProduct }) {
  const low = product.stock <= 10;
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 text-caption-2-medium",
        low ? "text-status-orange-text" : "text-text-tertiary",
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "size-1.5 rounded-full",
          low ? "bg-status-orange-text" : "bg-status-lime-text",
        )}
      />
      {low ? `Only ${product.stock} left` : "In stock"}
    </span>
  );
}

/* ---------------------------------------------------------------------------
 * 1 — Gallery tile
 *
 * The default shop grid: square cut-out, name, rating, price, one add button.
 * ------------------------------------------------------------------------- */

export function GalleryTile({
  product,
  tone,
  onAdd,
}: {
  product: ShopProduct;
  tone?: "warm" | "cool" | "sage";
  onAdd: AddHandler;
}) {
  const off = discount(product);

  return (
    <article className="shop-card" data-interactive="true">
      <div className="shop-media" data-tone={tone}>
        <Img src={product.images[0]} alt="" loading="lazy" decoding="async" />
        <div className="shop-media__top">
          <span className="flex flex-wrap gap-1.5">
            {off > 0 ? <span className="shop-pill shop-pill--sale">−{off}%</span> : null}
            {product.badge ? <span className="shop-pill">{product.badge}</span> : null}
          </span>
          <WishlistButton name={product.name} />
        </div>
        <button
          type="button"
          className="shop-media__quick shop-icon-btn"
          aria-label={`Add ${product.name} to cart`}
          onClick={() => onAdd(product)}
        >
          <RiShoppingBagLine className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="shop-tile__body">
        <p className="shop-eyebrow">
          {product.brand} · {product.category}
        </p>
        <h3 className="shop-name">
          <a className="shop-link" href="#detail">
            {product.name}
          </a>
        </h3>
        <Rating product={product} />
        <Price product={product} />
        <Button
          variant="secondary"
          size="small"
          className="shop-above mt-1 w-full"
          onClick={() => onAdd(product)}
        >
          Add to cart
        </Button>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * 2 — Shelf tile
 *
 * A rail tile: no body copy, name clamped to one line, price inline. Built for
 * "people also viewed", where 12 tiles scroll past rather than stack.
 * ------------------------------------------------------------------------- */

export function ShelfTile({
  product,
  onAdd,
}: {
  product: ShopProduct;
  onAdd: AddHandler;
}) {
  return (
    <article className="shop-card shop-card--shelf" data-interactive="true">
      <div className="shop-media">
        <Img src={product.images[0]} alt="" loading="lazy" decoding="async" />
        {discount(product) > 0 ? (
          <span className="shop-pill shop-pill--sale absolute start-1.5 top-1.5 z-10">
            −{discount(product)}%
          </span>
        ) : null}
      </div>
      <div className="shop-stack !gap-1 !pt-2.5">
        <h3 className="shop-name shop-name--single">
          <a className="shop-link" href="#detail">
            {product.name}
          </a>
        </h3>
        <span className="shop-price-row !mt-0 !pt-0">
          <span className="shop-price">{money(product.price)}</span>
        </span>
      </div>
      {/* Concentric with the card corner: R = card radius − (padding + 1px border). */}
      <Button
        variant="ghost"
        size="xs"
        className="shop-above mt-1.5 w-full justify-between rounded-[calc(var(--shop-radius)-var(--shop-pad)-1px)]"
        trailingIcon={RiArrowRightLine}
        onClick={() => onAdd(product)}
      >
        Add
      </Button>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * 3 — Row card
 *
 * One item in 112px instead of 360px: search results, cart lines, order history.
 * Full-bleed and dividerless inside a list, carded when it stands alone.
 * ------------------------------------------------------------------------- */

export function RowCard({
  product,
  onAdd,
  carded = true,
}: {
  product: ShopProduct;
  onAdd: AddHandler;
  carded?: boolean;
}) {
  return (
    <article
      className={cx("shop-card shop-row", !carded && "!border-0 !bg-transparent !p-0 !shadow-none")}
      data-interactive="true"
    >
      <div className="shop-row__media">
        <Img src={product.images[0]} alt="" loading="lazy" decoding="async" />
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        {/* Two lines, not one: a row is wide enough for the real name, and
            truncating at 20 characters hides the only part that identifies it. */}
        <h3 className="shop-name !min-h-0">
          <a className="shop-link" href="#detail">
            {product.name}
          </a>
        </h3>
        <p className="shop-note !line-clamp-1">
          {product.brand} · {product.sku}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Rating product={product} label={false} />
          <StockLine product={product} />
        </div>
      </div>

      <div className="shop-above flex items-center justify-between gap-3 sm:flex-col sm:items-end">
        <span className="shop-price">{money(product.price)}</span>
        <Button variant="secondary" size="small" onClick={() => onAdd(product)}>
          Add
        </Button>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * 4 — Feature card
 *
 * Two tracks above 640px of container: vertical media, headline at title-2,
 * a spec list in the copy column. For the one hero product a grid of tiles
 * would flatten.
 * ------------------------------------------------------------------------- */

export function FeatureCard({
  product,
  onAdd,
}: {
  product: ShopProduct;
  onAdd: AddHandler;
}) {
  return (
    <article className="shop-card shop-feature" data-interactive="true">
      <div className="shop-feature__media">
        <Img src={product.images[0]} alt="" loading="lazy" decoding="async" />
        {product.badge ? (
          <span className="shop-pill absolute start-2 top-2 z-10">{product.badge}</span>
        ) : null}
      </div>

      <div className="shop-feature__copy">
        <p className="shop-eyebrow">
          {product.brand} · {product.category}
        </p>
        <h3 className="shop-feature__title">
          <a className="shop-link" href="#detail">
            {product.name}
          </a>
        </h3>
        {product.blurb ? (
          <p className="shop-note !line-clamp-3 !text-body-2-regular">{product.blurb}</p>
        ) : null}

        {product.specs ? (
          <ul className="shop-spec-list">
            {product.specs.map(([key, value]) => (
              <li key={key}>
                <span className="shop-spec-key">{key}</span>
                <span className="shop-spec-value">{value}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <Price product={product} size="lg" />

        <div className="flex items-center gap-2 pt-1">
          <Button
            variant="primary"
            size="medium"
            className="shop-above"
            onClick={() => onAdd(product)}
          >
            Add to cart
          </Button>
          <WishlistButton name={product.name} />
        </div>

        <p className="shop-footer !mt-3 !border-0 !pt-0">
          <span className="inline-flex items-center gap-1.5">
            <RiTruckLine className="size-3.5" aria-hidden="true" />
            {product.ships}
          </span>
          {product.warranty ? (
            <span className="inline-flex items-center gap-1.5">
              <RiShieldCheckLine className="size-3.5" aria-hidden="true" />
              {product.warranty}
            </span>
          ) : null}
        </p>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * 5 — Bundle card
 *
 * Three stepped cut-outs, a parts list, one price for the set. The stack fans
 * on hover, which is the only motion in the layer that is purely decorative.
 * ------------------------------------------------------------------------- */

export function BundleCard({
  items,
  title,
  price,
  compareAt,
  onAdd,
}: {
  items: ShopProduct[];
  title: string;
  price: number;
  compareAt: number;
  onAdd: () => void;
}) {
  return (
    <article className="shop-card" data-interactive="true">
      <div className="shop-bundle__stack">
        {items.slice(0, 3).map((item) => (
          <div key={item.id} className="shop-bundle__item">
            <Img src={item.images[0]} alt="" loading="lazy" decoding="async" />
          </div>
        ))}
        <span className="shop-pill shop-pill--new absolute end-2 top-2 z-10">Save 18%</span>
      </div>

      <div className="shop-stack">
        <p className="shop-eyebrow">Set of {items.length}</p>
        <h3 className="shop-name">
          <a className="shop-link" href="#detail">
            {title}
          </a>
        </h3>
        <ul className="shop-bundle__parts">
          {items.slice(0, 3).map((item) => (
            <li key={item.id}>
              <RiCheckLine className="size-3.5 shrink-0 text-status-lime-text" aria-hidden="true" />
              <span className="truncate">{item.name}</span>
            </li>
          ))}
        </ul>
        <span className="shop-price-row">
          <span className="shop-price">{money(price)}</span>
          <span className="shop-price--strike">{money(compareAt)}</span>
          <Chip color="lime" variant="caption">
            Bundle
          </Chip>
        </span>
      </div>

      <Button
        variant="primary"
        size="small"
        className="shop-above mt-3 w-full"
        onClick={onAdd}
      >
        Add the set
      </Button>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * 6 — Variant + quick buy
 *
 * Colour swatches and a stepper inside the card, so the decision never requires
 * opening the product. Swatches are pressed-state buttons, not a fake radio
 * group: the card already owns one link, and a nested group would add tab stops.
 * ------------------------------------------------------------------------- */

export function QuickBuyCard({
  product,
  onAdd,
}: {
  product: ShopProduct;
  onAdd: (product: ShopProduct, quantity: number) => void;
}) {
  const [color, setColor] = useState(product.colors?.[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);

  return (
    <article className="shop-card" data-interactive="true">
      <div className="shop-media">
        <Img src={product.images[0]} alt="" loading="lazy" decoding="async" />
        {discount(product) > 0 ? (
          <span className="shop-pill shop-pill--sale absolute start-2 top-2 z-10">
            −{discount(product)}%
          </span>
        ) : null}
      </div>

      <div className="shop-stack">
        <h3 className="shop-name shop-name--single">
          <a className="shop-link" href="#detail">
            {product.name}
          </a>
        </h3>
        <Rating product={product} />
        <Price product={product} />

        {product.colors ? (
          <div className="shop-above mt-1 flex flex-col gap-2">
            <div className="shop-variants__row">
              <span className="text-caption-2-medium text-text-tertiary">
                {product.colors.find((item) => item.id === color)?.label ?? "Colour"}
              </span>
              <span className="text-caption-2-medium text-text-tertiary">
                {product.colors.length} colours
              </span>
            </div>
            <div className="shop-swatches" role="group" aria-label={`${product.name} colour`}>
              {product.colors.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="shop-swatch"
                  style={{ ["--swatch" as string]: item.swatch }}
                  aria-label={item.label}
                  aria-pressed={color === item.id}
                  onClick={() => setColor(item.id)}
                />
              ))}
            </div>
          </div>
        ) : null}

        <div className="shop-above mt-2 flex items-center gap-2">
          <div className="shop-qty" role="group" aria-label={`Quantity for ${product.name}`}>
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            >
              <RiSubtractLine className="size-3.5" aria-hidden="true" />
            </button>
            <output aria-live="polite">{quantity}</output>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={quantity >= 10}
              onClick={() => setQuantity((value) => Math.min(10, value + 1))}
            >
              <RiAddLine className="size-3.5" aria-hidden="true" />
            </button>
          </div>
          <Button
            variant="primary"
            size="small"
            className="flex-1"
            onClick={() => onAdd(product, quantity)}
          >
            Add · {money(product.price * quantity)}
          </Button>
        </div>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * 7 — Deal card
 *
 * The discount is the headline, not a corner pill: struck price above, deal
 * price at display size, a stock meter, and a countdown that ticks.
 * ------------------------------------------------------------------------- */

export function DealCard({
  product,
  endsInHours,
  claimed,
  total,
  onAdd,
}: {
  product: ShopProduct;
  endsInHours: number;
  claimed: number;
  total: number;
  onAdd: AddHandler;
}) {
  const [hours] = useState(endsInHours);
  const percent = Math.min(100, Math.round((claimed / total) * 100));
  const off = discount(product);
  const days = Math.floor(hours / 24);
  const rest = hours % 24;

  return (
    <article className="shop-card shop-card--deal" data-interactive="true">
      <div className="shop-media shop-media--wide">
        <Img src={product.images[0]} alt="" loading="lazy" decoding="async" />
        <div className="shop-media__top">
          <span className="shop-pill shop-pill--sale">Flash deal</span>
          <span className="shop-pill">−{off}%</span>
        </div>
      </div>

      <div className="shop-stack">
        <h3 className="shop-name">
          <a className="shop-link" href="#detail">
            {product.name}
          </a>
        </h3>

        <span className="shop-countdown mt-0.5">
          <RiTimerLine className="size-3.5" aria-hidden="true" />
          Ends in
          <span className="shop-countdown__digits">
            {days > 0 ? (
              <span className="shop-countdown__unit">
                {days}
                <small>d</small>
              </span>
            ) : null}
            <span className="shop-countdown__unit">
              {String(rest).padStart(2, "0")}
              <small>h</small>
            </span>
          </span>
        </span>

        <span className="shop-price-row">
          {product.compareAt ? (
            <span className="shop-price--strike">{money(product.compareAt)}</span>
          ) : null}
          <span className="shop-price shop-price--lg">{money(product.price)}</span>
        </span>

        <div className="mt-1 flex flex-col gap-1.5">
          <div className="shop-meter">
            <div className="shop-meter__fill" style={{ width: `${percent}%` }} />
          </div>
          <p className="shop-meter-caption">
            <span>{claimed} claimed</span>
            <span>{total - claimed} left</span>
          </p>
        </div>
      </div>

      <Button
        variant="primary"
        size="small"
        className="shop-above mt-3 w-full"
        onClick={() => onAdd(product)}
      >
        Claim deal
      </Button>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * 8 — Drop / pre-order
 *
 * One dark card per page, by design: it is the only inverted surface here, and
 * inverting forty of them would turn the palette into noise. Email capture,
 * a countdown, and the drop date. The input keeps its own label in the
 * screen-reader layer.
 * ------------------------------------------------------------------------- */

export function DropCard({
  product,
  dropDate,
  remaining,
}: {
  product: ShopProduct;
  dropDate: string;
  remaining: { days: number; hours: number; minutes: number };
}) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <article className="shop-drop">
      <div className="shop-drop__art">
        <Img src={product.images[0]} alt="" loading="lazy" decoding="async" />
      </div>

      <div className="shop-drop__body">
        <p className="shop-eyebrow !text-text-white/60">Pre-order · {dropDate}</p>
        <h3 className="shop-drop__title">{product.name}</h3>
        <p className="shop-drop__caption">
          {product.blurb ?? "Made in one run, shipped in the order it was claimed."}
        </p>

        <div className="shop-drop__count mt-1" aria-hidden="true">
          <span>
            {String(remaining.days).padStart(2, "0")}
            <small>days</small>
          </span>
          <span>
            {String(remaining.hours).padStart(2, "0")}
            <small>hrs</small>
          </span>
          <span>
            {String(remaining.minutes).padStart(2, "0")}
            <small>min</small>
          </span>
        </div>
        <p className="sr-only">
          {remaining.days} days, {remaining.hours} hours and {remaining.minutes} minutes until the
          drop.
        </p>

        <form
          className="shop-drop__form"
          onSubmit={(event) => {
            event.preventDefault();
            setJoined(true);
          }}
        >
          <label htmlFor={`drop-${product.id}`} className="sr-only">
            Email for the {product.name} drop
          </label>
          <input
            id={`drop-${product.id}`}
            type="email"
            required
            placeholder="you@studio.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
          <Button type="submit" variant="secondary" size="small" className="shrink-0">
            {joined ? "On the list" : "Notify me"}
          </Button>
        </form>
        <p className="shop-drop__caption !mt-0">
          {joined ? "You're in. We email once, on the day." : `${remaining.days * 24 + remaining.hours}h left`}
        </p>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * 9 — Compare / spec picker
 *
 * The card is a comparison row, not a tile: thumbnail plus the three values
 * people actually compare. The flag marks which one wins, so the sentence
 * survives without colour.
 * ------------------------------------------------------------------------- */

export function CompareCard({
  product,
  cells,
  flag,
  onAdd,
}: {
  product: ShopProduct;
  cells: ReadonlyArray<readonly [string, string]>;
  flag?: string;
  onAdd: AddHandler;
}) {
  return (
    <article className="shop-card shop-card--compare" data-interactive="true">
      <div className="shop-compare__head">
        <span className="shop-compare__thumb">
          <Img src={product.images[0]} alt="" loading="lazy" decoding="async" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="shop-eyebrow">{product.brand}</p>
          <h3 className="shop-name !min-h-0 !line-clamp-1">
            <a className="shop-link" href="#detail">
              {product.name}
            </a>
          </h3>
        </div>
        <span className="shop-price shrink-0">{money(product.price)}</span>
      </div>

      <dl className="shop-compare__grid">
        {cells.map(([key, value]) => (
          <div key={key} className="shop-compare__cell">
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="shop-footer">
        {flag ? (
          <span className="shop-compare__flag">
            <RiVerifiedBadgeFill className="size-3.5" aria-hidden="true" />
            {flag}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5">
            <RiScalesLine className="size-3.5" aria-hidden="true" />
            Same spec sheet
          </span>
        )}
        <Button variant="ghost" size="xs" className="shop-above rounded-[calc(var(--shop-radius)-var(--shop-pad)-1px)]" onClick={() => onAdd(product)}>
          Choose
        </Button>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * 10 — Review / social proof
 *
 * Stars, the quote, who said it, and the product it is about. The product line
 * is a second link target inside a card that also links to the review, so it
 * lives above the stretched layer and carries its own icon-only affordance.
 * ------------------------------------------------------------------------- */

export function ReviewCard({
  quote,
  author,
  initials,
  product,
  rating = 5,
  verified = true,
  onAdd,
}: {
  quote: string;
  author: string;
  initials: string;
  product: ShopProduct;
  rating?: number;
  verified?: boolean;
  onAdd: AddHandler;
}) {
  return (
    <article className="shop-card" data-interactive="true">
      <div className="shop-quote">
        <div className="flex items-center justify-between gap-2">
          <span className="shop-quote__stars">
            <Stars value={rating} className="!gap-0" />
            <span className="ms-1 text-caption-2-medium text-text-tertiary">{rating}.0</span>
          </span>
          {verified ? (
            <span className="inline-flex items-center gap-1 text-caption-2-medium text-text-tertiary">
              <RiVerifiedBadgeFill className="size-3.5 text-status-lime-text" aria-hidden="true" />
              Verified
            </span>
          ) : null}
        </div>

        <p className="shop-quote__text">{quote}</p>

        <div className="shop-quote__who">
          <span className="shop-quote__avatar" aria-hidden="true">
            {initials}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-body-2-medium text-text-primary">{author}</span>
            <span className="block text-caption-2-regular text-text-tertiary">
              Bought in the last month
            </span>
          </span>
        </div>
      </div>

      <div className="shop-quote__product shop-above">
        <Img src={product.images[0]} alt="" loading="lazy" decoding="async" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-caption-1-medium text-text-primary">
            {product.name}
          </span>
          <span className="block text-caption-2-regular text-text-tertiary">
            {money(product.price)}
          </span>
        </span>
        <Button
          variant="ghost"
          size="xs"
          aria-label={`Add ${product.name} to cart`}
          onClick={() => onAdd(product)}
        >
          Add
        </Button>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * Loading + empty, in the same shapes
 * ------------------------------------------------------------------------- */

export function TileSkeleton() {
  const bar = "rounded-md bg-text-primary/8";
  return (
    <div className="shop-card" aria-hidden="true">
      <div className="shop-media" />
      <div className="flex flex-col gap-2 pt-3">
        <span className={cx(bar, "h-3 w-24")} />
        <span className={cx(bar, "h-4 w-40")} />
        <span className={cx(bar, "h-3 w-20")} />
        <span className={cx(bar, "mt-2 h-8 w-full")} />
      </div>
    </div>
  );
}

export function EmptyTile({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="shop-card">
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 py-10 text-center">
        <span className="flex size-11 items-center justify-center rounded-full bg-background-secondary-default text-foreground-icon-tertiary">
          <RiShoppingBagLine className="size-5" aria-hidden="true" />
        </span>
        <p className="m-0 text-body-2-semibold text-text-primary">{title}</p>
        <p className="m-0 max-w-[26ch] text-caption-1-regular text-text-tertiary">{text}</p>
        {action ? <div className="mt-1.5">{action}</div> : null}
      </div>
    </div>
  );
}
