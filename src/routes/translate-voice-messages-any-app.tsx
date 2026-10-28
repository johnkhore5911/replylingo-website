import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero, Prose, Section, Bullets } from "../components/site/PageShell";
import { Reveal } from "../components/site/Reveal";
import { DownloadButtons } from "../components/site/DownloadButtons";
import { absoluteUrl } from "../lib/site";

const title = "Voice Message Translator for Any App — ReplyLingo";
const description =
  "Translate voice messages from WhatsApp, Telegram, iMessage and more. Share the audio to ReplyLingo, read and hear it in your language, then reply by voice.";

const faqs = [
  {
    q: "Does this work with Telegram voice messages?",
    a: "Yes. In Telegram, tap and hold the voice message, choose Forward or Share, and select ReplyLingo. It transcribes, translates and reads it back the same way it does for any other app.",
  },
  {
    q: "Can I translate an Instagram DM voice note?",
    a: "Yes, with a workaround. Instagram's Help Center describes no way to save or share a received voice message, so ReplyLingo needs the audio as a file: ask the sender to resend it through WhatsApp or Telegram, or record the message with your phone's voice recorder while it plays and share that recording. Instagram itself only shows a same-language transcript.",
  },
  {
    q: "What about iMessage voice memos or Messenger?",
    a: "iMessage: tap Keep on the audio message, then share it to ReplyLingo. Messenger has no documented Save or Share option for voice messages, so use the same workaround as Instagram. ReplyLingo doesn't care which app the audio came from; it only needs the audio file.",
  },
  {
    q: "Why do most voice translator apps only support WhatsApp?",
    a: "Many are built as browser extensions or WhatsApp Web integrations, which only work inside WhatsApp's own interface. ReplyLingo is a phone app that plugs into your operating system's native share sheet, which every major messaging app already uses to send files — so it isn't tied to one platform.",
  },
  {
    q: "Do I need a different app for each platform?",
    a: "No — that's the point. One app, one share action, regardless of where the voice note came from.",
  },
] as const;

export const Route = createFileRoute("/translate-voice-messages-any-app")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/translate-voice-messages-any-app") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/translate-voice-messages-any-app") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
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
            {
              "@type": "ListItem",
              position: 3,
              name: "Translate a Voice Message from Any App",
              item: absoluteUrl("/translate-voice-messages-any-app"),
            },
          ],
        }),
      },
    ],
  }),
  component: AnyAppGuide,
});

