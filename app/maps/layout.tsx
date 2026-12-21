import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/fin.css";
import "@/styles/lifestyle.css";
import "@/styles/maps.css";

export const metadata = categoryMetadata("maps");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="maps">{children}</CategoryLayout>;
}
