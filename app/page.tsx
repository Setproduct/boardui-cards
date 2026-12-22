import type { ReactNode } from "react";
import Link from "next/link";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiPushpin2Fill } from "@/components/foundations/icons/remix/RiPushpin2Fill";

import { ButtonLink } from "@/components/base/buttons/button";
import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { HeroScene } from "@/components/application/gallery/hero-scene";
import { ShowcaseSlider } from "@/components/application/gallery/showcase-slider";
import { SHOWCASE, shotSrc } from "@/components/application/gallery/showcase";
import {
  BOARDUI_PRO_URL,
  PINNED_CATEGORIES,
  PLANNED_A_Z,
  PLANNED_FORMATS,
  SHIPPED_A_Z,
  SHIPPED_FORMATS,
  type GalleryCategory,
  GITHUB_URL,
} from "@/components/application/gallery/site-config";
import { CHAPTERS } from "@/components/application/guide/guide-content";
import { ShowcaseFan, ShowcaseMore } from "@/components/application/gallery/showcase-more";
import { Img } from "@/components/foundations/image/img";
import { cx } from "@/utils/cx";
import { JsonLd } from "@/components/foundations/seo/json-ld";
import { HOME_DESCRIPTION, SITE_NAME, SITE_URL } from "@/utils/site";
import "@/styles/hero-scene.css";

/**
 * The gallery's front page — the "showcase".
 *
 * Pinned entries come first, then every shipped set A to Z, each as one row:
 * name, blurb and count on the start side, a slider of real cards from the set
 * on the end side. The cards are screenshots of the live components in both
 * themes (scripts/shoot-home.mjs), so the page stays a server component and
 * ships only the slider's scrolling as JavaScript.
 */
const CARD_SETS = SHIPPED_A_Z.filter((category) => (category.unit ?? "cards") === "cards");
const SLIDE_H = 288; // px; every shot is shown at this height, width follows its ratio

