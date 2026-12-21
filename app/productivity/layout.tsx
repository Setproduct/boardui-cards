import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/fin.css";
import "@/styles/lifestyle.css";
import "@/styles/photo.css";
import "@/styles/productivity.css";

export const metadata = categoryMetadata("productivity");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="productivity">{children}</CategoryLayout>;
}
