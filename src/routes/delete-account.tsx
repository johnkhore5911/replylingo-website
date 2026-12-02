import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Check, Mail, Phone, Smartphone } from "lucide-react";
import { PageHero, Prose, Section, Bullets } from "../components/site/PageShell";
import { Reveal } from "../components/site/Reveal";
import { absoluteUrl } from "../lib/site";

const title = "Delete Your Account — ReplyLingo";
const description =
  "Request deletion of your ReplyLingo account, authentication data and support requests, and learn how local conversation history is removed.";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/delete-account") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/delete-account") }],
  }),
  component: DeleteAccountPage,
});

function DeleteAccountPage() {
  return (
    <>
      <PageHero
        eyebrow="Account & Data"
        title="Delete Your Account"
        subtitle="You are always in control of your ReplyLingo data. Here's exactly how deletion works."
      />

      <Prose>
        <Reveal className="mb-5 rounded-4xl border border-destructive/25 bg-destructive/5 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-destructive/10 text-destructive">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-destructive sm:text-xl">
                Deletion is permanent
              </h2>
              <p className="mt-2 text-[0.975rem] leading-relaxed text-muted-foreground">
                Once your account and associated information are deleted they cannot be recovered.
                Any active subscription must be cancelled separately in your App Store or Google
                Play settings.
              </p>
            </div>
          </div>
        </Reveal>

        <Section title="What you may request to delete">
          <Bullets items={["account", "authentication data", "support requests"]} />
        </Section>

        <Section title="Conversation history" delay={0.04}>
          <p>
            Conversation history is currently stored locally on the user's own device using
            AsyncStorage.
          </p>
          <p>Deleting the app or clearing app data removes locally stored conversation history.</p>
          <div className="flex items-start gap-3 rounded-3xl bg-secondary p-5">
            <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-sm">
              You can also clear your history at any time from inside the ReplyLingo app.
            </p>
          </div>
        </Section>

        <Section title="How to request deletion" delay={0.04}>
          <p>
            If signed in with Apple or Google, users may request deletion of account information by
            emailing{" "}
            <a className="font-medium text-primary underline" href="mailto:support@replylingo.com">
              support@replylingo.com
            </a>
            .
          </p>
          <a
            href="mailto:support@replylingo.com?subject=ReplyLingo%20Account%20Deletion%20Request"
            className="bg-gradient-primary inline-flex w-full items-center justify-center rounded-3xl px-8 py-5 text-base font-semibold text-primary-foreground shadow-lift transition-transform duration-300 hover:scale-[1.02] sm:w-auto"
          >
            Request Account Deletion
          </a>
        </Section>

        <Section title="Confirmation — what gets deleted" delay={0.04}>
          <ul className="space-y-3">
            {[
              "Your ReplyLingo account record",
              "Apple or Google authentication identifiers linked to your account",
              "Name and email address received at sign in",
              "Support requests and email correspondence",
              "Locally stored conversation history (removed by deleting the app or clearing app data)",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p>
            We confirm every deletion request by email once your information has been removed.
          </p>
        </Section>

        <Section title="What we keep, and why" delay={0.04}>
          <p>
            To stop free usage from being obtained again by deleting and re-creating an account, we
            keep one anti-abuse record per device: a one-way hash of a device identifier, a counter of
            free translations used on that device, and whether a one-time promotional bonus was
            already used.
          </p>
          <Bullets
            items={[
              "It is not linked to you or to the account you deleted, and contains no name, email, audio or text",
              "It is used only to enforce free limits and prevent abuse, never for advertising or tracking, and is never shared",
              "It is deleted automatically after 12 months without use",
            ]}
          />
        </Section>

        <Section title="Contact" delay={0.04}>
          <p className="font-semibold text-foreground">John Khore</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href="mailto:support@replylingo.com"
              className="flex items-center gap-2.5 rounded-3xl bg-secondary px-5 py-4 text-sm font-medium transition-colors hover:bg-accent"
            >
              <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate">support@replylingo.com</span>
            </a>
            <a
              href="tel:+919056653906"
              className="flex items-center gap-2.5 rounded-3xl bg-secondary px-5 py-4 text-sm font-medium transition-colors hover:bg-accent"
            >
              <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate">+91 9056653906</span>
            </a>
          </div>
        </Section>
      </Prose>
    </>
  );
}