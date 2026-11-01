import { Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero, Prose, Section, Bullets } from "./PageShell";
import { DataTable, NumberedSteps } from "./GuideTemplate";
import { Reveal } from "./Reveal";
import { DownloadButtons } from "./DownloadButtons";
import type { LocalizedLanguage, LocalizedPage } from "@/content/i18n";

export function LocalizedGuide({
  language,
  page,
}: {
  language: LocalizedLanguage;
  page: LocalizedPage;
}) {
  const { ui } = language;
  const related = page.related
    .map((slug) => language.pages.find((p) => p.slug === slug))
    .filter((p): p is LocalizedPage => Boolean(p));

  return (
    <>
      <PageHero eyebrow={ui.guideEyebrow} title={page.h1} subtitle={page.subtitle} />

      <Prose>
        {page.lastUpdated ? (
          <p className="mb-6 text-center text-sm text-muted-foreground">
            {page.lastUpdated}
            {page.note ? (
              <>
                <br />
                {page.note}
              </>
            ) : null}
          </p>
        ) : null}

        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons labels={{ appStore: ui.appStore, googlePlay: ui.googlePlay }} />
        </Reveal>

        {page.sections.map((s, i) => (
          <Section key={s.title} title={s.title} delay={i === 0 ? 0 : 0.04}>
            {s.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.bullets && s.numbered ? <NumberedSteps items={s.bullets} /> : null}
            {s.bullets && !s.numbered ? <Bullets items={s.bullets} /> : null}
            {s.screenshots ? (
              <div className="my-6 flex flex-wrap justify-center gap-5">
                {s.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="surface-card w-full max-w-[14.5rem] overflow-hidden p-3"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full rounded-[1.2rem]"
                    />
                    {shot.caption ? (
                      <figcaption className="px-1 pt-3 pb-1 text-center text-sm text-muted-foreground">
                        {shot.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            ) : null}
            {s.table ? <DataTable t={s.table} /> : null}
            {s.links ? (
              <ul className="space-y-2">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="font-medium text-primary underline"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </Section>
        ))}

        <Reveal className="mt-8 mb-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{ui.faqHeading}</h2>
        </Reveal>
        <Reveal className="surface-card px-6 py-2 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {page.faqs.map((faq, i) => (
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

        {related.length > 0 ? (
          <Reveal className="mt-4 flex flex-col items-center gap-1 text-center text-sm text-muted-foreground">
            <span>{ui.relatedHeading}</span>
            <span className="flex flex-wrap justify-center gap-x-4 gap-y-1">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to="/$lang/$slug"
                  params={{ lang: language.lang, slug: p.slug }}
                  className="font-medium text-primary underline"
                >
                  {p.navLabel}
                </Link>
              ))}
              <Link
                to="/$lang"
                params={{ lang: language.lang }}
                className="font-medium text-primary underline"
              >
                {ui.languageName}
              </Link>
            </span>
          </Reveal>
        ) : null}

        {page.enPath ? (
          <Reveal className="mt-4 text-center text-sm text-muted-foreground">
            <a
              href={page.enPath}
              hrefLang="en"
              lang="en"
              className="font-medium text-primary underline"
            >
              {ui.englishVersion}
            </a>
          </Reveal>
        ) : null}

        <Reveal className="surface-card bg-gradient-primary mt-10 flex flex-col items-center gap-4 p-8 text-center text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">{ui.ctaTitle}</h2>
          <p className="max-w-md text-sm text-primary-foreground/90">{ui.ctaSubtitle}</p>
          <DownloadButtons
            labels={{ appStore: ui.appStore, googlePlay: ui.googlePlay }}
            className="[&_a]:bg-white [&_a]:text-primary [&_span]:bg-white/15 [&_span]:text-white"
          />
        </Reveal>
      </Prose>
    </>
  );
}
