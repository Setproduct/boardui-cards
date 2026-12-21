import type { ImgHTMLAttributes } from "react";
import { imageSource } from "@/utils/image";

/**
 * Plain `<img>` that fills in `width`/`height` (and optional responsive sources)
 * from the generated image manifest. Use it for local card art so no image
 * ships without dimensions.
 */
export function Img({
  src,
  sizes,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { src: string; sizes?: string }) {
  return <img src={src} {...imageSource(src, sizes)} {...rest} />;
}
