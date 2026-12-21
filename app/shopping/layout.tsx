import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/shop.css";
import "@/styles/shopping.css";

export const metadata = categoryMetadata("shopping");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="shopping">{children}</CategoryLayout>;
}
