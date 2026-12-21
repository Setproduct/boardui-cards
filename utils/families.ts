import { CATEGORIES, type GalleryCategory } from "@/components/application/gallery/site-config";
import { FAMILIES, type Family } from "@/components/application/gallery/families";

/** "Portrait contact · 3:4" -> "Portrait contact": the format suffix is noise in a title. */
export const cardName = (name: string) => name.split(" · ")[0] || name;

export const familyPath = (categoryId: string, slug: string) => `/designs/${categoryId}/${slug}-cards`;

export type FamilyEntry = { category: GalleryCategory; family: Family; path: string };

/** Every family page, in gallery order. */
export const ALL_FAMILIES: FamilyEntry[] = Object.entries(FAMILIES).flatMap(([id, families]) => {
  const category = CATEGORIES.find((c) => c.id === id);
  if (!category) return [];
  return families.map((family) => ({ category, family, path: familyPath(id, family.slug) }));
});

export function findFamily(categoryId: string, familySlug: string) {
  const slug = familySlug.replace(/-cards$/, "");
  return ALL_FAMILIES.find((e) => e.category.id === categoryId && e.family.slug === slug);
}

/**
 * The app kind as it reads in prose: "Food & Drink" -> "Food & Drink", "CRM" ->
 * "CRM". Acronyms and words already capitalised keep their casing.
 */
export function categoryKind(category: GalleryCategory) {
  return category.label.replace(/ & .*/, "");
}

/** The app kind in lowercase prose, but acronyms keep their capitals ("crm" -> "CRM"). */
export function categoryKindLower(category: GalleryCategory) {
  const kind = categoryKind(category);
  return /^[A-Z]{2,}$/.test(kind) ? kind : kind.toLowerCase();
}

/** Search title: the family in the words people use, then the app kind. Kept under ~60 chars. */
export function familyTitle({ category, family }: FamilyEntry) {
  const kind = categoryKind(category);
  const topic = family.title.replace(/^The /, "");
  const Topic = topic.charAt(0).toUpperCase() + topic.slice(1);
  return `${Topic}: ${kind} Card UI Examples`;
}

const DESCRIPTION_MAX = 160;

/** Names as many cards as fit in ~160 characters, so the snippet is never cut mid-word. */
export function familyDescription({ category, family }: FamilyEntry) {
  const n = family.cards.length;
  const kind = categoryKindLower(category);
  const names = family.cards.map((c) => cardName(c.name).toLowerCase());
  for (let take = Math.min(4, names.length); take >= 1; take--) {
    const more = take < names.length ? " and more" : "";
    const text = `${n} ${kind} card designs: ${names.slice(0, take).join(", ")}${more}. Open-source React + Tailwind, light and dark.`;
    if (text.length <= DESCRIPTION_MAX) return text;
  }
  return `${n} ${kind} card designs. Open-source React + Tailwind, light and dark.`;
}

export const ogPath = (key: string) => `/og/${key}.png`;
