import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

export const metadata = categoryMetadata("lifestyle");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="lifestyle">{children}</CategoryLayout>;
}
