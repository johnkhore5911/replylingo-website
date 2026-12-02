import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { PageHero, Prose, Section, Bullets } from "./PageShell";
import { Reveal } from "./Reveal";
import { PrivacyLanguageSelect } from "./PrivacyLanguageSelect";
import type { PrivacyDoc } from "../../content/privacy/types";

const OPENAI_URL = "https://developers.openai.com/api/docs/guides/your-data";
const GOOGLE_URL = "https://docs.cloud.google.com/text-to-speech/docs/data-logging";
const EMAIL = "support@replylingo.com";
const PHONE_DISPLAY = "+91 9056653906";

export function PrivacyDocument({ doc, lang }: { doc: PrivacyDoc; lang: string }) {
  const t = doc.summary.transparency;
  return (
    <>
      <PageHero eyebrow={doc.updated} title={doc.h1} subtitle={doc.subtitle} />

      <Prose>
        <PrivacyLanguageSelect current={lang} label={doc.languageLabel} />

        <Reveal delay={0.02} className="mb-8 rounded-4xl border border-primary/25 bg-primary/5 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="text-lg font-semibold sm:text-xl">{doc.summary.heading}</h2>
              <ol className="mt-4 space-y-4 text-[0.975rem] leading-relaxed text-muted-foreground">
                {doc.summary.points.map((p, i) => (
                  <li key={i}>
                    <strong className="text-foreground">
                      {i + 1}. {p.lead}
                    </strong>{" "}
                    {p.body}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {t.before}
                <a className="font-medium text-primary underline" href={OPENAI_URL} target="_blank" rel="noopener noreferrer">
                  {t.openaiLink}
                </a>
                {t.between}
                <a className="font-medium text-primary underline" href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">
                  {t.googleLink}
                </a>
                {t.after}
              </p>
            </div>
          </div>
        </Reveal>

        <p className="mb-8 rounded-2xl border border-border bg-card px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          {doc.notice}{" "}
          <Link to="/privacy" className="font-medium text-primary underline">
            {doc.englishLinkLabel}
          </Link>
        </p>

        {doc.sections.map((s, i) => (
          <Section key={s.title} title={`${i + 1}. ${s.title}`} delay={0.04}>
            {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {s.bullets ? <Bullets items={s.bullets} /> : null}
          </Section>
        ))}

        <Section title={doc.contact.heading} delay={0.04}>
          <p className="font-semibold text-foreground">John Khore</p>
          <p>
            {doc.contact.email}{" "}
            <a className="font-medium text-primary underline" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </p>
          <p>
            {doc.contact.phone}{" "}
            <a className="font-medium text-primary underline" href="tel:+919056653906" dir="ltr">
              {PHONE_DISPLAY}
            </a>
          </p>
        </Section>
      </Prose>
    </>
  );
}
