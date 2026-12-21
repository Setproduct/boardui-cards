import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/fin.css";

export const metadata = categoryMetadata("finance");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="finance">{children}</CategoryLayout>;
}
