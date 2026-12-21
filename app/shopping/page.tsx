"use client";

import { useState, type ReactNode } from "react";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiShoppingBagLine } from "@/components/foundations/icons/remix/RiShoppingBagLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { SHOPPING_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxReveal, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  KettleHero,
  Lookbook,
  MoodCandle,
  ShopTheLook,
  ShoppableScene,
} from "@/components/application/shopping/shop-campaign";
import {
  ActionBundle,
  ActionConfig,
  ActionStepper,
  ActionSubscribe,
  EdgeEmpty,
  EdgePartial,
  EdgeSkeleton,
  EdgeSoldOut,
  EditorialColumns,
  EditorialCover,
  EditorialIndex,
  EditorialQuote,
  PosterFrame,
  PosterSplit,
  PosterStudio,
  PosterTint,
  PriceLadder,
  PriceSave,
  PriceStrike,
  PriceTimeline,
  ProofFaces,
  ProofGallery,
  ProofHistogram,
  ProofLive,
  ShelfMicro,
  ShelfPager,
  ShelfStack,
  ShelfStrip,
  SpecAccordion,
  SpecBadges,
  SpecBars,
  SpecLedger,
} from "@/components/application/shopping/shopping-cards";
import { item as s, type ShoppingProduct } from "@/components/application/shopping/shopping-catalog";
import {
  BundleCard,
  CompareCard,
  DealCard,
  DropCard,
  EmptyTile,
  FeatureCard,
  GalleryTile,
  QuickBuyCard,
  ReviewCard,
  RowCard,
  ShelfTile,
  TileSkeleton,
} from "@/components/application/shop/shop-cards";
import { money, product as p, type ShopProduct } from "@/components/application/shop/shop-data";

/**
 * A cart line only ever reads id, name and price, so it accepts either
 * catalogue without a cast at every call site.
 */
type Cartable = Pick<ShopProduct, "id" | "name" | "price">;
type CartLine = { product: Cartable; quantity: number };

const SECTION_IDS = SHOPPING_NAV.map((item) => item.id);
/* The two older card series carry their own scopes: `.shop-scope` is also the
   container their queries read, so each tile gets its own and a card responds
   to the width it was given, not the page's. `FxReveal` adds the scroll
   moment the Disney layer in fx.css keys off. */
function Shop({ children }: { children: ReactNode }) {
  return (
    <FxReveal>
      <div className="shop-scope">
        {children}
      </div>
    </FxReveal>
  );
}

function ShopX({ children }: { children: ReactNode }) {
  return (
    <FxReveal>
      <div className="shopx-scope">{children}</div>
    </FxReveal>
  );
}

const GRID = "grid items-start gap-6 md:grid-cols-2 xl:grid-cols-12";

