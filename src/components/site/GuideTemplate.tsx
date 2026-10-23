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
import { absoluteUrl, SITE_URL } from "../../lib/site";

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
  // A table shown inside this section (after its text and screenshots).
  table?: Omit<GuideTable, "title">;
  // Links shown as a list at the end of the section: internal (`to`) or external (`href`).
  links?: readonly (
    { to: NonNullable<LinkProps["to"]>; label: string } | { href: string; label: string }
  )[];
};

export type GuideTable = {
  title: string;
  intro?: string;
  // Smallest width before the table scrolls sideways on narrow screens.
  minWidth?: string;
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
  // Shown under the H1, e.g. "Last updated: October 2026".
  lastUpdated?: string;
  // Extra line under lastUpdated (caveats about the data on the page).
  note?: string;
  // ISO dates. When `published` is set the page also emits Article JSON-LD.
  published?: string;
  modified?: string;
  // Emits ItemList JSON-LD for pages that compare several things.
  itemList?: readonly { name: string; description: string }[];
  // Emits HowTo JSON-LD for step-by-step pages. Steps should mirror the numbered
  // list shown on the page.
  howTo?: { name: string; steps: readonly string[] };
};

export function guideHead(c: GuideConfig) {
  return {
    meta: [
      { title: c.title },
      { name: "description", content: c.description },
      { property: "og:title", content: c.title },
      { property: "og:description", content: c.description },
      { property: "og:url", content: absoluteUrl(c.path) },
      { name: "twitter:title", content: c.title },
      { name: "twitter:description", content: c.description },
    ],
    links: [{ rel: "canonical", href: absoluteUrl(c.path) }],
    scripts: [
      ...(c.published
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: c.heading,
                description: c.description,
                datePublished: c.published,
                dateModified: c.modified ?? c.published,
                mainEntityOfPage: absoluteUrl(c.path),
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
      ...(c.itemList
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ItemList",
                name: c.heading,
                itemListElement: c.itemList.map((it, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: it.name,
                  description: it.description,
                })),
              }),
            },
          ]
        : []),
      ...(c.howTo
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "HowTo",
                name: c.howTo.name,
                description: c.description,
                step: c.howTo.steps.map((text, i) => ({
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

export function NumberedSteps({ items }: { items: readonly string[] }) {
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

export function DataTable({ t }: { t: Omit<GuideTable, "title"> }) {
  return (
    <div className="-mx-2 overflow-x-auto px-2">
      <table
        className="w-full border-collapse text-left text-sm"
        style={{ minWidth: t.minWidth ?? "34rem" }}
      >
        <thead>
          <tr className="border-b border-border">
            {t.headers.map((h) => (
              <th key={h} scope="col" className="px-3 py-2.5 font-semibold text-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((row) => (
            <tr key={row[0]} className="border-b border-border/70 align-top">
              {row.map((cell, k) =>
                k === 0 ? (
                  <th key={k} scope="row" className="px-3 py-2.5 font-medium text-foreground">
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
  );
}

export function GuideTemplate({ config: c }: { config: GuideConfig }) {
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.heading} subtitle={c.subtitle} />

      <Prose>
        {c.lastUpdated ? (
          <p className="mb-6 text-center text-sm text-muted-foreground">
            {c.lastUpdated}
            {c.note ? (
              <>
                <br />
                {c.note}
              </>
            ) : null}
          </p>
        ) : null}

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
            {s.table ? (
              <>
                {s.table.intro ? <p>{s.table.intro}</p> : null}
                <DataTable t={s.table} />
              </>
            ) : null}
            {s.links ? (
              <ul className="space-y-2">
                {s.links.map((l) => (
                  <li key={l.label}>
                    {"href" in l ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-primary underline"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link to={l.to} className="font-medium text-primary underline">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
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
            <DataTable t={c.table} />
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
