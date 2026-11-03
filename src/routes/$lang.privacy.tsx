import { createFileRoute, notFound } from "@tanstack/react-router";
import { PrivacyDocument } from "../components/site/PrivacyDocument";
import { PRIVACY_DOCS } from "../content/privacy/docs";
import { getPrivacyLang, privacyHreflang, privacyPath } from "../content/privacy/langs";
import { absoluteUrl, SITE_URL } from "../lib/site";

// /<lang>/privacy : the privacy policy translated into 20 languages.
// A static "privacy" segment outranks the generic /$lang/$slug route, so this does not touch the
// existing localized guide pages.
export const Route = createFileRoute("/$lang/privacy")({
  loader: ({ params }) => {
    const meta = getPrivacyLang(params.lang);
    if (!meta || !PRIVACY_DOCS[params.lang]) throw notFound();
    return { lang: meta.lang, dir: meta.dir };
  },
  head: ({ params }) => {
    const meta = getPrivacyLang(params.lang);
    const doc = PRIVACY_DOCS[params.lang];
    if (!meta || !doc) return {};
    const url = absoluteUrl(privacyPath(meta.lang));
    return {
      meta: [
        { title: doc.title },
        { name: "description", content: doc.description },
        { property: "og:title", content: doc.title },
        { property: "og:description", content: doc.description },
        { property: "og:url", content: url },
        { property: "og:locale", content: meta.ogLocale },
        { name: "twitter:title", content: doc.title },
        { name: "twitter:description", content: doc.description },
      ],
      links: [{ rel: "canonical", href: url }, ...privacyHreflang(absoluteUrl)],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: doc.h1,
            inLanguage: meta.locale,
            url,
            description: doc.description,
            isPartOf: { "@type": "WebSite", name: "ReplyLingo", url: SITE_URL },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "ReplyLingo", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: doc.h1, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: PrivacyLocalized,
});

function PrivacyLocalized() {
  const { lang } = Route.useParams();
  const doc = PRIVACY_DOCS[lang];
  if (!doc) return null;
  return <PrivacyDocument doc={doc} lang={lang} />;
}