export default function ShopPage() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [state, setState] = useState("loaded");
  const active = useActiveSection(SECTION_IDS);

  /** Both catalogues feed one cart; a line only needs a name and a price. */
  const add = (product: ShopProduct | ShoppingProduct, quantity = 1) => {
    const line: Cartable = { id: product.id, name: product.name, price: product.price };
    setCart((lines) => {
      const existing = lines.find((entry) => entry.product.id === line.id);
      if (existing) {
        return lines.map((entry) =>
          entry.product.id === line.id ? { ...entry, quantity: Math.min(10, entry.quantity + quantity) } : entry,
        );
      }
      return [...lines, { product: line, quantity }];
    });
  };

  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const total = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  return (
    <GalleryShell
      activeFormat={active}
      actions={
        <span className="relative inline-flex">
          <IconButton icon={RiShoppingBagLine} size="small" aria-label={`Cart: ${count} item${count === 1 ? "" : "s"}`} />
          {count > 0 ? (
            // Keyed on the count so every add remounts it and replays the squash.
            <span
              key={count}
              className="fx-cart-bump absolute -end-1 -top-1 flex size-5 items-center justify-center rounded-full bg-accent-500 text-caption-2-bold text-text-white tabular-nums"
            >
              {count > 9 ? "9+" : count}
            </span>
          ) : null}
        </span>
      }
    >
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader
          eyebrow="Shopping"
          title="48 numbered formats, one decision each"
          aside={
            <div className="flex shrink-0 items-center gap-3">
              <SegmentedControl
                aria-label="Card state"
                selectedKeys={[state]}
                onSelectionChange={(keys) => {
                  const next = [...(keys as Set<string>)][0];
                  if (next) setState(next);
                }}
              >
                <SegmentedControlItem id="loaded">Loaded</SegmentedControlItem>
                <SegmentedControlItem id="loading">Loading</SegmentedControlItem>
              </SegmentedControl>
              <span className="text-caption-1-regular tabular-nums text-text-tertiary">{cart.length} in cart</span>
            </div>
          }
        >
          Seven families, numbered in order: campaigns, the photo, the numbers, the price, other people, density,
          and controls. The last part covers what a card does when data is missing. The count is formats, not
          instances: a few formats repeat one design with different data, and the shelf format alone shows six
          copies of one card. Every motion uses one of Disney&apos;s twelve principles, named under the card. Every
          card adds to one real cart.
        </FxHeader>

        <FxSection
          id="shop-campaign"
          range="01–05"
          title="Campaign"
          note="The campaign sells the product. Full-width lifestyle photos, each with a working add-to-cart button: a shoppable scene, a lookbook, a hero, a mood card and a shop-the-look list."
        >
          <div className={GRID}>
            <FxTile n={1} name="Shoppable scene · 21:9 · tap the dots" motion="Secondary action" className="md:col-span-2 xl:col-span-12">
              <ShoppableScene onAdd={add} />
            </FxTile>
            <FxTile n={2} name="Lookbook · 3:4" motion="Pose to pose" className="xl:col-span-4">
              <Lookbook onAdd={add} />
            </FxTile>
            <FxTile n={3} name="Campaign hero · 16:9" motion="Anticipation" className="xl:col-span-8">
              <KettleHero onAdd={add} />
            </FxTile>
            <FxTile n={4} name="Mood card · 4:5 · pick a scent" motion="Squash & stretch" className="xl:col-span-4">
              <MoodCandle onAdd={add} />
            </FxTile>
            <FxTile n={5} name="Shop the look · 1:1 + list" motion="Squash & stretch" className="xl:col-span-8">
              <ShopTheLook onAdd={add} />
            </FxTile>
          </div>
        </FxSection>

        <FxSection
          id="shop-photo"
          range="06–12"
          title="The photo"
          note="The product carries the page. Grid tiles, a two-track feature, four poster layouts and one inverted surface. Turn on Loading in the header to swap card 06 for skeletons at the same height."
        >
          <div className={GRID}>
            <FxTile n={6} name="Gallery tile · 1:1" motion="Staging" className="md:col-span-2 xl:col-span-6">
              <Shop>
                <ul className="shop-grid" role="list" aria-busy={state === "loading"}>
                  {state === "loading"
                    ? [0, 1].map((index) => (
                        <li key={index}>
                          <TileSkeleton />
                        </li>
                      ))
                    : [p.chair, p.coco].map((item, index) => (
                        <li key={item.id}>
                          <GalleryTile product={item} tone={index ? "warm" : "cool"} onAdd={add} />
                        </li>
                      ))}
                </ul>
              </Shop>
            </FxTile>
            <FxTile n={7} name="Feature · two tracks" motion="Slow in / out" className="md:col-span-2 xl:col-span-6">
              <Shop>
                <FeatureCard product={p.bed} onAdd={add} />
              </Shop>
            </FxTile>
            <FxTile n={8} name="Poster · studio" motion="Secondary action" className="xl:col-span-3">
              <ShopX>
                <PosterStudio product={s.kettle} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={9} name="Poster · tinted well" motion="Secondary action" className="xl:col-span-3">
              <ShopX>
                <PosterTint product={s.candle} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={10} name="Poster · tall split" motion="Secondary action" className="xl:col-span-3">
              <ShopX>
                <PosterSplit product={s.backpack} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={11} name="Poster · catalogue plate" motion="Secondary action" className="xl:col-span-3">
              <ShopX>
                <PosterFrame product={s.carafe} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={12} name="Pre-order drop · inverted" motion="Timing" className="md:col-span-2 xl:col-span-12">
              <Shop>
                <ul className="shop-grid shop-grid--wide" role="list">
                  <li>
                    <DropCard product={p.dior} dropDate="12 Dec" remaining={{ days: 16, hours: 4, minutes: 32 }} />
                  </li>
                  <li>
                    <DropCard product={p.coco} dropDate="28 Nov" remaining={{ days: 2, hours: 9, minutes: 12 }} />
                  </li>
                </ul>
              </Shop>
            </FxTile>
          </div>
        </FxSection>

        <FxSection
          id="shop-specs"
          range="13–17"
          title="The numbers"
          note="Specs tell apart two products that look the same in photos. A spec table, a scorecard with bars that overshoot and settle, a badge row, a disclosure and a comparison row."
        >
          <div className={GRID}>
            <FxTile n={13} name="Spec ledger" motion="Static" className="xl:col-span-3">
              <ShopX>
                <SpecLedger product={s.keyboard} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={14} name="Scorecard bars" motion="Follow-through" className="xl:col-span-3">
              <ShopX>
                <SpecBars product={s.speaker} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={15} name="Badge row" motion="Staging" className="xl:col-span-3">
              <ShopX>
                <SpecBadges product={s.skillet} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={16} name="Spec disclosure" motion="Slow in / out" className="xl:col-span-3">
              <ShopX>
                <SpecAccordion product={s.stand} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={17} name="Compare row · wide" motion="Static" className="md:col-span-2 xl:col-span-12">
              <Shop>
                <ul className="shop-grid shop-grid--wide" role="list">
                  <li>
                    <CompareCard
                      product={p.chair}
                      cells={[
                        ["Seat", "46 cm"],
                        ["Base", "Aluminium"],
                        ["Warranty", "2 years"],
                      ]}
                      flag="Best in class"
                      onAdd={add}
                    />
                  </li>
                  <li>
                    <CompareCard
                      product={p.sofa}
                      cells={[
                        ["Seats", "3"],
                        ["Fabric", "Linen"],
                        ["Warranty", "Lifetime"],
                      ]}
                      onAdd={add}
                    />
                  </li>
                </ul>
              </Shop>
            </FxTile>
          </div>
        </FxSection>

        <FxSection
          id="shop-price"
          range="18–23"
          title="The price"
          note="The price is what people scan first. A deal with a claim meter. A bundle that deals out of one stack. A strike-through price. A volume ladder. A savings ring. A price history timeline."
        >
          <div className={GRID}>
            <FxTile n={18} name="Deal · claim meter" motion="Follow-through" className="md:col-span-2 xl:col-span-6">
              <Shop>
                <ul className="shop-grid" role="list">
                  <li>
                    <DealCard product={p.mascara} endsInHours={38} claimed={412} total={600} onAdd={add} />
                  </li>
                  <li>
                    <DealCard product={p.wok} endsInHours={11} claimed={180} total={240} onAdd={add} />
                  </li>
                </ul>
              </Shop>
            </FxTile>
            <FxTile n={19} name="Bundle · fanned set" motion="Arcs" className="md:col-span-2 xl:col-span-6">
              <Shop>
                <ul className="shop-grid" role="list">
                  <li>
                    <BundleCard items={[p.blender, p.wok, p.cup]} title="Counter essentials" price={64.99} compareAt={76.97} onAdd={() => add(p.blender)} />
                  </li>
                  <li>
                    <BundleCard items={[p.powder, p.lipstick, p.mascara]} title="Evening set" price={32.99} compareAt={37.97} onAdd={() => add(p.powder)} />
                  </li>
                </ul>
              </Shop>
            </FxTile>
            <FxTile n={20} name="Strike-through" motion="Static" className="xl:col-span-3">
              <ShopX>
                <PriceStrike product={s.earbuds} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={21} name="Volume ladder" motion="Staging" className="xl:col-span-3">
              <ShopX>
                <PriceLadder product={s.socks} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={22} name="Savings ring" motion="Slow in / out" className="xl:col-span-3">
              <ShopX>
                <PriceSave product={s.beanie} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={23} name="Price timeline" motion="Timing" className="xl:col-span-3">
              <ShopX>
                <PriceTimeline product={s.bottle} onAdd={add} />
              </ShopX>
            </FxTile>
          </div>
        </FxSection>

        <FxSection
          id="shop-stories"
          range="24–32"
          title="Words and other people"
          note="Reviews and buyers carry the decision. A review next to its product. Four editorial layouts. A wall of buyer photos. A rating histogram. Named reviewers and live activity."
        >
          <div className={GRID}>
            <FxTile n={24} name="Review with product" motion="Staging" className="xl:col-span-4">
              <Shop>
                <ReviewCard
                  quote="Three years in and the shell still has no creak. The wool has faded evenly, which is more than I can say for the chair it replaced."
                  author="Mara Lindqvist"
                  initials="ML"
                  product={p.chair}
                  onAdd={add}
                />
              </Shop>
            </FxTile>
            <FxTile n={25} name="Editorial cover" motion="Static" className="xl:col-span-4">
              <ShopX>
                <EditorialCover product={s.throw} onAdd={add} />
              </ShopX>
            </FxTile>
            <div className="grid content-start gap-6 md:col-span-2 xl:col-span-4">
              <FxTile n={26} name="Pull quote" motion="Static">
                <ShopX>
                  <EditorialQuote product={s.mask} onAdd={add} />
                </ShopX>
              </FxTile>
              <FxTile n={27} name="Index line" motion="Static">
                <ShopX>
                  <EditorialIndex product={s.tamper} onAdd={add} />
                </ShopX>
              </FxTile>
              <FxTile n={28} name="Verified faces" motion="Staging">
                <ShopX>
                  <ProofFaces product={s.containers} onAdd={add} />
                </ShopX>
              </FxTile>
            </div>
            <FxTile n={29} name="Two columns" motion="Static" className="xl:col-span-3">
              <ShopX>
                <EditorialColumns product={s.organiser} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={30} name="Buyer photos" motion="Staging" className="xl:col-span-3">
              <ShopX>
                <ProofGallery product={s.tote} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={31} name="Live signals" motion="Secondary action" className="xl:col-span-3">
              <ShopX>
                <ProofLive product={s.basket} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={32} name="Rating histogram" motion="Follow-through" className="xl:col-span-3">
              <ShopX>
                <ProofHistogram product={s.board} onAdd={add} />
              </ShopX>
            </FxTile>
          </div>
        </FxSection>

        <FxSection
          id="shop-rails"
          range="33–38"
          title="Density"
          note="The same decision in less space. A scroll-snapping rail. A search-result row. A 150 px micro tile. A sidebar strip. A pager. A recently viewed stack."
        >
          <div className={GRID}>
            <FxTile n={33} name="Shelf rail · scroll" motion="Static" className="md:col-span-2 xl:col-span-12">
              <Shop>
                <ul className="shop-shelf" role="list">
                  {[p.lamp, p.plant, p.wok, p.cup, p.powder, p.nail].map((item) => (
                    <li key={item.id}>
                      <ShelfTile product={item} onAdd={add} />
                    </li>
                  ))}
                </ul>
              </Shop>
            </FxTile>
            <FxTile n={34} name="Row card" motion="Static" className="md:col-span-2 xl:col-span-8">
              <Shop>
                <RowCard product={p.sofa} onAdd={add} />
              </Shop>
            </FxTile>
            <FxTile n={35} name="Recently viewed stack" motion="Overlapping action" className="xl:col-span-4">
              <ShopX>
                <ShelfStack product={s.wallet} others={[s.spork, s.brush]} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={36} name="Micro tile" motion="Secondary action" className="xl:col-span-4">
              <ShopX>
                <ShelfMicro product={s.mug} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={37} name="Pager" motion="Pose to pose" className="xl:col-span-4">
              <ShopX>
                <ShelfPager product={s.brass} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={38} name="Sidebar strip" motion="Static" className="xl:col-span-4">
              <ShopX>
                <ShelfStrip product={s.plate} onAdd={add} />
              </ShopX>
            </FxTile>
          </div>
        </FxSection>

        <FxSection
          id="shop-controls"
          range="39–48"
          title="Controls and edge cases"
          note="The choice happens inside the card. The card still works when data is missing. Variants, a stepper, a configurator, a subscription and a pair. Then skeletons, empty states, sold-out items and drafts."
        >
          <div className={GRID}>
            <FxTile n={39} name="Quick buy · variants" motion="Squash & stretch" className="xl:col-span-3">
              <Shop>
                <QuickBuyCard product={p.coco} onAdd={add} />
              </Shop>
            </FxTile>
            <FxTile n={40} name="Stepper with total" motion="Timing" className="xl:col-span-3">
              <ShopX>
                <ActionStepper product={s.cups} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={41} name="Configurator" motion="Squash & stretch" className="xl:col-span-3">
              <ShopX>
                <ActionConfig product={s.keyboard} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={42} name="Subscribe cadence" motion="Slow in / out" className="xl:col-span-3">
              <ShopX>
                <ActionSubscribe product={s.candle} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={43} name="Pair bundle" motion="Overlapping action" className="xl:col-span-6">
              <ShopX>
                <ActionBundle product={s.kettle} partner={s.cups} onAdd={add} />
              </ShopX>
            </FxTile>
            <FxTile n={44} name="Skeleton and empty" motion="Static" className="xl:col-span-6">
              <Shop>
                <ul className="shop-grid shop-grid--tight" role="list">
                  <li aria-hidden="true">
                    <TileSkeleton />
                  </li>
                  <li>
                    <EmptyTile
                      title="Saved list is empty"
                      text="Tap the heart on any card to keep it here."
                      action={
                        <Button variant="secondary" size="small" leadingIcon={RiHeartLine}>
                          Browse new
                        </Button>
                      }
                    />
                  </li>
                </ul>
              </Shop>
            </FxTile>
            <FxTile n={45} name="Skeleton · real heights" motion="Static" className="xl:col-span-3">
              <ShopX>
                <EdgeSkeleton />
              </ShopX>
            </FxTile>
            <FxTile n={46} name="Sold out, still sells" motion="Static" className="xl:col-span-3">
              <ShopX>
                <EdgeSoldOut product={s.thermos} />
              </ShopX>
            </FxTile>
            <FxTile n={47} name="Draft · no photo" motion="Static" className="xl:col-span-3">
              <ShopX>
                <EdgePartial product={s.mortar} />
              </ShopX>
            </FxTile>
            <FxTile n={48} name="Empty filter" motion="Static" className="xl:col-span-3">
              <ShopX>
                <EdgeEmpty />
              </ShopX>
            </FxTile>
          </div>
        </FxSection>
      </div>

      {count > 0 ? (
        <div className="shop-sticky-cart">
          <span key={count} className="fx-cart-bump flex size-9 items-center justify-center rounded-full bg-background-secondary-default text-foreground-icon-secondary">
            <RiShoppingBagLine className="size-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-caption-2-medium text-text-tertiary">
              {count} item{count === 1 ? "" : "s"}
            </span>
            <span className="text-body-2-semibold tabular-nums text-text-primary">{money(total)}</span>
          </span>
          <Button variant="primary" size="small">
            Checkout
          </Button>
        </div>
      ) : null}
    </GalleryShell>
  );
}
