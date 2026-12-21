import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

export const metadata = categoryMetadata("travel");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="travel">{children}</CategoryLayout>;
}
