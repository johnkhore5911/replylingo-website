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
import { BATCH9 } from "./batch9";
import { BATCH10 } from "./batch10";
import { BATCH11 } from "./batch11";
import { BATCH12 } from "./batch12";
import { BATCH13 } from "./batch13";
import { BATCH15 } from "./batch15";
import { BATCH16 } from "./batch16";
import { BATCH17 } from "./batch17";
import { BATCH19 } from "./batch19";
import { BATCH20 } from "./batch20";
import { BATCH21 } from "./batch21";
import { BATCH22 } from "./batch22";
import { BATCH23 } from "./batch23";
import { BATCH24 } from "./batch24";
import { BATCH25 } from "./batch25";
import { BATCH26 } from "./batch26";
import { BATCH28 } from "./batch28";
import { BATCH29 } from "./batch29";
import { BATCH32 } from "./batch32";
import { BATCH33 } from "./batch33";
import { BATCH34 } from "./batch34";
import { BATCH35 } from "./batch35";
import { BATCH36 } from "./batch36";
import { BATCH37 } from "./batch37";
import { BATCH38 } from "./batch38";
import { BATCH39 } from "./batch39";
import { BATCH40 } from "./batch40";
import type { LocalizedLanguage, LocalizedPage } from "./types";

export type { LocalizedLanguage, LocalizedPage } from "./types";

// To add a language: create ./<lang>.ts, add it here and to LANGUAGE_LINKS in
// ./codes.ts, then run `npm run seo:sync` (sitemap + llms.txt) and
// `npm run seo:check`. To remove one, undo those steps.
const BASE_LANGUAGES: LocalizedLanguage[] = [es, fr, de, it, nl, pt, tr, pl, ar, ru, uk, ja, ko, id, hi, zh, bn, fa, ur];

// Batch 9 pages are attached here (one file per language in ./batch9), then every `relatedEn` /
// link `en` reference is resolved to the same-language page if it exists, else the English page.
export const LANGUAGES: LocalizedLanguage[] = BASE_LANGUAGES.map((l) => ({
  ...l,
  pages: [
    ...l.pages,
    ...(BATCH9[l.lang] ?? []),
    ...(BATCH10[l.lang] ?? []),
    ...(BATCH11[l.lang] ?? []),
    ...(BATCH12[l.lang] ?? []),
    ...(BATCH13[l.lang] ?? []),
    ...(BATCH15[l.lang] ?? []),
    ...(BATCH16[l.lang] ?? []),
    ...(BATCH17[l.lang] ?? []),
    ...(BATCH19[l.lang] ?? []),
    ...(BATCH20[l.lang] ?? []),
    ...(BATCH21[l.lang] ?? []),
    ...(BATCH22[l.lang] ?? []),
    ...(BATCH23[l.lang] ?? []),
    ...(BATCH24[l.lang] ?? []),
    ...(BATCH25[l.lang] ?? []),
    ...(BATCH26[l.lang] ?? []),
    ...(BATCH28[l.lang] ?? []),
    ...(BATCH29[l.lang] ?? []),
    ...(BATCH32[l.lang] ?? []),
    ...(BATCH33[l.lang] ?? []),
    ...(BATCH34[l.lang] ?? []),
    ...(BATCH35[l.lang] ?? []),
    ...(BATCH36[l.lang] ?? []),
    ...(BATCH37[l.lang] ?? []),
    ...(BATCH38[l.lang] ?? []),
    ...(BATCH39[l.lang] ?? []),
    ...(BATCH40[l.lang] ?? []),
  ],
}));

for (const l of LANGUAGES) {
  const slugFor = (enPath: string) => l.pages.find((p) => p.enPath === enPath)?.slug;
  for (const p of l.pages) {
    if (p.relatedEn) {
      const extra = p.relatedEn.map(slugFor).filter((s): s is string => !!s && s !== p.slug);
      p.related = [...new Set([...p.related, ...extra])];
    }
    for (const s of p.sections)
      for (const link of s.links ?? []) {
        if (!link.en) continue;
        const slug = slugFor(link.en);
        link.href = slug ? `/${l.lang}/${slug}` : link.en;
      }
  }
}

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
