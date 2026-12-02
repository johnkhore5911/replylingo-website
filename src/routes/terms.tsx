import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Prose, Section, Bullets } from "../components/site/PageShell";
import { absoluteUrl } from "../lib/site";

const title = "Terms of Service — ReplyLingo";
const description =
  "The terms for using ReplyLingo: subscriptions, acceptable use, AI disclaimer, availability, liability and termination.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/terms") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/terms") }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Last updated: August 2026"
        title="Terms of Service"
        subtitle="Please read these terms carefully before using ReplyLingo."
      />

      <Prose>
        <Section title="Acceptance">
          <p>Using ReplyLingo means you agree to these Terms.</p>
        </Section>

        <Section title="Service" delay={0.04}>
          <p>ReplyLingo provides AI powered voice translation services.</p>
        </Section>

        <Section title="Subscriptions" delay={0.04}>
          <p>
            Premium subscriptions automatically renew unless cancelled through Apple or Google.
          </p>
          <p>Users can manage subscriptions in their App Store or Google Play settings.</p>
        </Section>

        <Section title="Acceptable Use" delay={0.04}>
          <p>Users may not:</p>
          <Bullets
            items={[
              "upload illegal content",
              "abuse the service",
              "violate laws",
              "attempt to reverse engineer the app",
            ]}
          />
        </Section>

        <Section title="AI Disclaimer" delay={0.04}>
          <p>Translations are AI generated and may occasionally contain mistakes.</p>
        </Section>

        <Section title="Availability" delay={0.04}>
          <p>We do not guarantee uninterrupted service.</p>
        </Section>

        <Section title="Limitation of Liability" delay={0.04}>
          <p>ReplyLingo is provided "as is."</p>
        </Section>

        <Section title="Termination" delay={0.04}>
          <p>Accounts violating the Terms may be suspended.</p>
        </Section>

        <Section title="Contact" delay={0.04}>
          <p className="font-semibold text-foreground">John Khore</p>
          <p>
            <a className="font-medium text-primary underline" href="mailto:support@replylingo.com">
              support@replylingo.com
            </a>
          </p>
        </Section>
      </Prose>
    </>
  );
}