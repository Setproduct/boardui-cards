import type { ReactNode } from "react";

import "@/styles/cards.css";
import "@/styles/guide.css";
import { CHAPTERS, FAQ } from "@/components/application/guide/guide-content";
import { JsonLd } from "@/components/foundations/seo/json-ld";
import { SITE_NAME, SITE_URL, SOURCE_ARTICLE, categoryMetadata, categorySeo } from "@/utils/site";

export const metadata = categoryMetadata("fundamentals");

export default function Layout({ children }: { children: ReactNode }) {
  const seo = categorySeo("fundamentals");
  const url = `${SITE_URL}/cards`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: seo.title,
        description: seo.description,
        url,
        image: `${SITE_URL}/og.png`,
        inLanguage: "en-US",
        author: { "@type": "Person", name: SOURCE_ARTICLE.author },
        isBasedOn: {
          "@type": "BlogPosting",
          headline: SOURCE_ARTICLE.title,
          url: SOURCE_ARTICLE.url,
          datePublished: SOURCE_ARTICLE.published,
        },
        publisher: { "@type": "Organization", name: "Setproduct", url: "https://www.setproduct.com" },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        hasPart: CHAPTERS.map((chapter) => ({
          "@type": "WebPageElement",
          name: chapter.title,
          url: `${url}#${chapter.id}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Card UI guide", item: url },
        ],
      },
    ],
  };
  return (
    <>
      <JsonLd data={data} />
      {children}
    </>
  );
}
