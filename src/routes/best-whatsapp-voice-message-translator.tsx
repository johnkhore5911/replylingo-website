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

const title = "WhatsApp Voice Message Translator App | ReplyLingo";
const description =
  "ReplyLingo is a WhatsApp voice message translator: it translates, reads aloud and lets you reply by voice. 5 checks to spot a real one. Free to try.";

const howToSteps = [
  "Share the voice message: in WhatsApp, press and hold it, tap Share, and choose ReplyLingo.",
  "Read and listen: ReplyLingo shows the transcript and the translation and reads the translation aloud.",
  "Reply by voice: record your answer in your language and share the translated voice note back in the same chat.",
] as const;

const faqs = [
  {
    q: "What is a WhatsApp voice message translator?",
    a: "It is an app that takes a voice message you received on WhatsApp and gives you its meaning in your language, as text and as spoken audio. ReplyLingo does this and also lets you record a reply that is translated and spoken in the sender's language. A transcription-only tool does not count, because it keeps the original language.",
  },
  {
    q: "Is a free WhatsApp voice translator good enough?",
    a: "Depends what 'translator' means in that case. Plenty of free tools only transcribe (speech to same-language text) rather than translate. If you don't speak the source language at all, a transcript alone won't help — check specifically for translation, not just transcription, before relying on a free tool.",
  },
  {
    q: "Do I need a browser extension, or a dedicated app?",
    a: "A browser extension for WhatsApp Web only works while you're at a computer with WhatsApp Web open. A phone app that uses the native share sheet works anywhere you get a voice note — on the go, from any chat, without opening a browser.",
  },
  {
    q: "What actually makes ReplyLingo different from a plain transcription tool?",
    a: "ReplyLingo transcribes, translates and reads the translation aloud in a natural AI voice — and lets you record a reply that gets translated and spoken back in the sender's language. A transcription-only tool stops at step one and leaves the translating and replying to you.",
  },
  {
    q: "Is my data safe with a voice translator app?",
    a: "It should be — but check. ReplyLingo doesn't keep a server-side copy of your conversations; audio is sent to AI providers only for the moment it takes to process each translation. Not every tool works this way, so it's worth checking any translator's privacy policy before sharing personal voice notes with it.",
  },
] as const;

export const Route = createFileRoute("/best-whatsapp-voice-message-translator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/best-whatsapp-voice-message-translator") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/best-whatsapp-voice-message-translator") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to use a WhatsApp voice message translator",
          description,
          step: howToSteps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
        }),
      },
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
              name: "WhatsApp Voice Message Translator",
              item: absoluteUrl("/best-whatsapp-voice-message-translator"),
            },
          ],
        }),
      },
    ],
  }),
  component: BestTranslatorGuide,
});