const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: HOME_DESCRIPTION,
      inLanguage: "en-US",
      publisher: { "@type": "Organization", name: "Setproduct", url: "https://www.setproduct.com" },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": `${SITE_URL}/#code`,
      name: SITE_NAME,
      description: `${SHIPPED_FORMATS} open-source UI card components for React and Tailwind CSS, with light and dark themes.`,
      codeRepository: GITHUB_URL,
      license: "https://opensource.org/licenses/MIT",
      programmingLanguage: ["TypeScript", "React", "Tailwind CSS"],
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "CollectionPage",
      url: `${SITE_URL}/`,
      name: "Card design inspiration",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: CARD_SETS.length,
        itemListElement: CARD_SETS.map((category, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${category.label} card designs`,
          url: `${SITE_URL}${category.href}`,
        })),
      },
    },
  ],
};

export default function IndexPage() {
  return (
    <GalleryShell>
      <JsonLd data={WEBSITE_LD} />
      <section className="border-b border-border-button-default">
        <div className="mx-auto flex max-w-[88rem] items-center gap-8 px-4 py-12 sm:px-6 md:py-16">
          <div className="flex flex-col gap-6 xl:w-[42rem] xl:shrink-0">
            <div className="flex flex-col gap-3">
              <p className="text-caption-1-semibold text-text-tertiary uppercase">Card design inspiration</p>
              <h1 className="max-w-[20ch] text-large-title-semibold text-balance text-text-primary">
                {SHIPPED_FORMATS} UI card examples across {CARD_SETS.length} kinds of app.
              </h1>
              <p className="max-w-[60ch] text-body-regular text-pretty text-text-secondary">
                Browse card UI design for ecommerce, dashboards, finance, fitness, travel and more. Every card is a
                real React component on semantic tokens: open a set, take the card, ship it in dark mode without a
                single override.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <ButtonLink href={PINNED_CATEGORIES[0]?.href ?? CARD_SETS[0].href} trailingIcon={RiArrowRightLine}>
                Start with the fundamentals
              </ButtonLink>
              <ButtonLink
                href={BOARDUI_PRO_URL}
                variant="secondary"
                target="_blank"
                rel="noreferrer"
                trailingIcon={RiArrowRightUpLine}
              >
                Get BoardUI Pro
              </ButtonLink>
            </div>
          </div>
          {/* The negative margin lets the scene use the hero's own padding, so the hero does not grow. */}
          <div className="hs-frame -my-10 hidden min-w-0 flex-1 xl:block">
            <div className="mx-auto max-w-[34rem]">
              <HeroScene />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[88rem] px-4 pt-6 pb-16 sm:px-6">
        {PINNED_CATEGORIES.map((category) => (
          <PinnedRow key={category.id} category={category} />
        ))}

        <div className="mt-10 flex items-baseline justify-between border-b border-separator-border pb-3">
          <h2 className="text-headline-semibold text-text-primary">Card designs by app category</h2>
          <span className="text-caption-1-medium text-text-tertiary">A–Z · {CARD_SETS.length} sets</span>
        </div>

        <ul role="list" className="flex flex-col">
          {CARD_SETS.map((category, index) => (
            <li key={category.id} className="border-b border-separator-border last:border-b-0">
              <ShowcaseRow category={category} eager={index === 0} />
            </li>
          ))}
        </ul>

        <p className="mt-8 text-body-2-regular text-text-tertiary">
          Coming next: {PLANNED_A_Z.map((c) => c.label).join(", ")} — {PLANNED_FORMATS} more cards.
        </p>
      </section>
    </GalleryShell>
  );
}

/** Start column shared by every row: icon, name, blurb, the big number. */
function RowHead({
  category,
  unit,
  eyebrow,
}: {
  category: GalleryCategory;
  unit: string;
  eyebrow?: ReactNode;
}) {
  const Icon = category.icon;
  return (
    <Link
      href={category.href!}
      className="group/head flex flex-col gap-2 self-center rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
    >
      {eyebrow}
      <span className="flex items-center gap-2 text-foreground-icon-secondary">
        <Icon className="size-5" aria-hidden />
        <span className="text-headline-semibold text-text-primary">{category.label}</span>
      </span>
      <span className="line-clamp-2 text-body-2-regular text-text-tertiary">{category.blurb}</span>
      <span className="flex items-baseline gap-2">
        <span className="text-title-1-semibold text-text-primary tabular-nums">{category.count}</span>
        <span className="text-body-2-regular text-text-tertiary">{unit}</span>
        <span className="ms-auto inline-flex items-center gap-1 text-body-2-medium text-text-tertiary transition-colors group-hover/head:text-accent-600">
          Open
          <RiArrowRightLine
            className="size-4 transition-transform duration-200 ease-out group-hover/head:translate-x-0.5 rtl:-scale-x-100"
            aria-hidden
          />
        </span>
      </span>
    </Link>
  );
}

const ROW = "grid grid-cols-1 gap-5 py-7 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-8";

/** `eager`: the first row sits near the fold on desktop, so its first shots load without waiting for layout. */
function ShowcaseRow({ category, eager = false }: { category: GalleryCategory; eager?: boolean }) {
  const shots = SHOWCASE[category.id] ?? [];

  return (
    <div className={ROW}>
      <RowHead category={category} unit="cards" />
      <div className="-me-4 sm:-me-6">
        <ShowcaseSlider label={`${category.label} cards`}>
          {shots.map((shot, index) => {
            const loading = eager && index < 3 ? "eager" : "lazy";
            const width = Math.round((SLIDE_H * shot.w) / shot.h);
            const name = shot.name.split(" · ")[0] || `Card ${shot.n}`;
            const alt = `${name} — ${category.label} card UI design`;
            return (
              <Link
                key={shot.n}
                href={`${category.href}#${shot.section}`}
                className="group/slide flex shrink-0 snap-start flex-col gap-2 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                style={{ width }}
              >
                <span
                  className="relative block overflow-hidden rounded-3xl transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/slide:-translate-y-0.5 group-hover/slide:shadow-md"
                  style={{ height: SLIDE_H }}
                >
                  {/* Both themes ship; CSS picks one, so the toggle never waits on a fetch. */}
                  <Img
                    src={shotSrc(category.id, shot.n, "light")}
                    alt={alt}
                    width={shot.w}
                    height={shot.h}
                    sizes={`${width}px`}
                    loading={loading}
                    fetchPriority={eager && index === 0 ? "high" : undefined}
                    decoding="async"
                    className="size-full object-cover dark:hidden"
                  />
                  <Img
                    src={shotSrc(category.id, shot.n, "dark")}
                    alt={`${alt}, dark mode`}
                    width={shot.w}
                    height={shot.h}
                    sizes={`${width}px`}
                    loading="lazy"
                    decoding="async"
                    className="hidden size-full object-cover dark:block"
                  />
                </span>
                <span className="flex items-center gap-2 px-1 text-caption-1-medium text-text-tertiary">
                  <span className="text-text-secondary tabular-nums">{String(shot.n).padStart(2, "0")}</span>
                  <span className="truncate">{name}</span>
                </span>
              </Link>
            );
          })}
          <ShowcaseMore
            href={category.href!}
            eyebrow={`${category.count} cards`}
            title={`Open ${category.label}`}
            detail={`Every card in ${category.label}`}
            height={SLIDE_H}
            preview={
              <ShowcaseFan
                thumbs={shots.slice(0, 3).map((shot) => ({
                  light: shotSrc(category.id, shot.n, "light"),
                  dark: shotSrc(category.id, shot.n, "dark"),
                }))}
              />
            }
          />
        </ShowcaseSlider>
      </div>
    </div>
  );
}

