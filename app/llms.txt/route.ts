import { SHIPPED_CATEGORIES, SHIPPED_FORMATS } from "@/components/application/gallery/site-config";
import { ALL_FAMILIES, familyTitle } from "@/utils/families";
import { HOME_DESCRIPTION, SITE_NAME, SITE_URL, categorySeo } from "@/utils/site";

export const dynamic = "force-static";

/**
 * /llms.txt (llmstxt.org): a Markdown map of the site for AI agents, built
 * from the same data as the sitemap so it never drifts. Plain facts only.
 */
export function GET() {
  const categories = SHIPPED_CATEGORIES.filter((c) => c.href);
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${HOME_DESCRIPTION}`,
    "",
    `${SHIPPED_FORMATS} card components across ${categories.length - 1} app categories, plus an interactive guide to card UI design. Every card is a React component on semantic tokens, MIT licensed.`,
    "",
    "## Guide and categories",
    "",
    `- [${SITE_NAME}](${SITE_URL}/): ${HOME_DESCRIPTION}`,
    ...categories.map((c) => {
      const seo = categorySeo(c.id);
      return `- [${seo?.title ?? c.label}](${SITE_URL}${c.href}): ${seo?.description ?? c.blurb}`;
    }),
    "",
    "## Card families",
    "",
    ...ALL_FAMILIES.map((entry) => `- [${familyTitle(entry)}](${SITE_URL}${entry.path}): ${entry.family.note}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
