import type { SVGProps } from "react";

export type IconProps = Omit<
  SVGProps<SVGSVGElement>,
  "color" | "size" | "width" | "height" | "fill" | "viewBox"
> & {
  color?: string;
  size?: number | string;
  children?: never;
};
