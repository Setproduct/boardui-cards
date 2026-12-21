"use client";

/**
 * Thirty-two shopping cards, eight families of four.
 *
 * The eleven formats in `shop-cards.tsx` answer "what shape is this card for";
 * these answer "what carries the decision inside it". In Poster the photo
 * carries it, in Spec the numbers do, in Editorial the sentence does, in Price
 * the figure does, in Shelf the density does, in Proof other people do, in
 * Action the control does, and in Edge the absence does. Keeping that as the
 * organising idea is what stops a gallery of thirty-two from collapsing into
 * thirty-two variations of the same tile.
 *
 * Shared mechanics, same as the storefront: the title carries the link, a
 * stretched pseudo-element makes the card clickable, and real controls sit in a
 * layer above it. Two tab stops per card, which is what keeps a page this long
 * navigable.
 */

import { useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBookmarkLine } from "@/components/foundations/icons/remix/RiBookmarkLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiErrorWarningLine } from "@/components/foundations/icons/remix/RiErrorWarningLine";
import { RiHeartFill } from "@/components/foundations/icons/remix/RiHeartFill";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiInboxLine } from "@/components/foundations/icons/remix/RiInboxLine";
import { RiShoppingBagLine } from "@/components/foundations/icons/remix/RiShoppingBagLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiSubtractLine } from "@/components/foundations/icons/remix/RiSubtractLine";
import { RiTimeLine } from "@/components/foundations/icons/remix/RiTimeLine";

import { Avatar } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Skeleton } from "@/components/base/skeleton/skeleton";
import {
  shoppingDiscount,
  shoppingMoney,
  type ShoppingProduct,
} from "@/components/application/shopping/shopping-catalog";
import { cx } from "@/utils/cx";
import { Img } from "@/components/foundations/image/img";

/** Quantity is optional: only the stepper format commits more than one. */
type AddHandler = (product: ShoppingProduct, quantity?: number) => void;

/* ---------------------------------------------------------------------------
 * Shared furniture
 * ------------------------------------------------------------------------- */

/**
 * Every product photo is an alpha cut-out trimmed to the object, so the well is
 * the only background: it rides `--color-background-secondary-default` and goes
 * dark with the theme. Nothing opaque sits in front of the token.
 */
function Art({
  product,
  className,
  ratio = "square",
}: {
  product: ShoppingProduct;
  className?: string;
  ratio?: "square" | "wide" | "tall";
}) {
  return (
    <div className={cx("shopx-art", `shopx-art--${ratio}`, className)}>
      <Img src={product.image} alt="" loading="lazy" decoding="async" />
    </div>
  );
}

/**
 * The same cut-out in a 40–56px well. The percentage padding that gives a
 * full-size tile its air eats most of a thumbnail, and the trim on the alpha
 * bounding box already leaves 2.3% margin inside the file, so a small well can
 * go to zero and still look framed.
 */
function Thumb({
  product,
  className,
}: {
  product: ShoppingProduct;
  className?: string;
}) {
  return (
    <div className={cx("shopx-art shopx-art--square shopx-art--thumb", className)}>
      <Img src={product.image} alt="" loading="lazy" decoding="async" />
    </div>
  );
}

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

function PriceLine({
  product,
  size = "md",
}: {
  product: ShoppingProduct;
  size?: "sm" | "md" | "lg";
}) {
  const off = shoppingDiscount(product);
  return (
    <span className="shopx-price-row">
      <span className={cx("shopx-price", `shopx-price--${size}`)}>
        {shoppingMoney(product.price)}
      </span>
      {off > 0 ? <s className="shopx-price--was">{shoppingMoney(product.compareAt!)}</s> : null}
    </span>
  );
}

function RatingLine({ product }: { product: ShoppingProduct }) {
  return (
    <span className="shopx-rating">
      <Stars value={product.rating} />
      <b>{product.rating.toFixed(1)}</b>
      <span>({product.reviews.toLocaleString("en-US")})</span>
    </span>
  );
}