function AnyAppGuide() {
  return (
    <>
      <PageHero
        eyebrow="Guide"
        title="Translate a voice message from any app"
        subtitle="Voice notes don't only happen on WhatsApp anymore — Telegram, Instagram, Messenger, iMessage all use them. Here's how to translate one no matter where it came from."
      />

      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons />
        </Reveal>

        <Section title="The problem with most voice translators">
          <p>
            Search for a voice message translator and most of what you'll find is built for one
            platform — a WhatsApp Web extension, a Telegram bot, an Instagram-only tool. If the
            voice note that stumped you came from a different app, you're stuck looking for another
            tool.
          </p>
          <p>
            ReplyLingo works differently: it's a phone app that plugs into your operating system's
            share sheet — the same "Share" menu every messaging app already uses to send a file
            elsewhere. That means it isn't tied to WhatsApp, or any single app. If you can share the
            audio file, ReplyLingo can translate it.
          </p>
        </Section>

        <Section title="How to translate a voice message, platform by platform" delay={0.04}>
          <h3 className="text-lg font-semibold text-foreground">Telegram</h3>
          <Bullets
            items={[
              "Tap and hold the voice message.",
              "Choose Forward or Share.",
              "Select ReplyLingo from the share sheet.",
            ]}
          />

          <h3 className="mt-6 text-lg font-semibold text-foreground">Instagram DMs</h3>
          <Bullets
            items={[
              "Instagram's Help Center describes no Save or Share button for a voice message you received.",
              "Ask the sender to resend it through WhatsApp or Telegram, or record it with your voice recorder while it plays, then share the recording to ReplyLingo.",
              "Full walkthrough: translate an Instagram voice message (linked below).",
            ]}
          />

          <h3 className="mt-6 text-lg font-semibold text-foreground">
            Messenger, iMessage &amp; voice memos
          </h3>
          <Bullets
            items={[
              "iMessage and Voice Memos: share the audio message or recording and choose ReplyLingo.",
              "Messenger has a Transcribe option but no documented Save or Share for voice messages, so ask for a resend or record the playback.",
              "Translated audio and a spoken reply come back the same way regardless of where the original message came from.",
            ]}
          />

          <h3 className="mt-6 text-lg font-semibold text-foreground">Any other app</h3>
          <p>
            If an app lets you share an audio file at all — Discord, Slack, email, a downloaded
            recording — the same flow applies: share it to ReplyLingo, get it transcribed,
            translated and read back to you.
          </p>
        </Section>

        <Reveal delay={0.04} className="my-8 grid gap-5 sm:grid-cols-2">
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/translate-voice-messages.webp"
              alt="Sharing a voice message into ReplyLingo from a messaging app's share sheet"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/100plus-languages.webp"
              alt="ReplyLingo supporting over 100 languages regardless of source app"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
        </Reveal>

        <Section title="Looking for the WhatsApp-specific walkthrough?" delay={0.04}>
          <p>
            If the voice note in question is specifically on WhatsApp, the full step-by-step —
            including what WhatsApp's own translation feature does and doesn't cover — is in{" "}
            <Link
              to="/translate-whatsapp-voice-message"
              className="font-medium text-primary underline"
            >
              How to translate a WhatsApp voice message
            </Link>
            . Comparing your options first? See{" "}
            <Link
              to="/best-whatsapp-voice-message-translator"
              className="font-medium text-primary underline"
            >
              how to choose the best voice translator
            </Link>
            .
          </p>
        </Section>

        <Section title="Related guides" delay={0.04}>
          <ul className="space-y-2">
            {[
              {
                to: "/translate-telegram-voice-message",
                label: "Translate Telegram voice messages",
              },
              {
                to: "/voice-message-translator-app-iphone-android",
                label: "Voice message translator for iPhone and Android",
              },
              {
                to: "/translate-whatsapp-voice-message-to-english",
                label: "Translate a WhatsApp voice message to English",
              },
              {
                to: "/free-voice-message-translator-app",
                label: "Free voice message translator app",
              },
              {
                to: "/how-to-translate-a-voice-message",
                label: "How to translate a voice message, step by step",
              },
              {
                to: "/translate-instagram-voice-message",
                label: "Translate an Instagram voice message",
              },
              {
                to: "/translate-messenger-voice-message",
                label: "Translate a Facebook Messenger voice message",
              },
              { to: "/translate-viber-voice-message", label: "Translate a Viber voice message" },
              { to: "/translate-signal-voice-message", label: "Translate a Signal voice message" },
              {
                to: "/translate-audio-file-or-voice-memo",
                label: "Translate a voice memo or audio file",
              },
              { to: "/guides", label: "All ReplyLingo guides" },
            ].map((r) => (
              <li key={r.to}>
                <Link to={r.to} className="font-medium text-primary underline">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Reveal className="mb-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Frequently Asked Questions</h2>
        </Reveal>
        <Reveal className="surface-card px-6 py-2 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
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
          <h2 className="text-2xl font-bold sm:text-3xl">One app, every voice note</h2>
          <p className="max-w-md text-sm text-primary-foreground/90">
            Free to start. No sign-up needed. Continue as a guest.
          </p>
          <DownloadButtons className="[&_a]:bg-white [&_a]:text-primary [&_span]:bg-white/15 [&_span]:text-white" />
        </Reveal>
      </Prose>
    </>
  );
}
