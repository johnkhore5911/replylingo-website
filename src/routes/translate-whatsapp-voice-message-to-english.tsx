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

const title = "Translate WhatsApp Voice Messages to English — ReplyLingo";
const description =
  "Share a WhatsApp voice note in Spanish, Hindi, Arabic, Portuguese or 100+ languages into ReplyLingo: read and hear it in English in seconds. Free to start.";

const faqs = [
  {
    q: "Can WhatsApp translate a voice note into English automatically?",
    a: "No. WhatsApp's own voice message transcripts feature converts speech to text, but only in the same language it was spoken — a Spanish voice note becomes Spanish text, not English. It also doesn't cover every language: Punjabi, for example, isn't supported by WhatsApp's transcription at all, and coverage differs between iPhone and Android for the languages it does support. Either way, transcription isn't translation.",
  },
  {
    q: "Does it matter what language the original voice note is in?",
    a: "Not with ReplyLingo — it auto-detects the spoken language, whether that's Spanish, Hindi, Punjabi, Arabic, Tagalog, Portuguese, French, Mandarin or one of 100+ others, and translates it into English without you needing to specify anything.",
  },
  {
    q: "Do I get English text, English audio, or both?",
    a: "Both. ReplyLingo gives you an English transcript to read and a natural AI voice reading the translation aloud, so you can either skim it or listen the way you'd listen to any voice note.",
  },
  {
    q: "How accurate is the English translation?",
    a: "It's built on the same class of AI speech and translation models used across modern voice-translation tools, and handles natural, conversational speech well. Background noise, heavy cross-talk or very poor audio quality can reduce accuracy, same as with any speech-to-text system.",
  },
  {
    q: "Can I reply in English and have it sent in their language?",
    a: "Yes — record your reply in English, and ReplyLingo translates and speaks it back in the original sender's language before handing it to your phone's share sheet to send on WhatsApp.",
  },
  {
    q: "Is translating a voice note to English free?",
    a: "ReplyLingo is free to start with 3 free translations, reset every week, and a Pro subscription removes the limit for people who translate frequently.",
  },
] as const;

export const Route = createFileRoute("/translate-whatsapp-voice-message-to-english")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/translate-whatsapp-voice-message-to-english") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/translate-whatsapp-voice-message-to-english") },
    ],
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
              name: "Translate a WhatsApp Voice Message to English",
              item: absoluteUrl("/translate-whatsapp-voice-message-to-english"),
            },
          ],
        }),
      },
    ],
  }),
  component: ToEnglishGuide,
});

function ToEnglishGuide() {
  return (
    <>
      <PageHero
        eyebrow="Guide"
        title="Translate any WhatsApp voice message into English"
        subtitle="Someone sent a voice note in Spanish, Hindi, Punjabi, Arabic or another language, and you just need to know what it says in English. Here's how, step by step."
      />

      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons />
        </Reveal>

        <Section title="Why 'transcribe' isn't the same as 'translate to English'">
          <p>
            WhatsApp's Voice Message Transcripts feature (Settings → Chats → Voice Message
            Transcripts) converts a voice note into text — but only in whatever language it was
            recorded in. A Punjabi voice note becomes Punjabi text; a Hindi voice note becomes Hindi
            text. If you don't read that language, a transcript in it doesn't get you any closer to
            English.
          </p>
          <p>
            Coverage is also uneven: WhatsApp's transcription doesn't support every language at all
            — Punjabi is a notable gap — and which languages work can differ between iPhone and
            Android. So for a genuine English translation, you need a tool built to translate, not
            just transcribe.
          </p>
        </Section>

        <Section title="How to translate a WhatsApp voice note to English" delay={0.04}>
          <Bullets
            items={[
              "Open the voice message in WhatsApp, tap Share, and select ReplyLingo.",
              "ReplyLingo detects the spoken language automatically — no need to tell it what language the note is in.",
              "It transcribes and translates the audio, then shows you the English text and reads it aloud in a natural AI voice.",
              "Want to reply? Record your response in English — ReplyLingo translates and speaks it back in the sender's language, ready to send.",
            ]}
          />
        </Section>

        <Reveal delay={0.04} className="my-8 grid gap-5 sm:grid-cols-2">
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/hero-app-preview1.webp"
              alt="ReplyLingo detecting a Spanish voice message and translating it to English"
              width={1024}
              height={1536}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/understand-every-voice-message.webp"
              alt="A Punjabi voice message from a parent translated into English by ReplyLingo"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
        </Reveal>

        <Section title="Works from any source language" delay={0.04}>
          <p>
            You don't need to know or select the original language — ReplyLingo detects it for you.
            That covers voice notes in Spanish, Hindi, Punjabi, Arabic, Tagalog, Portuguese, French,
            German, Mandarin, Japanese, Korean, and 100+ others, all translated into English the
            same way.
          </p>
        </Section>

        <Section title="Keep the conversation going in English" delay={0.04}>
          <p>
            Understanding the message is only half of it — most conversations need a reply too.
            Speak your response in English and ReplyLingo translates and reads it back in the
            sender's language before handing it to WhatsApp's share sheet, so you can keep replying
            in English even if the other person can't.
          </p>
        </Section>

        <Section title="Guides by language" delay={0.04}>
          <p>
            Each language has its own quirks, from Arabic dialects to Taglish, and its own usual
            apps. Pick yours for a guide written around it:
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {(
              [
                ["/translate-spanish-voice-message-to-english", "Spanish"],
                ["/translate-portuguese-voice-message-to-english", "Portuguese"],
                ["/translate-french-voice-message-to-english", "French"],
                ["/translate-german-voice-message-to-english", "German"],
                ["/translate-italian-voice-message-to-english", "Italian"],
                ["/translate-polish-voice-message-to-english", "Polish"],
                ["/translate-romanian-voice-message-to-english", "Romanian"],
                ["/translate-russian-voice-message-to-english", "Russian"],
                ["/translate-ukrainian-voice-message", "Ukrainian"],
                ["/translate-turkish-voice-message-to-english", "Turkish"],
                ["/translate-arabic-voice-message-to-english", "Arabic"],
                ["/translate-urdu-voice-message-to-english", "Urdu"],
                ["/translate-hindi-punjabi-voice-message-to-english", "Hindi and Punjabi"],
                ["/translate-tagalog-voice-message-to-english", "Tagalog"],
                ["/translate-vietnamese-voice-message-to-english", "Vietnamese"],
                ["/translate-chinese-voice-message-to-english", "Chinese"],
              ] as const
            ).map(([to, label]) => (
              <Link key={to} to={to} className="font-medium text-primary underline">
                {label} voice message to English
              </Link>
            ))}
          </div>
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
              Full guide: translate a WhatsApp voice message
            </Link>
            <Link
              to="/voice-message-translator-for-family"
              className="font-medium text-primary underline"
            >
              Translating voice notes from family abroad
            </Link>
          </span>
        </Reveal>

        <Reveal className="surface-card bg-gradient-primary mt-10 flex flex-col items-center gap-4 p-8 text-center text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Understand it in English in seconds</h2>
          <p className="max-w-md text-sm text-primary-foreground/90">
            Free to start. No sign-up needed. Continue as a guest.
          </p>
          <DownloadButtons className="[&_a]:bg-white [&_a]:text-primary [&_span]:bg-white/15 [&_span]:text-white" />
        </Reveal>
      </Prose>
    </>
  );
}
