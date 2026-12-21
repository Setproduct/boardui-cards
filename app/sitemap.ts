import type { MetadataRoute } from "next";
import { SHIPPED_CATEGORIES } from "@/components/application/gallery/site-config";
import { cardShotSrc } from "@/components/application/gallery/families";
import { ALL_FAMILIES } from "@/utils/families";
import { SITE_URL } from "@/utils/site";

// No lastmod: stamping every URL with the build time tells crawlers each page
// changed on every deploy, and Google stops trusting a lastmod that is never
// accurate. changefreq and priority are ignored by Google and Bing alike.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    ...SHIPPED_CATEGORIES.filter((c) => c.href).map((c) => ({ url: `${SITE_URL}${c.href}` })),
    ...ALL_FAMILIES.map(({ category, family, path }) => ({
      url: `${SITE_URL}${path}`,
      images: family.cards.map((card) => `${SITE_URL}${cardShotSrc(category.id, card.n, "light")}`),
    })),
  ];
}
