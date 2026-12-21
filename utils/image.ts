import manifest from "./image-manifest.json";

type Size = { w: number; h: number };
const SIZES = manifest as Record<string, Size>;

/** Directories whose photos got 400w + 800w cuts in scripts/build-image-variants.mjs. */
const LARGE = new Set([
  "crm",
  "dashboard",
  "education",
  "entertainment",
  "finance",
  "food",
  "health",
  "lifestyle",
  "maps",
  "music",
  "news",
  "photo",
  "productivity",
  "shopping",
  "social",
  "travel",
  "utilities",
]);
/** Directories whose photos got a single 360w cut. */
const SMALL = new Set(["home", "products"]);

function srcSetFor(src: string, width: number): string | undefined {
  const [dir] = src.slice(1).split("/");
  const steps = LARGE.has(dir) ? [400, 800] : SMALL.has(dir) ? [360] : [];
  // The 800w cut exists whenever the source is wider than 800, even if a large
  // directory happens to hold a narrower photo.
  const urls = steps.filter((w) => w < width).map((w) => `/img${src.replace(/\.\w+$/, `-${w}.webp`)} ${w}w`);
  if (urls.length === 0) return undefined;
  urls.push(`${src} ${width}w`);
  return urls.join(", ");
}

/**
 * `sizes` for a container whose pixel width the layout fixes (the home strip
 * sets every slide to an explicit width). Returns undefined when the width is
 * close to the source, so a single bitmap is fetched without a srcset.
 */
export function fixedSizes(src: string, width: number): string | undefined {
  const size = SIZES[src];
  if (!size || width >= size.w * 0.9) return undefined;
  return `${Math.round(width)}px`;
}

/**
 * `width`/`height` for a local image, plus `srcSet`/`sizes` when the caller
 * names the rendered size and responsive cuts exist for that file.
 * Unknown or remote paths return nothing, so the image keeps its authored attrs.
 */
export function imageSource(
  src: string,
  sizes?: string,
): { width?: number; height?: number; srcSet?: string; sizes?: string } {
  if (!src.startsWith("/")) return {};
  const size = SIZES[src];
  if (!size) return {};
  const set = srcSetFor(src, size.w);
  if (!set || !sizes) return { width: size.w, height: size.h };
  return { width: size.w, height: size.h, srcSet: set, sizes };
}

/** Rendered width of a full-bleed card photo on the widest layout, in `vw`. */
export const CARD_SIZES = "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw";
export const HERO_SIZES = "(min-width: 1280px) 70vw, 100vw";
