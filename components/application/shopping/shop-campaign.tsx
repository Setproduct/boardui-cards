"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowLeftSLine } from "@/components/foundations/icons/remix/RiArrowLeftSLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiShoppingBagLine } from "@/components/foundations/icons/remix/RiShoppingBagLine";
import { Button } from "@/components/base/buttons/button";
import { useCountUp } from "@/hooks/use-count-up";
import { cx } from "@/utils/cx";
import { FxCard, Photo, vars } from "@/components/application/gallery/fx-kit";
import {
  item as s,
  shoppingMoney,
  type ShoppingProduct,
} from "@/components/application/shopping/shopping-catalog";
import { Img } from "@/components/foundations/image/img";

/**
 * Campaign — the lifestyle family. Every card here sells a moment first and a
 * product second, over Seedream 5.5 "Advertising" photography
 * (`node --env-file=.env.local scripts/generate-photo-art.mjs --set shopping`).
 * Each card still ends in one real add-to-cart, so the mood never costs the sale.
 */

type AddHandler = (product: ShoppingProduct, quantity?: number) => void;

const SCENE = (slug: string) => `/shopping/scenes/${slug}.webp`;

/* 01 — Shoppable scene · 21:9 ---------------------------------------------- */

const DESK_SPOTS = [
  { product: s.brass, x: 63, y: 22 },
  { product: s.stand, x: 41, y: 56 },
  { product: s.keyboard, x: 51, y: 77 },
  { product: s.mat, x: 73, y: 86 },
] as const;

