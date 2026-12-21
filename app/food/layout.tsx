import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/ent.css";
import "@/styles/food.css";

export const metadata = categoryMetadata("food");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="food">{children}</CategoryLayout>;
}
