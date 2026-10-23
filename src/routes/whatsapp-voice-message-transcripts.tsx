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

const title = "WhatsApp Voice Message Transcripts Explained — ReplyLingo";
const description =
  "WhatsApp voice message transcripts turn voice notes into text, not translation. How to turn them on and what to use to translate.";

const faqs = [
  {
    q: "What is WhatsApp Voice Message Transcripts?",
    a: "It's a WhatsApp feature that automatically converts voice notes into a text transcript underneath the message, so you can read a voice note without playing the audio. Turn it on under Settings → Chats → Voice Message Transcripts.",
  },
  {
    q: "Does Voice Message Transcripts translate the voice note?",
    a: "No. It transcribes speech to text in the same language it was spoken in — a Spanish voice note gets a Spanish transcript, not an English one. If you don't speak the language the note was recorded in, the transcript won't help you understand it.",
  },
  {
    q: "Why is my WhatsApp voice message transcript not showing up?",
    a: "Transcripts only generate for new voice notes sent after you enable the feature, only in your chosen transcript language, and only where WhatsApp's supported-language list covers the language actually spoken. Older voice notes, unsupported languages, and messages received before you turned the setting on won't get a transcript.",
  },
  {
    q: "What languages does WhatsApp Voice Message Transcripts support?",
    a: "WhatsApp has been expanding language support gradually since launch, but coverage is still limited compared to the number of languages people actually speak. Check Settings → Chats → Voice Message Transcripts for the current list on your app version.",
  },
  {
    q: "How do I turn off Voice Message Transcripts?",
    a: "Go to Settings → Chats → Voice Message Transcripts and toggle it off. This stops new transcripts from generating; it doesn't affect the voice notes themselves.",
  },
  {
    q: "What should I use if I need an actual translation, not a transcript?",
    a: "Share the voice note into ReplyLingo instead. It transcribes and translates in one step, into your own language, in any of 100+ languages — and can translate your spoken reply back too.",
  },
] as const;

export const Route = createFileRoute("/whatsapp-voice-message-transcripts")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/whatsapp-voice-message-transcripts") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/whatsapp-voice-message-transcripts") }],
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
              name: "WhatsApp Voice Message Transcripts",
              item: absoluteUrl("/whatsapp-voice-message-transcripts"),
            },
          ],
        }),
      },
    ],
  }),
  component: TranscriptsGuide,
});

function TranscriptsGuide() {
  return (
    <>
      <PageHero
        eyebrow="Guide"
        title="WhatsApp Voice Message Transcripts, explained"
        subtitle="WhatsApp can turn a voice note into text automatically. It's genuinely useful — and often confused with translation, which it isn't. Here's what it actually does."
      />

      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons />
        </Reveal>

        <Section title="What Voice Message Transcripts actually does">
          <p>
            Voice Message Transcripts is WhatsApp's built-in speech-to-text feature for voice notes.
            Once it's on, new voice messages get an automatic text transcript underneath them —
            handy for reading a note in a quiet room, or catching what someone said without
            replaying the audio.
          </p>
          <p>
            <strong className="text-foreground">
              It transcribes in the original language only.
            </strong>{" "}
            A voice note recorded in Portuguese gets a Portuguese transcript. It does not become
            English, or whatever language you speak — the words are just typed out, not translated.
          </p>
        </Section>

        <Section title="How to turn it on" delay={0.04}>
          <Bullets
            items={[
              "Open WhatsApp Settings → Chats.",
              "Tap Voice Message Transcripts and turn it on.",
              "Choose your transcript language from the supported list.",
              "New voice notes (not old ones) start getting transcripts automatically.",
            ]}
          />
        </Section>

        <Section title="Why the transcript isn't a translation" delay={0.04}>
          <p>
            This is the mix-up almost everyone runs into: they turn on transcripts expecting to
            finally understand voice notes from family or friends abroad, then find the transcript
            is in the same language the note was already in. If you don't read that language either,
            a transcript doesn't solve anything on its own.
          </p>
          <p>
            To actually understand a voice note in a language you don't speak, you need translation,
            not transcription — see{" "}
            <Link
              to="/translate-whatsapp-voice-message"
              className="font-medium text-primary underline"
            >
              how to translate a WhatsApp voice message
            </Link>{" "}
            for the real options, including ReplyLingo, which transcribes and translates in one
            step.
          </p>
        </Section>

        <Section title="Transcript not showing up? Common reasons" delay={0.04}>
          <Bullets
            items={[
              "The voice note was sent before you turned the feature on — only new messages get transcripts.",
              "The spoken language isn't on WhatsApp's supported list yet.",
              "Your chosen transcript language doesn't match the language actually spoken in the note.",
              "The app hasn't finished processing — transcripts can take a few seconds to appear after a note arrives.",
            ]}
          />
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
              to="/translate-whatsapp-voice-message-to-english"
              className="font-medium text-primary underline"
            >
              Translate to English specifically
            </Link>
            <Link
              to="/whatsapp-voice-message-to-text"
              className="font-medium text-primary underline"
            >
              Turn a WhatsApp voice message into text
            </Link>
          </span>
        </Reveal>

        <Reveal className="surface-card bg-gradient-primary mt-10 flex flex-col items-center gap-4 p-8 text-center text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Need translation, not just a transcript?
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
