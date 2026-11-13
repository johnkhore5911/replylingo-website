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
import { hreflangSet } from "../content/i18n";

const path = "/understand-voice-message-in-another-language";
const title = "Understand a Voice Message in Another Language — ReplyLingo";
const description =
  "Understand a voice message in another language and reply by speaking your own, without typing. A simple guide for friends and family chats.";

const faqs = [
  {
    q: "Do I need an account?",
    a: "No. You can start as a guest without creating an account. You can also sign in with Google or Apple.",
  },
  {
    q: "How many languages does ReplyLingo understand?",
    a: "Translate into 100+ languages, with voice replies in 55. In the other languages you get the translated text.",
  },
  {
    q: "Does it work with apps other than WhatsApp?",
    a: "Yes. It works with any app that lets you share an audio file, such as Telegram, Instagram or Messenger, though it is built mainly around WhatsApp voice notes.",
  },
  {
    q: "Is it free?",
    a: "It's free to start, with 3 free translations, reset every week. The Pro subscription removes the limit and is billed through the App Store or Google Play.",
  },
] as const;

export const Route = createFileRoute("/understand-voice-message-in-another-language")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl(path) },
    ],
    links: [{ rel: "canonical", href: absoluteUrl(path) }, ...hreflangSet(absoluteUrl, path)],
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
              name: "Understand a Voice Message in Another Language",
              item: absoluteUrl(path),
            },
          ],
        }),
      },
    ],
  }),
  component: UnderstandGuide,
});

function UnderstandGuide() {
  return (
    <>
      <PageHero
        eyebrow="Guide"
        title="Understand a voice message in another language, and reply by voice"
        subtitle="Parents, grandparents, a partner or friends in another country send you voice messages you only half understand. Or the other way round: you're the one speaking another language and want to be understood."
      />

      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons />
        </Reveal>

        <Section title="The problem, from both sides of the conversation">
          <p>
            Plenty of people keep in touch with family through voice messages, because it's faster
            and more personal than typing. When each side speaks a different language, the voice
            message becomes a barrier: the person receiving it can't follow it, and the person
            sending it never knows whether they were understood.
          </p>
          <p>
            ReplyLingo handles both sides. The person receiving understands the message in their own
            language, and the person replying speaks their own language and is understood in the
            other's.
          </p>
        </Section>

        <Section title="How it works, step by step" delay={0.04}>
          <Bullets
            items={[
              "Open the voice message in WhatsApp (or another app), tap Share and choose ReplyLingo.",
              "ReplyLingo transcribes the message, detects the language and translates it into the one you chose.",
              "You hear the translation in a natural voice, and you can read the text too.",
              "Record your reply in your own language: it's translated and spoken in the sender's language.",
              "Listen to the preview and send it back through WhatsApp.",
            ]}
          />
        </Section>

        <Section title="Who it's useful for" delay={0.04}>
          <Bullets
            items={[
              "Families with relatives abroad who speak a different language.",
              "People living in another country who want to follow voice messages from home, or reply to them without struggling.",
              "Couples and friends who send each other voice messages in different languages.",
            ]}
          />
          <p>
            More than 100 languages are supported, and you choose the voice that reads the
            translation aloud.
          </p>
        </Section>

        <Section title="What about privacy?" delay={0.04}>
          <p>
            Your conversation history stays on your device. To translate, the audio is processed by
            AI services; the{" "}
            <Link to="/privacy" className="font-medium text-primary underline">
              Privacy Policy
            </Link>{" "}
            explains which ones.
          </p>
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

        <Reveal className="mt-4 flex flex-col items-center gap-1 text-center text-sm text-muted-foreground">
          <span>Related guides:</span>
          <span className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link
              to="/translate-whatsapp-voice-message"
              className="font-medium text-primary underline"
            >
              How to translate a WhatsApp voice message
            </Link>
            <Link
              to="/voice-message-translator-for-family"
              className="font-medium text-primary underline"
            >
              Keeping in touch with family across languages
            </Link>
            <Link
              to="/translate-voice-messages-any-app"
              className="font-medium text-primary underline"
            >
              Translate voice messages from any app
            </Link>
            <Link
              to="/reply-to-voice-message-in-another-language"
              className="font-medium text-primary underline"
            >
              Reply to a voice message in another language
            </Link>
            <Link
              to="/how-to-translate-a-voice-message"
              className="font-medium text-primary underline"
            >
              How to translate a voice message
            </Link>
          </span>
        </Reveal>

        <Reveal className="surface-card bg-gradient-primary mt-10 flex flex-col items-center gap-4 p-8 text-center text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Try it on the next voice message you get
          </h2>
          <p className="max-w-md text-sm text-primary-foreground/90">
            Free to start. No sign-up needed. Continue as a guest.
          </p>
          <DownloadButtons className="[&_a]:bg-white [&_a]:text-primary [&_span]:bg-white/15 [&_span]:text-white" />
        </Reveal>
      </Prose>
    </>
  );
}
