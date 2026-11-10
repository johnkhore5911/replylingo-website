import { es } from "./es";
import { fr } from "./fr";
import { de } from "./de";
import { it } from "./it";
import { nl } from "./nl";
import { pt } from "./pt";
import { tr } from "./tr";
import { pl } from "./pl";
import { ar } from "./ar";
import { ru } from "./ru";
import { uk } from "./uk";
import { ja } from "./batch8/ja";
import { ko } from "./batch8/ko";
import { id } from "./batch8/id";
import { hi } from "./batch8/hi";
import { zh } from "./batch8/zh";
import { bn } from "./batch8/bn";
import { fa } from "./batch8/fa";
import { ur } from "./batch8/ur";
import type { LocalizedLanguage, LocalizedPage } from "./types";

export type { LocalizedLanguage, LocalizedPage } from "./types";

// To add a language: create ./<lang>.ts, add it here and to LANGUAGE_LINKS in
// ./codes.ts, then run `npm run seo:sync` (sitemap + llms.txt) and
// `npm run seo:check`. To remove one, undo those steps.
export const LANGUAGES: LocalizedLanguage[] = [es, fr, de, it, nl, pt, tr, pl, ar, ru, uk, ja, ko, id, hi, zh, bn, fa, ur];

export function getLanguage(lang: string): LocalizedLanguage | undefined {
  return LANGUAGES.find((l) => l.lang === lang);
}

export function getPage(lang: string, slug: string): LocalizedPage | undefined {
  return getLanguage(lang)?.pages.find((p) => p.slug === slug);
}

export function localizedPath(lang: string, slug?: string): string {
  return slug ? `/${lang}/${slug}` : `/${lang}`;
}

type Alternate = { rel: "alternate"; hrefLang: string; href: string };

// Every language version of the English page at `enPath` ("/" = home/hub).
function siblings(enPath: string): { locale: string; path: string }[] {
  const out: { locale: string; path: string }[] = [];
  for (const language of LANGUAGES) {
    if (enPath === "/") {
      out.push({ locale: language.locale, path: localizedPath(language.lang) });
      continue;
    }
    const page = language.pages.find((p) => p.enPath === enPath);
    if (page) out.push({ locale: language.locale, path: localizedPath(language.lang, page.slug) });
  }
  return out;
}

// Full reciprocal hreflang set for an English page and all of its localized
// equivalents: itself in English, every localized sibling, and x-default (English).
// English pages and localized pages both use this, so the sets are identical and
// therefore reciprocal by construction. Only existing pages are ever referenced.
export function hreflangSet(absoluteUrl: (p: string) => string, enPath: string): Alternate[] {
  return [
    { rel: "alternate", hrefLang: "en", href: absoluteUrl(enPath) },
    ...siblings(enPath).map((s) => ({
      rel: "alternate" as const,
      hrefLang: s.locale,
      href: absoluteUrl(s.path),
    })),
    { rel: "alternate", hrefLang: "x-default", href: absoluteUrl(enPath) },
  ];
}

// Used by localized routes. `page` omitted = the language hub (equivalent to "/").
export function hreflangLinks(
  absoluteUrl: (p: string) => string,
  _language: LocalizedLanguage,
  page?: LocalizedPage,
): Alternate[] {
  if (page && !page.enPath) {
    return [
      {
        rel: "alternate",
        hrefLang: _language.locale,
        href: absoluteUrl(localizedPath(_language.lang, page.slug)),
      },
    ];
  }
  return hreflangSet(absoluteUrl, page ? page.enPath! : "/");
}
