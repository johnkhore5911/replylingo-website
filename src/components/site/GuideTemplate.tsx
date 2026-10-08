import { Link, type LinkProps } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero, Prose, Section, Bullets } from "./PageShell";
import { Reveal } from "./Reveal";
import { DownloadButtons } from "./DownloadButtons";
import { absoluteUrl } from "../../lib/site";

export type GuideShot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type GuideSection = {
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  steps?: readonly { heading: string; items: readonly string[] }[];
  // Show the step lists as 1, 2, 3… instead of bullets.
  numbered?: boolean;
  // One or more real app screenshots shown under this section (see content/appScreens.ts).
  screenshot?: GuideShot | readonly GuideShot[];
};

export type GuideTable = {
  title: string;
  intro?: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export type GuideFaq = { readonly q: string; readonly a: string };

export type GuideConfig = {
  path: string;
  title: string;
  description: string;
  breadcrumb: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  // Direct, self-contained answer shown first — the passage search and AI
  // assistants are most likely to quote.
  shortAnswer: string;
  sections: readonly GuideSection[];
  images: readonly { src: string; alt: string }[];
  table?: GuideTable;
  faqs: readonly GuideFaq[];
  related: readonly { to: NonNullable<LinkProps["to"]>; label: string }[];
  ctaTitle: string;
};

export function guideHead(c: GuideConfig) {
  return {
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:url", content: absoluteUrl(c.path) },
    ],
    links: [{ rel: "canonical", href: absoluteUrl(c.path) }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: c.faqs.map((f) => ({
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
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl("/guides") },
            { "@type": "ListItem", position: 3, name: c.breadcrumb, item: absoluteUrl(c.path) },
          ],
        }),
      },
    ],
  };
}

function NumberedSteps({ items }: { items: readonly string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, i) => (
        <li key={item} className="flex items-start gap-3">
          <span className="bg-gradient-primary mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-semibold text-primary-foreground">
            {i + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function GuideTemplate({ config: c }: { config: GuideConfig }) {
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.heading} subtitle={c.subtitle} />

      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons />
        </Reveal>

        <Section title="The short answer">
          <p>{c.shortAnswer}</p>
        </Section>

        {c.sections.map((s, i) => (
          <Section key={s.title} title={s.title} delay={0.04}>
            {s.paragraphs?.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.steps?.map((st, j) => (
              <div key={st.heading}>
                <h3 className={`text-lg font-semibold text-foreground ${j > 0 ? "mt-6" : ""}`}>
                  {st.heading}
                </h3>
                {s.numbered ? (
                  <NumberedSteps items={st.items} />
                ) : (
                  <Bullets items={[...st.items]} />
                )}
              </div>
            ))}
            {s.bullets ? <Bullets items={[...s.bullets]} /> : null}
            {s.screenshot ? (
              <div className="my-6 flex flex-wrap justify-center gap-5">
                {([] as GuideShot[]).concat(s.screenshot as GuideShot | GuideShot[]).map((shot) => (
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
            {i === 0 && c.images.length ? (
              <div className="my-8 grid gap-5 sm:grid-cols-2">
                {c.images.map((img) => (
                  <figure key={img.src} className="surface-card overflow-hidden p-3">
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={900}
                      height={1957}
                      loading="lazy"
                      className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
                    />
                  </figure>
                ))}
              </div>
            ) : null}
          </Section>
        ))}

        {c.table ? (
          <Section title={c.table.title} delay={0.04}>
            {c.table.intro ? <p>{c.table.intro}</p> : null}
            <div className="-mx-2 overflow-x-auto px-2">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {c.table.headers.map((h) => (
                      <th key={h} scope="col" className="px-3 py-2.5 font-semibold text-foreground">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.table.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-border/70 align-top">
                      {row.map((cell, k) =>
                        k === 0 ? (
                          <th
                            key={k}
                            scope="row"
                            className="px-3 py-2.5 font-medium text-foreground"
                          >
                            {cell}
                          </th>
                        ) : (
                          <td key={k} className="px-3 py-2.5">
                            {cell}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        ) : null}

        <Section title="Related guides" delay={0.04}>
          <ul className="space-y-2">
            {c.related.map((r) => (
              <li key={r.label}>
                <Link to={r.to} className="font-medium text-primary underline">
                  {r.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/guides" className="font-medium text-primary underline">
                All ReplyLingo guides
              </Link>
            </li>
          </ul>
        </Section>

        <Reveal className="mb-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Frequently Asked Questions</h2>
        </Reveal>
        <Reveal className="surface-card px-6 py-2 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {c.faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`} className="border-border/70">
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[0.975rem] leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <Reveal className="surface-card bg-gradient-primary mt-10 flex flex-col items-center gap-4 p-8 text-center text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">{c.ctaTitle}</h2>
          <p className="max-w-md text-sm text-primary-foreground/90">
            Free to start. No sign-up needed. Continue as a guest.
          </p>
          <DownloadButtons className="[&_a]:bg-white [&_a]:text-primary [&_span]:bg-white/15 [&_span]:text-white" />
        </Reveal>
      </Prose>
    </>
  );
}
