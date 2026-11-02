// Lightweight language list for code that ships on every page (footer links,
// analytics `lang` param) so it does not pull all localized copy into the main
// bundle. Keep in sync with LANGUAGES in ./index.ts — `npm run seo:check`
// fails if they drift.
export const LANGUAGE_LINKS = [
  { lang: "es", locale: "es", name: "Español" },
  { lang: "fr", locale: "fr", name: "Français" },
  { lang: "de", locale: "de", name: "Deutsch" },
  { lang: "it", locale: "it", name: "Italiano" },
  { lang: "nl", locale: "nl", name: "Nederlands" },
  { lang: "pt", locale: "pt-BR", name: "Português" },
  { lang: "tr", locale: "tr", name: "Türkçe" },
  { lang: "pl", locale: "pl", name: "Polski" },
  { lang: "ar", locale: "ar", name: "العربية" },
  { lang: "ru", locale: "ru", name: "Русский" },
  { lang: "uk", locale: "uk", name: "Українська" },
] as const;

export function isLocalizedPrefix(segment: string): boolean {
  return LANGUAGE_LINKS.some((l) => l.lang === segment);
}
