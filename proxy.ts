import { NextResponse, type NextRequest } from "next/server";

/**
 * Only the production host is indexable. Preview URLs and *.vercel.app
 * deployments serve the same pages, so they get X-Robots-Tag: noindex.
 */
const CANONICAL_HOST = (() => {
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (origin) {
    try {
      return new URL(origin).host.toLowerCase();
    } catch {
      /* fall back to the default host */
    }
  }
  return "card-ui.com";
})();

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  if (host !== CANONICAL_HOST) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