function BestTranslatorGuide() {
  return (
    <>
      <PageHero
        eyebrow="Guide"
        title="WhatsApp voice message translator: translate and reply by voice"
        subtitle="ReplyLingo is a WhatsApp voice message translator for iPhone and Android. It translates the voice note, reads it aloud and lets you reply in the sender's language. Here is how to tell a real translator from a transcriber."
      />

      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons />
        </Reveal>

        <Section title="What a WhatsApp voice message translator does">
          <p>
            A WhatsApp voice message translator turns a voice note in a language you do not speak
            into your language, as text and as audio. ReplyLingo is one: share the voice note into
            the app, and it detects the language, transcribes it, translates it and reads the
            translation aloud. iPhone and Android are both supported, and it is free to try.
          </p>
          <ol className="space-y-3">
            {howToSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="bg-gradient-primary mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p>
            Want the full walkthrough? Read{" "}
            <Link
              to="/translate-whatsapp-voice-message"
              className="font-medium text-primary underline"
            >
              how to translate a WhatsApp voice message step by step
            </Link>
            .
          </p>
        </Section>

        <Section title="Most 'voice translator' tools fall into three categories" delay={0.04}>
          <h3 className="text-lg font-semibold text-foreground">1. WhatsApp's own transcription</h3>
          <p>
            Built in, free, but transcribes only — it turns speech into text in the same language it
            was spoken, and doesn't cover every language. If you don't understand the source
            language, a same-language transcript doesn't get you any closer to understanding it.
          </p>
          <h3 className="mt-6 text-lg font-semibold text-foreground">
            2. Browser-based or WhatsApp Web tools
          </h3>
          <p>
            Usually free, and some genuinely translate. The trade-off is that they only work while
            you're at a computer with WhatsApp Web open, and often involve manually playing the
            audio through your speaker for the tool to pick up — extra steps compared to sharing a
            file directly.
          </p>
          <h3 className="mt-6 text-lg font-semibold text-foreground">
            3. Dedicated voice-translator apps
          </h3>
          <p>
            Phone apps built specifically for this — transcribe, translate, and often speak the
            translation back to you, usually through the same share sheet every messaging app
            already uses to send files elsewhere. ReplyLingo is in this category.
          </p>
        </Section>

        <Section title="5 questions worth asking before you pick one" delay={0.04}>
          <Bullets
            items={[
              "Does it actually translate, or only transcribe (same-language speech to text)?",
              "Can it speak the translation aloud, or does it only show text?",
              "Can you reply back in your own language and have it translated automatically?",
              "Does it keep a server-side copy of your voice messages, or process and discard?",
              "Does it work with every app you actually use, or only WhatsApp Web?",
            ]}
          />
          <p>
            Run any tool you're considering through this list — including ReplyLingo. It's a useful
            filter regardless of which one you end up choosing.
          </p>
        </Section>

        <Reveal delay={0.04} className="my-8 grid gap-5 sm:grid-cols-2">
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/100plus-languages.webp"
              alt="ReplyLingo supporting over 100 languages"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/speak-without-limit.webp"
              alt="ReplyLingo natural AI voice speaking a translated message"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
        </Reveal>

        <Section title="Where ReplyLingo fits" delay={0.04}>
          <p>
            ReplyLingo transcribes, translates and speaks the translation back in a natural AI
            voice, then lets you record a reply that's translated and spoken back in the sender's
            language — the full loop, not just half of it. It's a native phone app using your
            operating system's share sheet, so it works from any app that can share audio, not only
            WhatsApp Web. It doesn't keep a server-side copy of your conversations.
          </p>
          <p>
            To be upfront about what it isn't: ReplyLingo translates voice <em>messages</em>, not
            live phone or video calls. If your use case is real-time call translation, look
            elsewhere for that specific need.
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
              How to translate a WhatsApp voice message (step by step)
            </Link>
            <Link
              to="/best-apps-to-translate-whatsapp-voice-notes"
              className="font-medium text-primary underline"
            >
              Best apps to translate WhatsApp voice notes
            </Link>
            <Link
              to="/can-whatsapp-translate-voice-messages"
              className="font-medium text-primary underline"
            >
              Can WhatsApp translate voice messages?
            </Link>
            <Link
              to="/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp"
              className="font-medium text-primary underline"
            >
              ReplyLingo vs WhatLingo vs Transcriber for WhatsApp
            </Link>
            <Link
              to="/translate-voice-messages-any-app"
              className="font-medium text-primary underline"
            >
              Translate a voice message from any app
            </Link>
          </span>
        </Reveal>

        <Reveal className="surface-card bg-gradient-primary mt-10 flex flex-col items-center gap-4 p-8 text-center text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Try the full loop for yourself</h2>
          <p className="max-w-md text-sm text-primary-foreground/90">
            Free to start. No sign-up needed. Continue as a guest.
          </p>
          <DownloadButtons className="[&_a]:bg-white [&_a]:text-primary [&_span]:bg-white/15 [&_span]:text-white" />
        </Reveal>
      </Prose>
    </>
  );
}
