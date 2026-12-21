import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/ent.css";

export const metadata = categoryMetadata("entertainment");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="entertainment">{children}</CategoryLayout>;
}
