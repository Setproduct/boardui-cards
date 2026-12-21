import Image from "next/image";

import { cx } from "@/utils/cx";

/**
 * The real Setproduct mark: the "setproduct" wordmark with PRODUCT in violet.
 * 137×56 intrinsic, from setproduct.com/images/Vectors-Wrapper_1.svg.
 *
 * Two files, swapped by the root theme class (see `.theme-logo-*` in
 * styles/globals.css): the wordmark is black on light and white on dark, so a
 * single-tone SVG would disappear in one of the themes. Passing our colour
 * through CSS is not possible for an <img>, hence the two assets.
 */
export function SetproductLogo({ className, priority = true }: { className?: string; priority?: boolean }) {
  return (
    <>
      <Image
        src="/brand/setproduct-logo-light.svg"
        alt="Setproduct"
        width={137}
        height={56}
        priority={priority}
        className={cx("theme-logo-light h-9 w-auto shrink-0 self-start", className)}
      />
      <Image
        src="/brand/setproduct-logo-dark.svg"
        alt=""
        aria-hidden
        width={137}
        height={56}
        priority={priority}
        className={cx("theme-logo-dark h-9 w-auto shrink-0 self-start", className)}
      />
    </>
  );
}
