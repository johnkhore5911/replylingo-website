// Lightweight list of the languages the privacy policy is available in (everything but English,
// which is /privacy itself). Kept separate from the translated text (./docs.ts) so the English page
// and the footer do not pull 20 translations into their bundle. Matches the app's 20 interface
// languages plus Ukrainian.
export type PrivacyLang = {
  lang: string; // URL prefix: /<lang>/privacy
  locale: string; // BCP 47 for hreflang / <html lang>
  ogLocale: string;
  dir: "ltr" | "rtl";
  name: string; // native name for the dropdown
};

export const PRIVACY_LANGS: PrivacyLang[] = [
  { lang: "ar", locale: "ar", ogLocale: "ar_AR", dir: "rtl", name: "العربية" },
  { lang: "bn", locale: "bn", ogLocale: "bn_BD", dir: "ltr", name: "বাংলা" },
  { lang: "de", locale: "de", ogLocale: "de_DE", dir: "ltr", name: "Deutsch" },
  { lang: "es", locale: "es", ogLocale: "es_ES", dir: "ltr", name: "Español" },
  { lang: "fa", locale: "fa", ogLocale: "fa_IR", dir: "rtl", name: "فارسی" },
  { lang: "fr", locale: "fr", ogLocale: "fr_FR", dir: "ltr", name: "Français" },
  { lang: "hi", locale: "hi", ogLocale: "hi_IN", dir: "ltr", name: "हिन्दी" },
  { lang: "id", locale: "id", ogLocale: "id_ID", dir: "ltr", name: "Bahasa Indonesia" },
  { lang: "it", locale: "it", ogLocale: "it_IT", dir: "ltr", name: "Italiano" },
  { lang: "ja", locale: "ja", ogLocale: "ja_JP", dir: "ltr", name: "日本語" },
  { lang: "ko", locale: "ko", ogLocale: "ko_KR", dir: "ltr", name: "한국어" },
  { lang: "nl", locale: "nl", ogLocale: "nl_NL", dir: "ltr", name: "Nederlands" },
  { lang: "pa", locale: "pa", ogLocale: "pa_IN", dir: "ltr", name: "ਪੰਜਾਬੀ" },
  { lang: "pl", locale: "pl", ogLocale: "pl_PL", dir: "ltr", name: "Polski" },
  { lang: "pt", locale: "pt-BR", ogLocale: "pt_BR", dir: "ltr", name: "Português" },
  { lang: "ru", locale: "ru", ogLocale: "ru_RU", dir: "ltr", name: "Русский" },
  { lang: "tr", locale: "tr", ogLocale: "tr_TR", dir: "ltr", name: "Türkçe" },
  { lang: "uk", locale: "uk", ogLocale: "uk_UA", dir: "ltr", name: "Українська" },
  { lang: "ur", locale: "ur", ogLocale: "ur_PK", dir: "rtl", name: "اردو" },
  { lang: "zh", locale: "zh", ogLocale: "zh_CN", dir: "ltr", name: "中文" },
];

export const PRIVACY_STORAGE_KEY = "rl_privacy_lang";

export const privacyPath = (lang?: string): string => (lang && lang !== "en" ? `/${lang}/privacy` : "/privacy");

export function getPrivacyLang(lang: string): PrivacyLang | undefined {
  return PRIVACY_LANGS.find((l) => l.lang === lang);
}

type Alternate = { rel: "alternate"; hrefLang: string; href: string };

// One reciprocal hreflang cluster: English /privacy, every translation, x-default = English.
// The English page and every translated page emit exactly this set.
export function privacyHreflang(absoluteUrl: (p: string) => string): Alternate[] {
  return [
    { rel: "alternate", hrefLang: "en", href: absoluteUrl("/privacy") },
    ...PRIVACY_LANGS.map((l) => ({ rel: "alternate" as const, hrefLang: l.locale, href: absoluteUrl(privacyPath(l.lang)) })),
    { rel: "alternate", hrefLang: "x-default", href: absoluteUrl("/privacy") },
  ];
}

// Maps the browser's preferred language to a translation, or null to stay on English.
// Only the FIRST preferred language counts: someone whose first choice is English stays on English.
export function pickPrivacyLang(preferred: readonly string[] | undefined): string | null {
  const first = (preferred?.[0] ?? "").toLowerCase();
  if (!first) return null;
  const primary = first.split("-")[0] ?? "";
  return PRIVACY_LANGS.some((l) => l.lang === primary) ? primary : null;
}
