import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/edu.css";

export const metadata = categoryMetadata("education");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="education">{children}</CategoryLayout>;
}