/**
 * A pinned entry. It keeps the row's anatomy so it still reads as part of the
 * list, but sits on its own tinted surface with a pin label — held above the
 * A–Z order rather than sorted into it. Fundamentals has no card shots, so its
 * slider shows the chapters themselves as text slides.
 */
function PinnedRow({ category }: { category: GalleryCategory }) {
  return (
    <div className="relative rounded-3xl border border-border-button-default bg-background-secondary-default px-5 sm:px-6">
      <div className={cx(ROW, "md:grid-cols-[calc(17rem-1.5rem)_minmax(0,1fr)]")}>
        <RowHead
          category={category}
          unit="chapters"
          eyebrow={
            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-background-primary-default py-0.5 ps-1.5 pe-2 text-caption-1-semibold text-text-secondary shadow-xs ring-1 ring-border-button-default">
              <RiPushpin2Fill className="size-3.5 rotate-45 text-accent-500" aria-hidden />
              Pinned
            </span>
          }
        />
        <div className="-me-5 sm:-me-6">
          <ShowcaseSlider label={`${category.label} chapters`} surface="secondary">
            {CHAPTERS.map((chapter, index) => (
              <Link
                key={chapter.id}
                href={`${category.href}#${chapter.id}`}
                className={cx(
                  "group/slide flex w-56 shrink-0 snap-start flex-col justify-between gap-6 rounded-3xl border border-border-button-default bg-background-primary-default p-4 outline-none",
                  "transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md",
                  "focus-visible:ring-2 focus-visible:ring-border-focus-ring",
                )}
                style={{ height: SLIDE_H / 2 }}
              >
                <span className="text-caption-1-semibold text-text-tertiary tabular-nums">
                  Chapter {String(index + 1).padStart(2, "0")}
                </span>
                <span className="line-clamp-3 text-body-semibold text-pretty text-text-primary">{chapter.title}</span>
              </Link>
            ))}
            <ShowcaseMore
              href={category.href!}
              eyebrow="Guide"
              title="Read the guide"
              detail="Start to finish"
              height={SLIDE_H / 2}
              preview={<span aria-hidden className="block size-full" />}
            />
          </ShowcaseSlider>
        </div>
      </div>
    </div>
  );
}
