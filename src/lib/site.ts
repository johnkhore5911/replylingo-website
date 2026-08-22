// Single source of truth for the deployed origin. Update this the moment a
// domain is bought (see the domain recommendation this was set up for:
// replylingo.app, with replylingo.com redirected to it) — everything that
// needs an absolute URL (og:image, canonical/og:url, sitemap.xml) reads
// from here instead of hardcoding the domain in multiple places.
export const SITE_URL = "https://replylingo.app";

export function absoluteUrl(pathname: string): string {
  return `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
