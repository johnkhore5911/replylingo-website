import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocalizedGuide } from "../components/site/LocalizedGuide";
import { getLanguage, getPage, hreflangLinks, localizedPath } from "../content/i18n";
import { absoluteUrl, SITE_URL } from "../lib/site";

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
        { name: "twitter:title", content: page.title },
        { name: "twitter:description", content: page.description },
      ],
      links: [{ rel: "canonical", href: url }, ...hreflangLinks(absoluteUrl, language, page)],
      scripts: [
        ...(page.published
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Article",
                  inLanguage: language.locale,
                  headline: page.h1,
                  description: page.description,
                  datePublished: page.published,
                  dateModified: page.modified ?? page.published,
                  mainEntityOfPage: url,
                  author: { "@type": "Organization", name: "ReplyLingo Team", url: SITE_URL },
                  publisher: {
                    "@type": "Organization",
                    name: "ReplyLingo",
                    logo: { "@type": "ImageObject", url: `${SITE_URL}/play_Store_icon.jpg` },
                  },
                  image: absoluteUrl("/og-image.jpg"),
                }),
              },
            ]
          : []),
        ...(page.itemList
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "ItemList",
                  name: page.h1,
                  inLanguage: language.locale,
                  itemListElement: page.itemList.map((it, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: it.name,
                    description: it.description,
                  })),
                }),
              },
            ]
          : []),
        ...(page.howTo
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "HowTo",
                  name: page.howTo.name,
                  inLanguage: language.locale,
                  description: page.description,
                  step: page.howTo.steps.map((text, i) => ({
                    "@type": "HowToStep",
                    position: i + 1,
                    text,
                  })),
                }),
              },
            ]
          : []),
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
