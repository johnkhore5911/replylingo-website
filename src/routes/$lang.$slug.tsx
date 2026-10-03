import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocalizedGuide } from "../components/site/LocalizedGuide";
import { getLanguage, getPage, hreflangLinks, localizedPath } from "../content/i18n";
import { absoluteUrl } from "../lib/site";

export const Route = createFileRoute("/$lang/$slug")({
  loader: ({ params }) => {
    const language = getLanguage(params.lang);
    const page = getPage(params.lang, params.slug);
    if (!language || !page) throw notFound();
    return { lang: language.lang, dir: language.dir, slug: page.slug };
  },
  head: ({ params }) => {
    const language = getLanguage(params.lang);
    const page = getPage(params.lang, params.slug);
    if (!language || !page) return {};
    const url = absoluteUrl(localizedPath(language.lang, page.slug));
    return {
      meta: [
        { title: page.title },
        { name: "description", content: page.description },
        { property: "og:title", content: page.title },
        { property: "og:description", content: page.description },
        { property: "og:url", content: url },
        { property: "og:locale", content: language.ogLocale },
      ],
      links: [{ rel: "canonical", href: url }, ...hreflangLinks(absoluteUrl, language, page)],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: language.locale,
            mainEntity: page.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: language.ui.breadcrumbHome,
                item: absoluteUrl(localizedPath(language.lang)),
              },
              { "@type": "ListItem", position: 2, name: page.h1, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: LocalizedGuidePage,
});

function LocalizedGuidePage() {
  const { lang, slug } = Route.useParams();
  const language = getLanguage(lang)!;
  const page = getPage(lang, slug)!;
  return <LocalizedGuide language={language} page={page} />;
}