export function ShoppableScene({ onAdd }: { onAdd: AddHandler }) {
  const [open, setOpen] = useState<string | null>(null);
  const total = DESK_SPOTS.reduce((sum, spot) => sum + spot.product.price, 0);

  return (
    <FxCard label="Shoppable scene: the quiet desk" className="aspect-[16/10] text-text-white sm:aspect-[21/9]">
      <Photo src={SCENE("desk-setup")} />
      <div className="fx-scrim-s pointer-events-none absolute inset-0" />

      <div className="absolute inset-y-0 start-0 flex max-w-[22rem] flex-col justify-end gap-3 p-5 sm:p-7">
        <span className="text-caption-1-semibold uppercase tracking-widest opacity-80">The quiet desk</span>
        <h3 className="text-title-2-semibold sm:text-title-1-semibold">Four pieces, one morning light</h3>
        <p className="hidden text-body-2-regular opacity-85 sm:block">
          Tap a dot to see what is on the desk. Everything in the frame is in stock.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="small"
            variant="secondary"
            className="fx-cta"
            trailingIcon={RiArrowRightLine}
            onClick={() => DESK_SPOTS.forEach((spot) => onAdd(spot.product))}
          >
            Add the set · {shoppingMoney(total)}
          </Button>
        </div>
      </div>

      {DESK_SPOTS.map((spot, index) => {
        const isOpen = open === spot.product.id;
        const below = spot.y < 45;
        return (
          <div
            key={spot.product.id}
            className="absolute"
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            onMouseEnter={() => setOpen(spot.product.id)}
            onMouseLeave={() => setOpen((current) => (current === spot.product.id ? null : current))}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-label={`${spot.product.name}, ${shoppingMoney(spot.product.price)}`}
              onClick={() => setOpen(isOpen ? null : spot.product.id)}
              className="fx-hotspot fx-pulse -ms-3.5 -mt-3.5 grid size-7 place-items-center rounded-full text-text-white outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
              style={vars({ "--i": index })}
            >
              <span className="fx-glass grid size-7 place-items-center rounded-full">
                <span className="size-2.5 rounded-full bg-text-white" />
              </span>
            </button>
            {isOpen ? (
              <div
                className={cx(
                  "fx-pop fx-glass-solid absolute start-0 z-10 flex w-56 items-center gap-3 rounded-2xl p-2.5 text-text-primary shadow-lg",
                  below ? "top-5 origin-top" : "bottom-5 origin-bottom",
                )}
              >
                <Img src={spot.product.image} alt="" className="size-12 shrink-0 rounded-xl bg-background-secondary-default object-contain p-1" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-caption-1-semibold">{spot.product.name}</p>
                  <p className="text-caption-1-medium tabular-nums text-text-secondary">{shoppingMoney(spot.product.price)}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Add ${spot.product.name} to cart`}
                  onClick={() => onAdd(spot.product)}
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-500 text-text-white outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                >
                  <RiAddLine className="size-4" aria-hidden />
                </button>
              </div>
            ) : null}
          </div>
        );
      })}
    </FxCard>
  );
}

/* 02 — Lookbook pager · 3:4 ------------------------------------------------- */

const LOOKS = [
  { scene: "beanie-street", product: s.beanie, kicker: "Look 01 · City", line: "Rust merino for the first cold week." },
  { scene: "backpack-trail", product: s.backpack, kicker: "Look 02 · Ridge", line: "Waxed canvas that gets better with weather." },
] as const;

export function Lookbook({ onAdd }: { onAdd: AddHandler }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const look = LOOKS[index]!;
  const go = (step: number) => {
    setDir(step);
    setIndex((current) => (current + step + LOOKS.length) % LOOKS.length);
  };

  return (
    <FxCard label="Lookbook" className="aspect-[3/4] text-text-white">
      {LOOKS.map((entry, i) => (
        <Img
          key={entry.scene}
          src={SCENE(entry.scene)}
          alt=""
          loading="lazy"
          className="fx-look absolute inset-0 size-full object-cover"
          data-active={i === index}
        />
      ))}
      <div className="fx-scrim-b pointer-events-none absolute inset-0" />
      <div className="fx-scrim-t pointer-events-none absolute inset-x-0 top-0 h-24" />

      <div className="absolute inset-x-4 top-4 flex items-center justify-between">
        <span className="fx-glass rounded-full px-2.5 py-1 text-caption-1-semibold">{look.kicker}</span>
        <span className="flex gap-1.5" aria-hidden>
          {LOOKS.map((entry, i) => (
            <span key={entry.scene} className={cx("h-1 rounded-full bg-text-white transition-all duration-500", i === index ? "w-6" : "w-2 opacity-50")} />
          ))}
        </span>
      </div>

      <div key={index} className="fx-stagger absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5" style={vars({ "--dir": dir })}>
        <p className="text-caption-1-medium opacity-80" style={vars({ "--i": 0 })}>{look.product.brand}</p>
        <h3 className="text-title-3-semibold" style={vars({ "--i": 1 })}>{look.product.name}</h3>
        <p className="text-body-2-regular opacity-85" style={vars({ "--i": 2 })}>{look.line}</p>
        <div className="mt-1 flex items-center gap-2" style={vars({ "--i": 3 })}>
          <Button size="small" variant="secondary" leadingIcon={RiShoppingBagLine} onClick={() => onAdd(look.product)}>
            {shoppingMoney(look.product.price)}
          </Button>
          <span className="ms-auto flex gap-1.5">
            <button type="button" aria-label="Previous look" onClick={() => go(-1)} className="fx-glass grid size-8 place-items-center rounded-full outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-border-focus-ring">
              <RiArrowLeftSLine className="size-4 rtl:rotate-180" aria-hidden />
            </button>
            <button type="button" aria-label="Next look" onClick={() => go(1)} className="fx-glass grid size-8 place-items-center rounded-full outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-border-focus-ring">
              <RiArrowRightSLine className="size-4 rtl:rotate-180" aria-hidden />
            </button>
          </span>
        </div>
      </div>
    </FxCard>
  );
}

/* 03 — Mood card with scent picker · 4:5 ------------------------------------ */

const NOTES = [
  { id: "amber", label: "Amber", tint: "var(--color-chart-3)" },
  { id: "cedar", label: "Cedar", tint: "var(--color-chart-2)" },
  { id: "fig", label: "Fig", tint: "var(--color-chart-4)" },
] as const;

export function MoodCandle({ onAdd }: { onAdd: AddHandler }) {
  const [note, setNote] = useState<(typeof NOTES)[number]["id"]>("amber");
  const active = NOTES.find((entry) => entry.id === note)!;
  const product = s.candle;

  return (
    <FxCard label={`Mood card: ${product.name}`} className="aspect-[4/5] text-text-white">
      <Photo src={SCENE("candle-evening")} />
      {/* Tint follows the chosen note; soft-light keeps the photo's own light. */}
      <div className="pointer-events-none absolute inset-0 opacity-50 mix-blend-soft-light transition-[background-color] duration-700" style={{ backgroundColor: active.tint }} />
      <span className="fx-flicker pointer-events-none absolute" style={{ left: "50%", top: "34%" }} aria-hidden />
      <div className="fx-scrim-b pointer-events-none absolute inset-0" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5">
        <div>
          <p className="text-caption-1-semibold uppercase tracking-widest opacity-80">Evening ritual</p>
          <h3 className="mt-1 text-title-2-semibold">{product.name}</h3>
          <p className="text-body-2-regular opacity-85">{product.detail}</p>
        </div>
        <div role="radiogroup" aria-label="Scent" className="flex gap-1.5">
          {NOTES.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="radio"
              aria-checked={entry.id === note}
              onClick={() => setNote(entry.id)}
              className={cx(
                "fx-face flex items-center gap-1.5 rounded-full px-3 py-1.5 text-caption-1-semibold outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
                entry.id === note ? "bg-accent-500 text-text-white" : "fx-glass",
              )}
              data-picked={entry.id === note}
            >
              <span className="size-2.5 rounded-full" style={{ backgroundColor: entry.tint }} />
              {entry.label}
            </button>
          ))}
        </div>
        <Button size="small" variant="primary" className="fx-cta" trailingIcon={RiArrowRightLine} onClick={() => onAdd(product)}>
          Add {active.label} · {shoppingMoney(product.price)}
        </Button>
      </div>
    </FxCard>
  );
}

/* 04 — Campaign hero · 16:9 ------------------------------------------------- */

export function KettleHero({ onAdd }: { onAdd: AddHandler }) {
  const product = s.kettle;
  return (
    <FxCard label={`Campaign: ${product.name}`} className="aspect-[4/3] text-text-white sm:aspect-[16/9]">
      {(play) => <KettleHeroBody play={play} product={product} onAdd={onAdd} />}
    </FxCard>
  );
}

function KettleHeroBody({ play, product, onAdd }: { play: boolean; product: ShoppingProduct; onAdd: AddHandler }) {
  const price = useCountUp(play ? product.price : 0, 900);
  return (
    <>
      <Photo src={SCENE("kettle-morning")} />
      <svg className="fx-steam pointer-events-none absolute" style={{ left: "43%", top: "4%", width: "13%", height: "34%" }} viewBox="0 0 40 100" aria-hidden>
        {[8, 20, 32].map((x, i) => (
          <path key={x} d={`M${x} 100 C ${x - 8} 75, ${x + 8} 55, ${x} 30 S ${x - 6} 8, ${x + 2} 0`} style={vars({ "--i": i })} />
        ))}
      </svg>
      <div className="fx-scrim-s pointer-events-none absolute inset-0" />
      <div className="absolute inset-y-0 start-0 flex max-w-md flex-col justify-end gap-3 p-6 sm:justify-center sm:p-8">
        <span className="w-fit rounded-full bg-accent-500 px-2.5 py-1 text-caption-1-semibold">{product.badge ?? "New"}</span>
        <h3 className="text-title-1-semibold sm:text-display-4-semibold">Pour slower.</h3>
        <p className="max-w-[34ch] text-body-regular opacity-85">{product.blurb}</p>
        <div className="flex items-center gap-3">
          <Button variant="primary" className="fx-cta" trailingIcon={RiArrowRightLine} onClick={() => onAdd(product)}>
            Add to cart
          </Button>
          <span className="text-title-3-semibold tabular-nums">{shoppingMoney(price)}</span>
        </div>
      </div>
    </>
  );
}

/* 05 — Shop the look · 1:1 + list ------------------------------------------- */

const LOOK_ITEMS = [
  { product: s.skillet, x: 48, y: 50 },
  { product: s.cups, x: 20, y: 15 },
  { product: s.spoons, x: 76, y: 78 },
  { product: s.plate, x: 90, y: 42 },
] as const;

export function ShopTheLook({ onAdd }: { onAdd: AddHandler }) {
  const [picked, setPicked] = useState<string[]>([LOOK_ITEMS[0].product.id, LOOK_ITEMS[1].product.id]);
  const chosen = LOOK_ITEMS.filter((entry) => picked.includes(entry.product.id));
  const total = useCountUp(chosen.reduce((sum, entry) => sum + entry.product.price, 0), 420);
  const toggle = (id: string) =>
    setPicked((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));

  // A bare `grid` sizes its implicit column to `max-content`, which is wider
  // than the card — the whole block then sits under the rounded clip. The
  // explicit single column is `minmax(0, 1fr)`, i.e. the card's width.
  return (
    <FxCard label="Shop the look: Sunday eggs" className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="relative aspect-square overflow-hidden">
        <Photo src={SCENE("kitchen-flatlay")} />
        {LOOK_ITEMS.map((entry, index) => {
          const on = picked.includes(entry.product.id);
          return (
            <span
              key={entry.product.id}
              aria-hidden
              data-picked={on}
              className={cx(
                "fx-face absolute -ms-3.5 -mt-3.5 grid size-7 place-items-center rounded-full text-caption-1-bold shadow-md transition-colors",
                on ? "bg-accent-500 text-text-white" : "bg-background-primary-default text-text-primary",
              )}
              style={{ left: `${entry.x}%`, top: `${entry.y}%` }}
            >
              {index + 1}
            </span>
          );
        })}
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div>
          <p className="text-caption-1-semibold uppercase tracking-widest text-text-tertiary">Shop the look</p>
          <h3 className="mt-1 text-title-3-semibold text-text-primary">Sunday eggs, for four</h3>
        </div>
        <ul className="flex flex-col gap-0.5">
          {LOOK_ITEMS.map((entry, index) => {
            const on = picked.includes(entry.product.id);
            return (
              <li key={entry.product.id}>
                <label className="fx-check flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-background-secondary-default" data-checked={on}>
                  <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(entry.product.id)} />
                  <span className={cx("fx-check-box grid size-5 shrink-0 place-items-center rounded-md border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-border-focus-ring", on ? "border-accent-500 bg-accent-500 text-text-white" : "border-border-button-hover")}>
                    <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
                      <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark" />
                    </svg>
                  </span>
                  <span className="w-4 text-caption-1-semibold tabular-nums text-text-tertiary">{index + 1}</span>
                  <span className="min-w-0 flex-1 truncate text-body-2-medium text-text-primary">{entry.product.name}</span>
                  <span className="text-body-2-medium tabular-nums text-text-secondary">{shoppingMoney(entry.product.price)}</span>
                </label>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto flex items-center gap-3 border-t border-separator-border pt-3">
          <div className="flex-1">
            <p className="text-caption-1-medium text-text-tertiary">{chosen.length} of {LOOK_ITEMS.length} pieces</p>
            <p className="text-title-3-semibold tabular-nums text-text-primary">{shoppingMoney(total)}</p>
          </div>
          <Button
            size="small"
            variant="primary"
            disabled={chosen.length === 0}
            onClick={() => chosen.forEach((entry) => onAdd(entry.product))}
          >
            Add {chosen.length || ""} to cart
          </Button>
        </div>
      </div>
    </FxCard>
  );
}
