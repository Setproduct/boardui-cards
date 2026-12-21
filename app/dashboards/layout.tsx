import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/fin.css";
import "@/styles/dashboard.css";

export const metadata = categoryMetadata("dashboard");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="dashboard">{children}</CategoryLayout>;
}
