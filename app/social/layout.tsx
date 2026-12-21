import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/news.css";
import "@/styles/social.css";

export const metadata = categoryMetadata("social");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="social">{children}</CategoryLayout>;
}