function Save({ name, className }: { name: string; className?: string }) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      /* Always above the card's stretched title link. The rule lives here, not
         at the call sites, because three of the four forgot it and a heart that
         silently navigates instead of filling is worse than no heart. */
      className={cx("shopx-icon-btn shopx-above", className)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={() => setSaved((value) => !value)}
    >
      {saved ? (
        <RiHeartFill className="size-4" aria-hidden="true" />
      ) : (
        <RiHeartLine className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}

function Title({ product, className }: { product: ShoppingProduct; className?: string }) {
  return (
    <h3 className={cx("shopx-name", className)}>
      <a className="shopx-link" href="#detail">
        {product.name}
      </a>
    </h3>
  );
}

function Add({ product, onAdd, label = "Add" }: { product: ShoppingProduct; onAdd: AddHandler; label?: string }) {
  return (
    <Button
      size="small"
      variant="secondary"
      className="shopx-above"
      onClick={() => onAdd(product)}
      aria-label={`Add ${product.name} to cart`}
    >
      {label}
    </Button>
  );
}

/* ===========================================================================
 * 01 — Poster
 *
 * The photograph is the card. Everything else is a caption set in the margin.
 * ========================================================================= */

export function PosterStudio({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-post" data-interactive="true">
      <div className="shopx-post__well">
        <Art product={product} />
        <Save name={product.name} className="shopx-post__save" />
      </div>
      <div className="shopx-post__caption">
        <p className="shopx-overline">
          {product.brand} · {product.category}
        </p>
        <Title product={product} />
        <PriceLine product={product} />
        <Add product={product} onAdd={onAdd} label="Add to bag" />
      </div>
    </article>
  );
}

/**
 * The tint lives in the caption band, not behind the photo. A tinted well would
 * frame the same cut-out the plain poster already shows, so the colour has to
 * sit where the product is not — under the copy, not around it.
 */
export function PosterTint({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  const off = shoppingDiscount(product);
  return (
    <article className="shopx shopx-post shopx-post--tint" data-interactive="true">
      <div className="shopx-post__well">
        <Art product={product} />
        {off > 0 ? (
          <span className="shopx-pill shopx-pill--sale shopx-post__corner">−{off}%</span>
        ) : null}
        <Save name={product.name} className="shopx-post__save" />
      </div>
      <div className="shopx-post__centred">
        <Title product={product} className="!text-center" />
        <PriceLine product={product} size="lg" />
        <RatingLine product={product} />
        <Button size="small" variant="primary" className="shopx-above w-full" onClick={() => onAdd(product)}>
          Add to bag
        </Button>
      </div>
    </article>
  );
}

export function PosterSplit({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-post shopx-post--split" data-interactive="true">
      <Art product={product} className="shopx-post__half" />
      <div className="shopx-post__side">
        <p className="shopx-overline">{product.category}</p>
        <Title product={product} />
        <p className="shopx-blurb">{product.detail}</p>
        <div className="shopx-post__sidefoot">
          <PriceLine product={product} size="lg" />
          <div className="shopx-rule" />
          <div className="flex items-center justify-between gap-2">
            <Add product={product} onAdd={onAdd} label="Add" />
            <Save name={product.name} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function PosterFrame({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-post shopx-post--frame" data-interactive="true">
      <figure className="shopx-post__frame">
        <Art product={product} />
        <figcaption className="shopx-post__figcaption">
          <span className="shopx-post__num">{product.sku.split("-").at(-1)}</span>
          <span>{product.brand}</span>
        </figcaption>
      </figure>
      <div className="shopx-post__below">
        <Title product={product} />
        <div className="flex items-center gap-2">
          <PriceLine product={product} />
          <span className="shopx-dot" aria-hidden="true" />
          <span className="shopx-meta">{product.ships}</span>
        </div>
        <Add product={product} onAdd={onAdd} label="Add to bag" />
      </div>
    </article>
  );
}

/* ===========================================================================
 * 02 — Spec
 *
 * Numbers carry the decision. Built for parts, materials and capacities,
 * where a photo alone cannot tell two options apart.
 * ========================================================================= */

export function SpecLedger({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-spec" data-interactive="true">
      <header className="shopx-spec__head">
        <div className="min-w-0">
          <Title product={product} />
          <p className="shopx-overline !mt-1">{product.brand}</p>
        </div>
        <Thumb product={product} className="shopx-spec__thumb" />
      </header>
      <dl className="shopx-ledger">
        {product.specs.map(([key, value]) => (
          <div key={key} className="shopx-ledger__row">
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <footer className="shopx-spec__foot">
        <PriceLine product={product} />
        <Add product={product} onAdd={onAdd} />
      </footer>
    </article>
  );
}

export function SpecBars({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  // A bar needs a scale; the numbers are demo hints shaped like a product sheet.
  const bars = [
    { label: "Build", value: 0.92 },
    { label: "Value", value: product.price < 60 ? 0.88 : 0.62 },
    { label: "Repairability", value: product.category === "Tech" ? 0.48 : 0.79 },
  ];
  return (
    <article className="shopx shopx-spec" data-interactive="true">
      <div className="shopx-spec__splithead">
        <Art product={product} className="shopx-spec__square" />
        <div className="min-w-0">
          <Title product={product} />
          <p className="shopx-meta mt-1">{product.detail}</p>
        </div>
      </div>
      <ul className="shopx-bars" role="list">
        {bars.map((bar) => (
          <li key={bar.label}>
            <span className="shopx-bars__label">{bar.label}</span>
            <span className="shopx-bars__track">
              <span className="shopx-bars__fill" style={{ width: `${bar.value * 100}%` }} />
            </span>
            <span className="shopx-bars__value tabular-nums">{Math.round(bar.value * 100)}</span>
          </li>
        ))}
      </ul>
      <footer className="shopx-spec__foot">
        <PriceLine product={product} />
        <Add product={product} onAdd={onAdd} />
      </footer>
    </article>
  );
}

export function SpecBadges({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-spec shopx-spec--badges" data-interactive="true">
      <Art product={product} ratio="wide" />
      <div className="shopx-spec__body">
        <Title product={product} />
        <div className="flex flex-wrap gap-1.5">
          {product.specs.map(([key, value]) => (
            <Chip key={key} color="neutral" variant="caption">
              {value}
            </Chip>
          ))}
        </div>
        <p className="shopx-blurb line-clamp-2">{product.blurb}</p>
        <footer className="shopx-spec__foot !border-0 !pt-0">
          <PriceLine product={product} />
          <Add product={product} onAdd={onAdd} />
        </footer>
      </div>
    </article>
  );
}

export function SpecAccordion({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="shopx shopx-spec" data-interactive="true">
      <div className="shopx-spec__splithead">
        <div className="min-w-0 flex-1">
          <Title product={product} />
          <RatingLine product={product} />
          <p className="shopx-meta mt-1">{product.detail}</p>
        </div>
        <Art product={product} className="shopx-spec__square" />
      </div>
      <button
        type="button"
        className="shopx-disclosure shopx-above"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{open ? "Hide specifications" : "Show specifications"}</span>
        <RiArrowRightLine
          className={cx("size-4 transition-transform duration-200 ease", open && "rotate-90")}
          aria-hidden="true"
        />
      </button>
      <div className={cx("shopx-disclosure__panel", open && "is-open")} aria-hidden={!open}>
        <dl className="shopx-ledger !mt-0">
          {product.specs.map(([key, value]) => (
            <div key={key} className="shopx-ledger__row">
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <footer className="shopx-spec__foot">
        <PriceLine product={product} />
        <Add product={product} onAdd={onAdd} />
      </footer>
    </article>
  );
}

/* ===========================================================================
 * 03 — Editorial
 *
 * The sentence carries it. Copy first, photo as evidence, price last.
 * ========================================================================= */

export function EditorialCover({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-edit shopx-edit--cover" data-interactive="true">
      <p className="shopx-overline shopx-overline--wide">
        {product.category} · {product.brand}
      </p>
      <Title product={product} className="shopx-edit__title" />
      <p className="shopx-edit__standfirst">{product.blurb}</p>
      {/* The photo is the last beat, not a thumbnail: a cover card earns the
          full width, then the price and CTA sit under it as a footer line. */}
      <Art product={product} ratio="wide" />
      <div className="shopx-edit__coverfoot">
        <PriceLine product={product} size="lg" />
        <Add product={product} onAdd={onAdd} />
      </div>
    </article>
  );
}

export function EditorialColumns({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-edit shopx-edit--columns" data-interactive="true">
      <div className="shopx-edit__col">
        <p className="shopx-overline">{product.detail}</p>
        <Title product={product} />
        <p className="shopx-edit__body">{product.blurb}</p>
      </div>
      <div className="shopx-edit__col shopx-edit__col--media">
        <Art product={product} />
        <div className="flex items-center justify-between gap-2">
          <PriceLine product={product} />
          <Add product={product} onAdd={onAdd} />
        </div>
      </div>
    </article>
  );
}

export function EditorialQuote({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-edit shopx-edit--quote" data-interactive="true">
      <blockquote className="shopx-edit__quote">{product.blurb}</blockquote>
      <div className="shopx-edit__byline">
        <Art product={product} className="shopx-edit__avatar" />
        <div className="min-w-0">
          <Title product={product} />
          <p className="shopx-meta">
            {product.brand} · {shoppingMoney(product.price)}
          </p>
        </div>
        <Add product={product} onAdd={onAdd} />
      </div>
    </article>
  );
}

export function EditorialIndex({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-edit shopx-edit--index" data-interactive="true">
      <div className="shopx-edit__indexline">
        <Thumb product={product} className="shopx-edit__indexart" />
        <span className="shopx-edit__indexnum">{product.sku.split("-").at(-1)}</span>
        <Title product={product} className="flex-1" />
      </div>
      <p className="shopx-edit__indexnote">{product.detail}</p>
      <div className="flex items-center justify-between gap-2">
        <span className="shopx-price">{shoppingMoney(product.price)}</span>
        <Add product={product} onAdd={onAdd} />
      </div>
    </article>
  );
}

/* ===========================================================================
 * 04 — Price
 *
 * The figure carries it: the part of a product card people scan for first.
 * ========================================================================= */

export function PriceStrike({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  const off = shoppingDiscount(product);
  return (
    <article className="shopx shopx-pricec shopx-pricec--strike" data-interactive="true">
      <div className="shopx-pricec__head">
        <Art product={product} className="shopx-pricec__art" />
        {off > 0 ? <span className="shopx-pricec__flag">−{off}%</span> : null}
      </div>
      <Title product={product} />
      <div className="shopx-pricec__figures">
        <PriceLine product={product} size="lg" />
      </div>
      <p className="shopx-meta">
        Was {shoppingMoney(product.compareAt ?? product.price)} · now {shoppingMoney(product.price)}
      </p>
      <Add product={product} onAdd={onAdd} label="Add at this price" />
    </article>
  );
}

export function PriceLadder({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  const tiers = [
    { qty: 1, unit: product.price, label: "Single" },
    { qty: 3, unit: Math.round(product.price * 0.92), label: "Three" },
    { qty: 6, unit: Math.round(product.price * 0.85), label: "Six" },
  ];
  const best = tiers[tiers.length - 1];
  return (
    <article className="shopx shopx-pricec" data-interactive="true">
      <div className="shopx-pricec__headline">
        <Title product={product} />
        <p className="shopx-meta">Buy more, pay less per unit</p>
      </div>
      <ul className="shopx-ladder" role="list">
        {tiers.map((tier) => {
          const isBest = tier.qty === best.qty;
          return (
            <li key={tier.qty} className={cx("shopx-ladder__row", isBest && "is-best")}>
              <span className="shopx-ladder__qty">{tier.qty}×</span>
              <span className="shopx-ladder__unit">{shoppingMoney(tier.unit)} each</span>
              {isBest ? <span className="shopx-pill shopx-pill--best">Best value</span> : null}
              <span className="shopx-ladder__total tabular-nums">
                {shoppingMoney(tier.unit * tier.qty)}
              </span>
            </li>
          );
        })}
      </ul>
      <Add product={product} onAdd={onAdd} label="Add six" />
    </article>
  );
}

export function PriceSave({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  const off = shoppingDiscount(product);
  const saved = product.compareAt ? product.compareAt - product.price : 0;
  return (
    <article className="shopx shopx-pricec" data-interactive="true">
      <Art product={product} ratio="wide" />
      <div className="shopx-pricec__save">
        {/* The ring only renders with a real discount. A 0% ring reads as a
            bug, and a card that is never discounted should not show one. */}
        {off > 0 ? (
          <span className="shopx-pricec__ring" style={{ ["--shopx-fill" as string]: `${off}%` }}>
            <span className="tabular-nums">{off}%</span>
          </span>
        ) : null}
        <div className="min-w-0">
          <Title product={product} />
          {off > 0 ? (
            <p className="shopx-pricec__saved">Save {shoppingMoney(Math.round(saved))}</p>
          ) : (
            <p className="shopx-meta">{product.ships}</p>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <PriceLine product={product} size="lg" />
        <Add product={product} onAdd={onAdd} />
      </div>
    </article>
  );
}

export function PriceTimeline({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-pricec" data-interactive="true">
      <div className="shopx-pricec__row">
        <Art product={product} className="shopx-pricec__square" />
        <div className="min-w-0">
          <Title product={product} />
          <p className="shopx-meta">{product.ships}</p>
        </div>
        <Save name={product.name} />
      </div>
      <ol className="shopx-timeline" role="list">
        <li>
          <span className="shopx-timeline__dot" aria-hidden="true" />
          <span className="shopx-timeline__label">Listed</span>
          <span className="shopx-timeline__value">{shoppingMoney(product.compareAt ?? product.price)}</span>
        </li>
        <li className="is-now">
          <span className="shopx-timeline__dot" aria-hidden="true" />
          <span className="shopx-timeline__label">Today</span>
          <span className="shopx-timeline__value">{shoppingMoney(product.price)}</span>
        </li>
        <li>
          <span className="shopx-timeline__dot" aria-hidden="true" />
          <span className="shopx-timeline__label">
            <RiTimeLine className="size-3.5" aria-hidden="true" /> Ends soon
          </span>
          <span className="shopx-timeline__value">—</span>
        </li>
      </ol>
      <Add product={product} onAdd={onAdd} label="Add before it ends" />
    </article>
  );
}

/* ===========================================================================
 * 05 — Shelf
 *
 * Density carries it: the same product fitted into a rail, a strip, or a stack.
 * ========================================================================= */

export function ShelfMicro({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-shelf shopx-shelf--micro" data-interactive="true">
      <Art product={product} />
      <Title product={product} className="shopx-shelf__name" />
      <span className="shopx-price shopx-price--sm">{shoppingMoney(product.price)}</span>
      <button
        type="button"
        className="shopx-icon-btn shopx-above shopx-shelf__add"
        aria-label={`Add ${product.name} to cart`}
        onClick={() => onAdd(product)}
      >
        <RiAddLine className="size-3.5" aria-hidden="true" />
      </button>
    </article>
  );
}

export function ShelfPager({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  const [index, setIndex] = useState(1);
  const total = 4;
  return (
    <article className="shopx shopx-shelf shopx-shelf--pager" data-interactive="true">
      <Art product={product} ratio="wide" />
      <div className="shopx-shelf__body">
        <Title product={product} />
        <div className="flex items-center justify-between gap-2">
          <PriceLine product={product} />
          <Add product={product} onAdd={onAdd} />
        </div>
        <div className="shopx-pager">
          <span className="shopx-meta tabular-nums">
            {index} / {total}
          </span>
          <div className="shopx-pager__dots" role="group" aria-label="Product photos">
            {Array.from({ length: total }, (_, dot) => (
              <button
                key={dot}
                type="button"
                className="shopx-above shopx-pager__dot"
                aria-label={`Photo ${dot + 1}`}
                aria-pressed={index === dot + 1}
                onClick={() => setIndex(dot + 1)}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ShelfStack({
  product,
  others,
  onAdd,
}: {
  product: ShoppingProduct;
  others: ShoppingProduct[];
  onAdd: AddHandler;
}) {
  const rows = [product, ...others].slice(0, 3);
  return (
    <article className="shopx shopx-shelf shopx-shelf--stack" data-interactive="true">
      <p className="shopx-overline">Recently viewed</p>
      <ul role="list">
        {rows.map((row) => (
          <li key={row.id} className="shopx-stackrow">
            <Thumb product={row} className="shopx-stackrow__art" />
            <span className="min-w-0 flex-1">
              <span className="shopx-stackrow__name">{row.name}</span>
              <span className="shopx-meta">{row.brand}</span>
            </span>
            <span className="shopx-price shopx-price--sm">{shoppingMoney(row.price)}</span>
          </li>
        ))}
      </ul>
      <Button size="small" variant="ghost" className="shopx-above w-full justify-between" trailingIcon={RiArrowRightLine}>
        See all {20 + others.length}
      </Button>
    </article>
  );
}

/**
 * The strip is the narrowest footprint of the four, so the add control moves
 * into the row rather than floating over it — a 44px target overlapping a
 * 250px card is what turns a strip into an unreadable one.
 */
export function ShelfStrip({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-shelf shopx-shelf--strip" data-interactive="true">
      <Thumb product={product} className="shopx-shelf__stripart" />
      <div className="min-w-0 flex-1">
        <Title product={product} className="shopx-shelf__stripname" />
        <span className="shopx-meta">
          {product.rating.toFixed(1)} ★ · {product.ships}
        </span>
      </div>
      <div className="shopx-shelf__stripend">
        <span className="shopx-price">{shoppingMoney(product.price)}</span>
        <button
          type="button"
          className="shopx-icon-btn shopx-above"
          aria-label={`Add ${product.name} to cart`}
          onClick={() => onAdd(product)}
        >
          <RiAddLine className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

/* ===========================================================================
 * 06 — Proof
 *
 * Other people carry it: counts, distributions, faces, and one real sentence.
 * ========================================================================= */

export function ProofGallery({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-proof" data-interactive="true">
      <div className="shopx-proof__wall">
        {product.colors?.slice(0, 1).map(() => null)}
        <Art product={product} />
        <span className="shopx-proof__count">+{product.reviews > 1000 ? "1.2k" : product.reviews}</span>
      </div>
      <div className="shopx-proof__body">
        <Title product={product} />
        <p className="shopx-meta">
          <b className="text-text-primary">{product.reviews.toLocaleString("en-US")}</b> photos from buyers
        </p>
        <div className="flex items-center justify-between gap-2">
          <span className="shopx-avatars" aria-hidden="true">
            <Avatar size="xs" initials="AR" />
            <Avatar size="xs" initials="MK" />
            <Avatar size="xs" initials="JD" />
          </span>
          <Add product={product} onAdd={onAdd} />
        </div>
      </div>
    </article>
  );
}

export function ProofHistogram({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  // Shape the demo distribution around the rating, so 4.8 does not render as a
  // flat wall of five-star bars.
  const shape = [0.86, 0.09, 0.03, 0.01, 0.01];
  return (
    <article className="shopx shopx-proof shopx-proof--hist" data-interactive="true">
      <div className="shopx-proof__head">
        <Thumb product={product} className="shopx-proof__thumb" />
        <div className="min-w-0">
          <Title product={product} />
          <div className="shopx-proof__score">
            <span className="shopx-proof__big tabular-nums">{product.rating.toFixed(1)}</span>
            <span className="flex flex-col gap-0.5">
              <Stars value={product.rating} />
              <span className="shopx-meta">{product.reviews.toLocaleString("en-US")} reviews</span>
            </span>
          </div>
        </div>
      </div>
      <ul className="shopx-hist" role="list">
        {shape.map((share, i) => (
          <li key={i}>
            <span className="shopx-hist__star">{5 - i}</span>
            <span className="shopx-hist__track">
              <span className="shopx-hist__fill" style={{ width: `${share * 100}%` }} />
            </span>
            <span className="shopx-hist__pct tabular-nums">{Math.round(share * 100)}%</span>
          </li>
        ))}
      </ul>
      <Add product={product} onAdd={onAdd} label="Add to bag" />
    </article>
  );
}

export function ProofFaces({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-proof shopx-proof--faces" data-interactive="true">
      <div className="shopx-proof__quote">“{product.blurb}”</div>
      <div className="shopx-proof__who">
        <Avatar size="md" initials="LN" />
        <div className="min-w-0">
          <span className="shopx-proof__name">Lena Nordström</span>
          <span className="shopx-meta">
            <RiCheckLine className="inline size-3.5 text-status-lime-text" aria-hidden="true" /> Verified
            purchase
          </span>
        </div>
        <Stars value={5} />
      </div>
      <div className="shopx-proof__prod">
        <Thumb product={product} className="shopx-proof__prodart" />
        <div className="min-w-0 flex-1">
          <Title product={product} className="!text-caption-1-semibold" />
          <span className="shopx-price shopx-price--sm">{shoppingMoney(product.price)}</span>
        </div>
        <Add product={product} onAdd={onAdd} />
      </div>
    </article>
  );
}

export function ProofLive({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  return (
    <article className="shopx shopx-proof shopx-proof--live" data-interactive="true">
      <div className="shopx-proof__media">
        <Art product={product} />
        <span className="shopx-live">
          <span className="shopx-live__dot" aria-hidden="true" />
          14 viewing now
        </span>
      </div>
      <div className="shopx-proof__body">
        <Title product={product} />
        <RatingLine product={product} />
        <div className="shopx-proof__stats">
          <span>
            <b className="tabular-nums">{product.reviews.toLocaleString("en-US")}</b>
            <span className="shopx-meta">reviews</span>
          </span>
          <span>
            <b className="tabular-nums">2.4k</b>
            <span className="shopx-meta">saved</span>
          </span>
          <span>
            <b className="tabular-nums">{product.stock}</b>
            <span className="shopx-meta">in stock</span>
          </span>
        </div>
        <Add product={product} onAdd={onAdd} label="Add to bag" />
      </div>
    </article>
  );
}

/* ===========================================================================
 * 07 — Action
 *
 * The control carries it: the commitment is configured inside the card so the
 * shopper never leaves the grid to make a choice.
 * ========================================================================= */

export function ActionStepper({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  const [qty, setQty] = useState(1);
  const max = Math.min(10, Math.max(product.stock, 1));
  return (
    <article className="shopx shopx-action" data-interactive="true">
      <Art product={product} ratio="wide" />
      <Title product={product} />
      <div className="flex items-center justify-between gap-2">
        <PriceLine product={product} size="lg" />
        <RatingLine product={product} />
      </div>
      <div className="shopx-action__row">
        <div className="shopx-stepper">
          <button
            type="button"
            className="shopx-above"
            aria-label="Decrease quantity"
            disabled={qty <= 1}
            onClick={() => setQty((value) => Math.max(1, value - 1))}
          >
            <RiSubtractLine className="size-3.5" aria-hidden="true" />
          </button>
          <output aria-live="polite" className="tabular-nums">
            {qty}
          </output>
          <button
            type="button"
            className="shopx-above"
            aria-label="Increase quantity"
            disabled={qty >= max}
            onClick={() => setQty((value) => Math.min(max, value + 1))}
          >
            <RiAddLine className="size-3.5" aria-hidden="true" />
          </button>
        </div>
        <Button
          size="small"
          variant="primary"
          className="shopx-above flex-1"
          onClick={() => onAdd(product, qty)}
        >
          Add · {shoppingMoney(product.price * qty)}
        </Button>
      </div>
    </article>
  );
}

export function ActionConfig({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  /* A product with no colour options gets no swatch row: a single grey dot that
     is always selected reads as a colour the shopper cannot change. */
  const colors = product.colors ?? [];
  const sizes = product.category === "Personal" ? ["S", "M", "L"] : ["One size"];
  const [color, setColor] = useState(colors[0]?.id ?? "");
  const [size, setSize] = useState(sizes[0]);
  return (
    <article className="shopx shopx-action" data-interactive="true">
      <div className="shopx-action__split">
        <Art product={product} />
        <div className="min-w-0">
          <Title product={product} />
          <p className="shopx-meta">{product.detail}</p>
          <PriceLine product={product} size="lg" />
        </div>
      </div>
      {colors.length ? (
        <fieldset className="shopx-fieldset">
          <legend className="shopx-legend">
            Colour <span className="shopx-meta">{colors.find((c) => c.id === color)?.label}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {colors.map((option) => (
              <button
                key={option.id}
                type="button"
                className="shopx-above shopx-swatch"
                style={{ background: option.swatch }}
                aria-label={option.label}
                aria-pressed={color === option.id}
                onClick={() => setColor(option.id)}
              />
            ))}
          </div>
        </fieldset>
      ) : null}
      <fieldset className="shopx-fieldset">
        <legend className="shopx-legend">Size</legend>
        <div className="flex flex-wrap gap-1.5">
          {sizes.map((option) => (
            <button
              key={option}
              type="button"
              className="shopx-above shopx-sized"
              aria-pressed={size === option}
              onClick={() => setSize(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>
      <Add product={product} onAdd={onAdd} label="Add to bag" />
    </article>
  );
}

export function ActionSubscribe({ product, onAdd }: { product: ShoppingProduct; onAdd: AddHandler }) {
  const options = [
    { id: "once", label: "One time", note: shoppingMoney(product.price) },
    { id: "month", label: "Every month", note: `${shoppingMoney(Math.round(product.price * 0.9))} · save 10%` },
    { id: "quarter", label: "Every 3 months", note: `${shoppingMoney(Math.round(product.price * 0.85))} · save 15%` },
  ];
  const [choice, setChoice] = useState("month");
  const current = options.find((option) => option.id === choice)!;
  return (
    <article className="shopx shopx-action" data-interactive="true">
      <div className="shopx-action__split">
        <Thumb product={product} className="shopx-action__thumb" />
        <div className="min-w-0">
          <Title product={product} />
          <p className="shopx-meta">Refill, and it arrives before you run out</p>
        </div>
      </div>
      <fieldset className="shopx-radio-list">
        <legend className="sr-only">Delivery frequency</legend>
        {/* `shopx-above` belongs on the label, not the input: the card's
            stretched title link sits at z-index 1 over the whole surface, so a
            row left in the static flow is unhittable — the click lands on the
            <a> and the radio never changes. The input itself stays out of the
            way because the label forwards both press and focus to it. */}
        {options.map((option) => (
          <label
            key={option.id}
            className={cx("shopx-radio shopx-above", choice === option.id && "is-on")}
          >
            <input
              type="radio"
              name={`sub-${product.id}`}
              value={option.id}
              checked={choice === option.id}
              onChange={() => setChoice(option.id)}
            />
            <span className="shopx-radio__mark" aria-hidden="true" />
            <span className="shopx-radio__label">{option.label}</span>
            <span className="shopx-radio__note">{option.note}</span>
          </label>
        ))}
      </fieldset>
      <Button size="small" variant="primary" className="shopx-above w-full" onClick={() => onAdd(product)}>
        Subscribe · {current.label.toLowerCase()}
      </Button>
    </article>
  );
}

export function ActionBundle({
  product,
  partner,
  onAdd,
}: {
  product: ShoppingProduct;
  partner: ShoppingProduct;
  onAdd: AddHandler;
}) {
  const total = product.price + partner.price;
  return (
    <article className="shopx shopx-action shopx-action--bundle" data-interactive="true">
      <p className="shopx-overline">Frequently bought together</p>
      <div className="shopx-bundle">
        <div className="shopx-bundle__item">
          <Art product={product} />
          <span className="shopx-meta line-clamp-1">{product.name}</span>
        </div>
        <span className="shopx-bundle__plus" aria-hidden="true">
          +
        </span>
        <div className="shopx-bundle__item">
          <Art product={partner} />
          <span className="shopx-meta line-clamp-1">{partner.name}</span>
        </div>
      </div>
      <div className="shopx-bundle__total">
        <span className="shopx-meta">Both for</span>
        <span className="shopx-price shopx-price--lg">{shoppingMoney(total)}</span>
      </div>
      <Button
        size="small"
        variant="primary"
        className="shopx-above w-full"
        onClick={() => {
          onAdd(product);
          onAdd(partner);
        }}
      >
        Add both to bag
      </Button>
    </article>
  );
}

/* ===========================================================================
 * 08 — Edge
 *
 * The absence carries it. A grid is judged by what it does when the data is not
 * there, so the four states are cards in the same family as the good ones.
 * ========================================================================= */

export function EdgeSkeleton() {
  return (
    <article className="shopx shopx-edge shopx-edge--skeleton" aria-hidden="true">
      <Skeleton className="shopx-edge__art" />
      <div className="shopx-edge__body">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-3 w-2/5" />
        <div className="flex items-center justify-between pt-1">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
      </div>
    </article>
  );
}

export function EdgeEmpty({ onReset }: { onReset?: () => void }) {
  return (
    <article className="shopx shopx-edge shopx-edge--empty">
      <span className="shopx-edge__icon">
        <RiInboxLine className="size-5" aria-hidden="true" />
      </span>
      <p className="shopx-edge__title">No matches in this filter</p>
      <p className="shopx-edge__text">Clear the colour filter to see all 32 products.</p>
      <Button size="small" variant="secondary" onClick={onReset}>
        Clear filters
      </Button>
    </article>
  );
}

export function EdgeSoldOut({ product }: { product: ShoppingProduct }) {
  const [notified, setNotified] = useState(false);
  return (
    <article className="shopx shopx-edge shopx-edge--out" data-interactive="true">
      <Art product={product} className="shopx-edge__art" />
      <span className="shopx-edge__badge">Sold out</span>
      <div className="shopx-edge__body">
        <Title product={product} />
        <p className="shopx-meta">Back in about three weeks</p>
        <Button
          size="small"
          variant="secondary"
          className="shopx-above w-full"
          onClick={() => setNotified(true)}
          disabled={notified}
          leadingIcon={notified ? RiCheckLine : RiBookmarkLine}
        >
          {notified ? "We will email you" : "Notify me"}
        </Button>
      </div>
    </article>
  );
}

export function EdgePartial({ product }: { product: ShoppingProduct }) {
  return (
    <article className="shopx shopx-edge shopx-edge--partial">
      <div className="shopx-edge__missing">
        <RiErrorWarningLine className="size-5" aria-hidden="true" />
        <span>Photo pending</span>
      </div>
      <div className="shopx-edge__body">
        <p className="shopx-overline">{product.brand}</p>
        <h3 className="shopx-name">
          <a className="shopx-link" href="#detail">
            {product.name}
          </a>
        </h3>
        <p className="shopx-meta">No description yet · SKU {product.sku}</p>
        <div className="flex items-center justify-between gap-2">
          <span className="shopx-price--sm text-text-tertiary">Price on request</span>
          <Chip color="neutral" variant="caption">
            Draft
          </Chip>
        </div>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------------------
 * Loading placeholder for the eight families, so a slow catalogue does not
 * collapse the page height between sections.
 * ------------------------------------------------------------------------- */

export function FamilySkeleton() {
  return (
    <div className="shopx-grid" aria-hidden="true">
      {[0, 1, 2, 3].map((index) => (
        <EdgeSkeleton key={index} />
      ))}
    </div>
  );
}

export { RiShoppingBagLine as BagIcon };
