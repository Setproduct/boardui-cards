import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { cardShotSrc } from "@/components/application/gallery/families";
import { JsonLd } from "@/components/foundations/seo/json-ld";
import { FAMILY_COPY } from "@/utils/family-copy";
import { ALL_FAMILIES, cardName, categoryKindLower, familyDescription, familyTitle, findFamily, ogPath } from "@/utils/families";
import { SITE_NAME, SITE_URL, fitTitle } from "@/utils/site";

type Params = { category: string; family: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return ALL_FAMILIES.map(({ category, path }) => ({ category: category.id, family: path.split("/").pop()! }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, family } = await params;
  const entry = findFamily(category, family);
  if (!entry) return {};
  const title = familyTitle(entry);
  const description = familyDescription(entry);
  const image = ogPath(`${entry.category.id}-${entry.family.slug}`);
  return {
    title: fitTitle(title),
    description,
    alternates: { canonical: entry.path },
    openGraph: { title, description, url: entry.path, type: "website", images: [image] },
    twitter: { title, description, images: [image] },
  };
}

/**
 * One card family as a static, indexable gallery page. The cards are shots of
 * the live components in both themes (scripts/shoot-cards.mjs); every tile
 * links to the live, interactive card on its category page.
 */
export default async function FamilyPage({ params }: { params: Promise<Params> }) {
  const { category: categoryId, family: familySlug } = await params;
  const entry = findFamily(categoryId, familySlug);
  if (!entry) notFound();
  const { category, family, path } = entry;
  const siblings = ALL_FAMILIES.filter((e) => e.category.id === category.id && e.path !== path);
  const liveHref = `${category.href}#${family.section}`;
  const url = `${SITE_URL}${path}`;
  const principles = [...new Set(family.cards.flatMap((c) => c.motion.split(/\s*·\s*/)).filter(Boolean))];
  const kind = categoryKindLower(category);
  const familyCopy = FAMILY_COPY[`${category.id}/${family.slug}`];

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: familyTitle(entry),
        description: familyDescription(entry),
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: family.cards.length,
          itemListElement: family.cards.map((card, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "ImageObject",
              contentUrl: `${SITE_URL}${cardShotSrc(category.id, card.n, "light")}`,
              name: `${cardName(card.name)} — ${category.label} card UI design`,
              width: card.w,
              height: card.h,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: `${category.label} cards`, item: `${SITE_URL}${category.href}` },
          { "@type": "ListItem", position: 3, name: family.title, item: url },
        ],
      },
    ],
  };

  return (
    <GalleryShell>
      <JsonLd data={data} />
      <div className="mx-auto max-w-[88rem] px-4 py-10 sm:px-6 md:py-14">
        <nav aria-label="Breadcrumb" className="text-caption-1-medium text-text-tertiary">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="rounded-sm outline-none hover:text-text-secondary focus-visible:ring-2 focus-visible:ring-border-focus-ring">
                Cards
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={category.href!} className="rounded-sm outline-none hover:text-text-secondary focus-visible:ring-2 focus-visible:ring-border-focus-ring">
                {category.label}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-text-secondary">
              {family.title}
            </li>
          </ol>
        </nav>

        <header className="mt-4 flex flex-col gap-3">
          <h1 className="max-w-[24ch] text-title-1-semibold text-balance text-text-primary sm:text-display-4-semibold">
            {`${family.title}: ${family.cards.length} ${kind} card designs`}
          </h1>
          <p className="max-w-[64ch] text-body-regular text-pretty text-text-secondary">{family.note}</p>
          <Link
            href={liveHref}
            className="inline-flex w-fit items-center gap-1 rounded-md text-body-2-medium text-accent-600 outline-none hover:text-accent-700 focus-visible:ring-2 focus-visible:ring-border-focus-ring"
          >
            Open the live, interactive cards
            <RiArrowRightLine className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </header>

        <ul role="list" className="mt-8 columns-1 gap-6 sm:columns-2 xl:columns-3">
          {family.cards.map((card, index) => {
            const name = cardName(card.name);
            const alt = `${name} — ${category.label} card UI design`;
            return (
              <li key={card.n} className="mb-6 break-inside-avoid">
                <figure className="flex flex-col gap-2.5">
                  <Link
                    href={liveHref}
                    className="block overflow-hidden rounded-3xl border border-border-button-default outline-none transition-shadow duration-200 ease-out hover:shadow-md focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                    aria-label={`${name}, open the live card`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cardShotSrc(category.id, card.n, "light")}
                      alt={alt}
                      width={card.w}
                      height={card.h}
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="block h-auto w-full dark:hidden"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cardShotSrc(category.id, card.n, "dark")}
                      alt={`${alt}, dark mode`}
                      width={card.w}
                      height={card.h}
                      loading="lazy"
                      decoding="async"
                      className="hidden h-auto w-full dark:block"
                    />
                  </Link>
                  <figcaption className="flex items-center gap-2 px-1 text-caption-1-medium text-text-tertiary">
                    <span className="text-text-secondary tabular-nums">{String(card.n).padStart(2, "0")}</span>
                    <span className="truncate">{card.name}</span>
                    {card.motion ? (
                      <span className="ms-auto shrink-0 rounded-full bg-background-secondary-default px-2 py-0.5">{card.motion}</span>
                    ) : null}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        <section aria-labelledby="about-title" className="mt-12 grid gap-8 border-t border-separator-border pt-8 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 id="about-title" className="text-headline-semibold text-text-primary">
              About these {kind} card designs
            </h2>
            {familyCopy ? (
              <p className="max-w-[64ch] text-body-2-regular text-pretty text-text-secondary">{familyCopy}</p>
            ) : null}
            <p className="max-w-[64ch] text-body-2-regular text-pretty text-text-secondary">
              {category.blurb} This set holds {family.cards.length} of the {category.count} {kind} cards in the
              gallery. Each one is a live React component styled with Tailwind CSS on semantic color tokens, so the
              same card renders in light and dark mode without a single override. The shots above are taken from the
              running components; open the live set to hover, click and resize them.
            </p>
            {principles.length > 0 ? (
              <p className="max-w-[64ch] text-body-2-regular text-pretty text-text-secondary">
                Motion in this set follows {principles.length === 1 ? "one animation principle" : `${principles.length} animation principles`}:{" "}
                {principles.join(", ").toLowerCase()}.
              </p>
            ) : null}
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-headline-semibold text-text-primary">Cards in this set</h2>
            <ol className="flex flex-col gap-1.5 text-body-2-regular text-text-secondary">
              {family.cards.map((card) => (
                <li key={card.n} className="flex gap-2">
                  <span className="w-6 shrink-0 text-text-tertiary tabular-nums">{String(card.n).padStart(2, "0")}</span>
                  <span>
                    {cardName(card.name)}
                    {card.motion ? <span className="text-text-tertiary">, {card.motion.toLowerCase()}</span> : null}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="more-title" className="mt-12 border-t border-separator-border pt-8">
          <h2 id="more-title" className="text-headline-semibold text-text-primary">
            More {kind} card designs
          </h2>
          <ul role="list" className="mt-4 flex flex-wrap gap-2">
            {siblings.map((s) => (
              <li key={s.path}>
                <Link
                  href={s.path}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-button-default px-3 py-1.5 text-body-2-medium text-text-secondary outline-none transition-colors hover:border-border-button-hover hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
                >
                  {s.family.title}
                  <span className="text-text-tertiary tabular-nums">{s.family.cards.length}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={category.href!}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-body-2-medium text-accent-600 outline-none hover:text-accent-700 focus-visible:ring-2 focus-visible:ring-border-focus-ring"
              >
                All {category.count} {category.label} cards
                <RiArrowRightUpLine className="size-4" aria-hidden />
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </GalleryShell>
  );
}
