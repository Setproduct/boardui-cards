import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";

import { cx } from "@/utils/cx";
import type { FooterLink } from "@/components/application/footers/footer-links";

const linkFocus = "rounded-md outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring";

/** One footer link. External ones open in a new tab and show a ↗ that nudges on hover. */
export function FooterAnchor({ link, className }: { link: FooterLink; className?: string }) {
  return (
    <a
      href={link.href}
      {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
      className={cx(
        "group/link inline-flex items-center gap-1 text-body-regular text-text-secondary transition-colors duration-150 ease hover:text-text-primary",
        linkFocus,
        className,
      )}
    >
      {link.label}
      {link.external && (
        <RiArrowRightUpLine
          aria-hidden
          className="size-4 text-foreground-icon-tertiary transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        />
      )}
    </a>
  );
}

export { linkFocus };
