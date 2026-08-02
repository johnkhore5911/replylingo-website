import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Prose, Section, Bullets } from "../components/site/PageShell";

const title = "Privacy Policy — ReplyLingo";
const description =
  "How ReplyLingo collects, processes and protects your data: authentication, voice messages, AI processing, analytics and subscriptions.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Last updated: August 2026"
        title="Privacy Policy"
        subtitle="ReplyLingo values your privacy."
      />

      <Prose>
        <Section title="Introduction">
          <p>ReplyLingo values your privacy.</p>
          <p>
            ReplyLingo helps users translate voice messages using AI while keeping user privacy and
            security a priority.
          </p>
        </Section>

        <Section title="Information We Collect — Authentication" delay={0.04}>
          <p>Users may sign in using:</p>
          <Bullets items={["Apple Sign In", "Google Sign In", "Continue as Guest"]} />
          <p>When signing in with Apple or Google we may receive:</p>
          <Bullets items={["Name", "Email Address", "Authentication Identifier"]} />
          <p>Guest mode works without creating an account.</p>
        </Section>

        <Section title="Voice Messages" delay={0.04}>
          <p>ReplyLingo processes voice messages that users choose to translate.</p>
          <p>
            Voice recordings are currently stored locally on the user's device using AsyncStorage.
          </p>
          <p>
            Voice recordings are not permanently stored on our servers unless future features
            require cloud synchronization.
          </p>
        </Section>

        <Section title="AI Processing" delay={0.04}>
          <p>Voice recordings are securely sent to trusted AI providers only for processing.</p>
          <p>Current providers include:</p>
          <Bullets items={["OpenAI", "ElevenLabs"]} />
          <p>
            These providers process audio only to perform requested translations and speech
            generation.
          </p>
        </Section>

        <Section title="Analytics" delay={0.04}>
          <p>We may collect anonymous analytics including:</p>
          <Bullets items={["App version", "Device model", "Crash logs", "Feature usage"]} />
          <p>No personal conversations are used for advertising.</p>
        </Section>

        <Section title="Subscriptions" delay={0.04}>
          <p>Subscriptions are managed using RevenueCat.</p>
          <p>RevenueCat may collect subscription status necessary to manage purchases.</p>
        </Section>

        <Section title="Data Security" delay={0.04}>
          <p>We use industry standard security practices.</p>
        </Section>

        <Section title="Data Retention" delay={0.04}>
          <p>Conversation history remains on your device.</p>
          <p>Users may delete history at any time from inside the app.</p>
        </Section>

        <Section title="Deleting Your Account" delay={0.04}>
          <p>
            Users may request deletion of their account and associated information by contacting{" "}
            <a className="font-medium text-primary underline" href="mailto:johnny90566@gmail.com">
              johnny90566@gmail.com
            </a>
            .
          </p>
        </Section>

        <Section title="Children's Privacy" delay={0.04}>
          <p>ReplyLingo is not intended for children under 13.</p>
        </Section>

        <Section title="Contact" delay={0.04}>
          <p className="font-semibold text-foreground">John Khore</p>
          <p>
            Email:{" "}
            <a className="font-medium text-primary underline" href="mailto:johnny90566@gmail.com">
              johnny90566@gmail.com
            </a>
          </p>
          <p>
            Phone:{" "}
            <a className="font-medium text-primary underline" href="tel:+919056653906">
              +91 9056653906
            </a>
          </p>
        </Section>
      </Prose>
    </>
  );
}