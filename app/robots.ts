import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/site";

// No `Host:` line: it is a retired Yandex-only directive that Google ignores,
// and Next writes it with the scheme, which is invalid for it anyway.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
