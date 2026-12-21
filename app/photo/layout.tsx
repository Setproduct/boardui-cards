import type { ReactNode } from "react";
import { CategoryLayout } from "@/components/foundations/seo/category-layout";
import { categoryMetadata } from "@/utils/site";

import "@/styles/fx.css";
import "@/styles/lifestyle.css";
import "@/styles/photo.css";

export const metadata = categoryMetadata("photo");

export default function Layout({ children }: { children: ReactNode }) {
  return <CategoryLayout id="photo">{children}</CategoryLayout>;
}
