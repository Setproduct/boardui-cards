import type { ReactNode } from "react";
import { CATEGORIES, formatsFor } from "@/components/application/gallery/site-config";
import { SHOWCASE, shotSrc } from "@/components/application/gallery/showcase";
import { JsonLd } from "@/components/foundations/seo/json-ld";
import { SITE_NAME, SITE_URL, categorySeo } from "@/utils/site";

/**
 * Server wrapper for a category route: CollectionPage + ItemList of the
 * page's card families, BreadcrumbList, and the card shots as ImageObjects
 * so image search can read what each card is.
 */
export function CategoryLayout({ id, children }: { id: string; children: ReactNode }) {
  const category = CATEGORIES.find((c) => c.id === id)!;
  const seo = categorySeo(id);
  const url = `${SITE_URL}${category.href}`;
  const families = formatsFor(id);
  const shots = SHOWCASE[id] ?? [];

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: seo.title,
        description: seo.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: families.length,
          itemListElement: families.map((family, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${family.label} — ${category.label} cards`,
            url: `${url}#${family.id}`,
          })),
        },
        image: shots.slice(0, 12).map((shot) => ({
          "@type": "ImageObject",
          contentUrl: `${SITE_URL}${shotSrc(id, shot.n, "light")}`,
          name: `${shot.name.split(" · ")[0]} — ${category.label} card UI design`,
          width: shot.w,
          height: shot.h,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: `${category.label} cards`, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={data} />
      {children}
    </>
  );
}
