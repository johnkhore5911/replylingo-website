// Single source of truth for the deployed origin. www is canonical — the
// domain (registered via Hostinger, deployed on Vercel) is configured so
// replylingo.com redirects to www.replylingo.com; every URL emitted by the
// site (og:image, canonical/og:url, JSON-LD, sitemap.xml) must resolve to
// the www host so there is exactly one canonical form and Google never sees
// the same page under two URLs.
export const SITE_URL = "https://www.replylingo.com";

export function absoluteUrl(pathname: string): string {
  return `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
