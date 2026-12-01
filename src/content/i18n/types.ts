export type LocalizedSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  // Show the bullets as 1, 2, 3… steps.
  numbered?: boolean;
  // Real app screenshots shown under the text (see content/appScreens.ts).
  screenshots?: { src: string; width: number; height: number; alt: string; caption?: string }[];
  // Optional table and links shown after the text (used by the blog-style pages).
  table?: { headers: string[]; rows: string[][]; minWidth?: string };
  // `en`: English path of the page this link points to. At load time `href` is replaced by the
  // same-language equivalent when one exists, otherwise by the English page (see resolveEnLinks).
  links?: { href: string; label: string; external?: boolean; en?: string }[];
};

export type LocalizedFaq = { q: string; a: string };

export type LocalizedPage = {
  slug: string;
  // Path of the equivalent English page, used for hreflang alternates and the
  // "read in English" link. Pages with the same enPath are hreflang siblings.
  // Omit for a page written natively for one language with no English twin
  // (for example Turkish voice messages into German): it gets a self-only
  // hreflang and no "read in English" link.
  enPath?: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  sections: LocalizedSection[];
  faqs: LocalizedFaq[];
  // Slugs of other pages in the same language.
  related: string[];
  // English paths whose same-language equivalents are appended to `related` at load time.
  relatedEn?: string[];
  // Reachable and in the sitemap, but not listed on the language home page.
  unlisted?: boolean;
  // Label used in the hub list and related links.
  navLabel: string;
  // Optional blog-style extras: "Last updated" line, Article/ItemList JSON-LD.
  lastUpdated?: string;
  note?: string;
  published?: string;
  modified?: string;
  itemList?: { name: string; description: string }[];
  // Emits HowTo JSON-LD for step-by-step pages (steps mirror the numbered section).
  howTo?: { name: string; steps: string[] };
};

export type LocalizedUi = {
  guideEyebrow: string;
  breadcrumbHome: string;
  faqHeading: string;
  relatedHeading: string;
  ctaTitle: string;
  ctaSubtitle: string;
  hubTitle: string;
  hubSubtitle: string;
  hubDescription: string;
  hubGuidesHeading: string;
  languageName: string; // native name, e.g. "Português"
  appStore: string;
  googlePlay: string;
  englishVersion: string; // e.g. "Read this guide in English"
};

export type LocalizedLanguage = {
  lang: string; // URL prefix, e.g. "pt"
  locale: string; // BCP 47, e.g. "pt-BR"
  ogLocale: string; // e.g. "pt_BR"
  dir: "ltr" | "rtl";
  ui: LocalizedUi;
  // Extra hub content so the hub is not just a list of links.
  hubSections: LocalizedSection[];
  hubFaqs: LocalizedFaq[];
  pages: LocalizedPage[];
};
