import { GITHUB_URL } from "@/components/application/gallery/site-config";

/**
 * Every outward link the footer carries, in one place.
 *
 * Paths and labels are taken from the live setproduct.com (checked 2026-12-18):
 * a tech publication for founders and builders — blog, UI guides, design kits
 * and free resources. Nothing on the site calls Setproduct a studio.
 *
 * Outward links carry UTM tags so setproduct.com's analytics show which
 * placement on card-ui.com sends traffic, and they are plain `rel="noopener"`
 * links (no `nofollow`): the two sites are meant to vouch for each other.
 */
export const SETPRODUCT_URL = "https://www.setproduct.com";

export const YEAR = 2026;

export function sp(path: string, campaign = "footer") {
  const url = new URL(path, SETPRODUCT_URL);
  url.searchParams.set("utm_source", "card-ui.com");
  url.searchParams.set("utm_medium", "footer");
  url.searchParams.set("utm_campaign", campaign);
  return url.toString();
}

export type FooterLink = { label: string; href: string; external?: boolean };

/**
 * The four doors into setproduct.com — labels only, no blurbs. The footer's
 * single job is to send people there; every extra line works against that.
 */
export const SETPRODUCT_SECTIONS: FooterLink[] = [
  { label: "Blog", href: sp("/blog"), external: true },
  { label: "UI guides", href: sp("/ui-guides"), external: true },
  { label: "Design kits", href: sp("/all"), external: true },
  { label: "Free resources", href: sp("/freebies"), external: true },
];

/** This side of the exchange: the gallery's own two entries. */
export const CARD_UI_LINKS: FooterLink[] = [
  { label: "All card sets", href: "/" },
  { label: "Fundamentals", href: "/cards" },
  ...(GITHUB_URL ? [{ label: "GitHub", href: GITHUB_URL, external: true }] : []),
];

/** Privacy only: every other legal link reads as a dead end from a gallery. */
export const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy", href: sp("/legal/privacy-policy"), external: true },
];
