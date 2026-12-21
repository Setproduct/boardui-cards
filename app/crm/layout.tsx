import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";

export const metadata = categoryMetadata("crm");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="crm">{children}</CategoryLayout>;
}
