import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero, Prose, Section, Bullets } from "../components/site/PageShell";
import { Reveal } from "../components/site/Reveal";
import { DownloadButtons } from "../components/site/DownloadButtons";
import { getLanguage, hreflangLinks, localizedPath } from "../content/i18n";
import { absoluteUrl } from "../lib/site";

export const Route = createFileRoute("/$lang/")({
  loader: ({ params }) => {
    const language = getLanguage(params.lang);
    if (!language) throw notFound();
    return { lang: language.lang, dir: language.dir };
  },
  head: ({ params }) => {
    const language = getLanguage(params.lang);
    if (!language) return {};
    const url = absoluteUrl(localizedPath(language.lang));
    return {
      meta: [
        { title: language.ui.hubTitle },
        { name: "description", content: language.ui.hubDescription },
        { property: "og:title", content: language.ui.hubTitle },
        { property: "og:description", content: language.ui.hubDescription },
        { property: "og:url", content: url },
        { property: "og:locale", content: language.ogLocale },
      ],
      links: [{ rel: "canonical", href: url }, ...hreflangLinks(absoluteUrl, language)],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: language.locale,
            mainEntity: language.hubFaqs.map((f) => ({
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
              { "@type": "ListItem", position: 1, name: "ReplyLingo", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: language.ui.languageName, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: LanguageHub,
});

function LanguageHub() {
  const { lang } = Route.useParams();
  const language = getLanguage(lang)!;
  const { ui } = language;
  return (
    <>
      <PageHero title={ui.hubTitle} subtitle={ui.hubSubtitle} />
      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons labels={{ appStore: ui.appStore, googlePlay: ui.googlePlay }} />
        </Reveal>

        {language.hubSections.map((s) => (
          <Section key={s.title} title={s.title}>
            {s.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.bullets ? <Bullets items={s.bullets} /> : null}
          </Section>
        ))}

        <Reveal className="surface-card mb-5 p-6 sm:p-8">
          <h2 className="text-xl font-semibold sm:text-2xl">{ui.hubGuidesHeading}</h2>
          <ul className="mt-4 space-y-3">
            {language.pages.filter((p) => !p.unlisted).map((p) => (
              <li key={p.slug}>
                <Link
                  to="/$lang/$slug"
                  params={{ lang: language.lang, slug: p.slug }}
                  className="font-medium text-primary underline"
                >
                  {p.navLabel}
                </Link>
                <p className="text-sm text-muted-foreground">{p.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-8 mb-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{ui.faqHeading}</h2>
        </Reveal>
        <Reveal className="surface-card px-6 py-2 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {language.hubFaqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`} className="border-border/70">
                <AccordionTrigger className="text-start text-base font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[0.975rem] leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <Reveal className="mt-4 text-center text-sm text-muted-foreground">
          <a href="/" hrefLang="en" lang="en" className="font-medium text-primary underline">
            {ui.englishVersion}
          </a>
        </Reveal>
      </Prose>
    </>
  );
}
