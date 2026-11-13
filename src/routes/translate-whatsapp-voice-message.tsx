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

const title = "How to Translate a WhatsApp Voice Message | ReplyLingo";
const description =
  "How to translate a WhatsApp voice message in 3 steps: share it into ReplyLingo, read and hear the translation, then reply by voice. Free to try.";

const howToSteps = [
  "Share the voice message: in WhatsApp, press and hold it, tap Share, and choose ReplyLingo.",
  "Read and listen: ReplyLingo detects the language, shows the transcript and the translation, and reads the translation aloud.",
  "Reply by voice: record your answer in your language, check the translated preview, and share it back in the same WhatsApp chat.",
] as const;

const faqs = [
  {
    q: "How do I translate a WhatsApp voice message?",
    a: "Press and hold the voice message in WhatsApp, tap Share, and choose ReplyLingo. ReplyLingo detects the language, shows the transcript and translation, and reads the translation aloud. Then you can record a reply in your language and share it back in the same chat.",
  },
  {
    q: "Can WhatsApp translate voice messages?",
    a: "No. WhatsApp added message translation in September 2025, but it only works on typed text messages, in one-to-one chats, groups and channels. Voice notes are not covered — WhatsApp can transcribe some voice messages into text in a handful of languages, but it does not translate them.",
  },
  {
    q: "What's the fastest way to translate a WhatsApp voice note?",
    a: "Share the voice message into an app built specifically for this, like ReplyLingo. It transcribes, translates and reads the message back to you in seconds — no manual copy-pasting into a separate translator.",
  },
  {
    q: "Can I reply back in my own language and have it translate automatically?",
    a: "Yes, with ReplyLingo. Record your reply in your own language, and it's translated and spoken back in the sender's language before you send it — so the whole exchange stays natural on both ends.",
  },
  {
    q: "Is translating a WhatsApp voice message free?",
    a: "The manual method (transcribe it yourself, then paste into a text translator) is free but slow. ReplyLingo is free to start with 3 free translations, reset every week, and a Pro subscription removes the limit for people who use it often.",
  },
  {
    q: "Can I translate a WhatsApp audio message the same way?",
    a: 'Yes — "voice note" and "audio message" mean the same thing on WhatsApp, and ReplyLingo handles both the same way: share the audio message in, get it transcribed, translated and read back to you.',
  },
] as const;

export const Route = createFileRoute("/translate-whatsapp-voice-message")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/translate-whatsapp-voice-message") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/translate-whatsapp-voice-message") },
      ...hreflangSet(absoluteUrl, "/translate-whatsapp-voice-message"),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to translate a WhatsApp voice message",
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
              name: "How to Translate a WhatsApp Voice Message",
              item: absoluteUrl("/translate-whatsapp-voice-message"),
            },
          ],
        }),
      },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <>
      <PageHero
        eyebrow="Guide"
        title="How to translate a WhatsApp voice message"
        subtitle="ReplyLingo translates WhatsApp voice messages. Share the voice note into the app, read and hear it in your language, then reply by voice. Here is how, and how the other options compare."
      />

      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons />
        </Reveal>

        <Section title="How to translate a WhatsApp voice message in 3 steps">
          <p>
            To translate a WhatsApp voice message, share it into ReplyLingo, an app for iPhone and
            Android that is free to try. It works on voice notes in any chat, individual or group.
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
            Looking for the tool rather than the steps? See{" "}
            <Link
              to="/best-whatsapp-voice-message-translator"
              className="font-medium text-primary underline"
            >
              what a WhatsApp voice message translator should do
            </Link>
            , or{" "}
            <Link
              to="/best-apps-to-translate-whatsapp-voice-notes"
              className="font-medium text-primary underline"
            >
              compare the best apps to translate WhatsApp voice notes
            </Link>
            .
          </p>
        </Section>

        <Section title="Does WhatsApp translate voice messages?" delay={0.04}>
          <p>
            <strong className="text-foreground">No — not yet.</strong> WhatsApp rolled out message
            translation in September 2025, and as of today it only covers typed text: long-press any
            text message and choose "Translate," in one-to-one chats, groups and channels.
          </p>
          <p>
            WhatsApp can also transcribe some voice messages into text, in a limited set of
            languages, if you turn it on under Settings → Chats → Voice Message Transcripts (see{" "}
            <Link
              to="/whatsapp-voice-message-transcripts"
              className="font-medium text-primary underline"
            >
              how Voice Message Transcripts works
            </Link>
            ). But transcription isn't translation — it converts speech to text in the <em>same</em>{" "}
            language it was spoken in. If the voice note is in a language you don't speak, a
            transcript in that same language doesn't help you.
          </p>
          <p>
            So for an actual voice note, in a language you don't understand, you need something
            else.
          </p>
        </Section>

        <Section title="3 ways to translate a WhatsApp voice message" delay={0.04}>
          <h3 className="text-lg font-semibold text-foreground">
            1. Transcribe it yourself, then translate the text (free, slow)
          </h3>
          <Bullets
            items={[
              "Play the voice note and manually type out what you hear, as best you can.",
              "Paste that text into Google Translate or any text translator.",
              "Read the translation — or type your reply and translate it back before sending.",
            ]}
          />
          <p>
            Works with zero extra apps, but it only works if you can already make out enough of the
            spoken words to transcribe them — which defeats the purpose if you don't speak the
            language at all.
          </p>

          <h3 className="mt-6 text-lg font-semibold text-foreground">
            2. WhatsApp's built-in voice transcription (free, limited)
          </h3>
          <Bullets
            items={[
              "Enable Voice Message Transcripts in WhatsApp's chat settings.",
              "Set your transcription language.",
              "New voice notes get an automatic text transcript underneath them.",
            ]}
          />
          <p>
            Only useful if the transcript language matches the language the voice note was recorded
            in — it does not translate. You'd still need to copy the transcript into a translator
            yourself, and only some languages are supported at all.
          </p>

          <h3 className="mt-6 text-lg font-semibold text-foreground">
            3. Share it into ReplyLingo (fastest, and it can reply back too)
          </h3>
          <Bullets
            items={[
              "Open the voice message in WhatsApp, tap Share, and select ReplyLingo.",
              "ReplyLingo transcribes it, translates it and reads the translation back to you in seconds.",
              "Record your reply in your own language — ReplyLingo translates and speaks it back.",
              "Send the translated reply straight back through WhatsApp's share sheet.",
            ]}
          />
          <p>
            This is the only method of the three that closes the loop both ways: understanding{" "}
            <em>and</em> replying, without typing anything or leaving the voice-note format the
            conversation is already happening in.
          </p>
        </Section>

        <Reveal delay={0.04} className="my-8 grid gap-5 sm:grid-cols-2">
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/share-directly-from-whatsapp.webp"
              alt="Sharing a WhatsApp voice message directly into ReplyLingo"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/reply-in-your-own-language.webp"
              alt="Recording a reply in ReplyLingo that gets translated back automatically"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
        </Reveal>

        <Section title="Why not just use Google Translate's app?" delay={0.04}>
          <p>
            Google Translate is excellent for text and live conversations held around one phone, but
            it has no way to accept a voice note file someone already sent you — you'd still have to
            transcribe it manually first, which is method 1 above. ReplyLingo is built specifically
            for the file-sharing moment: the voice note comes in as a file, and that file is what
            gets translated, spoken back, and replied to.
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
              to="/best-apps-to-translate-whatsapp-voice-notes"
              className="font-medium text-primary underline"
            >
              Best apps to translate WhatsApp voice notes
            </Link>
            <Link
              to="/translate-whatsapp-voice-message-to-english"
              className="font-medium text-primary underline"
            >
              Translate to English specifically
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
              Translate voice messages from any app
            </Link>
            <Link
              to="/translate-instagram-voice-message"
              className="font-medium text-primary underline"
            >
              Voice message on Instagram?
            </Link>
            <Link
              to="/translate-viber-voice-message"
              className="font-medium text-primary underline"
            >
              Voice message on Viber?
            </Link>
            <Link
              to="/understand-voice-message-in-another-language"
              className="font-medium text-primary underline"
            >
              Understand a voice message in another language
            </Link>
            <Link
              to="/whatsapp-voice-message-to-text"
              className="font-medium text-primary underline"
            >
              Turn a WhatsApp voice message into text
            </Link>
            <Link
              to="/translate-whatsapp-voice-message-android"
              className="font-medium text-primary underline"
            >
              Translate a WhatsApp voice message on Android
            </Link>
            <Link
              to="/how-to-translate-a-voice-message"
              className="font-medium text-primary underline"
            >
              How to translate a voice message
            </Link>
            <Link
              to="/voice-message-translator-for-couples"
              className="font-medium text-primary underline"
            >
              For long-distance couples
            </Link>
            <Link
              to="/voice-message-translator-for-family"
              className="font-medium text-primary underline"
            >
              For family across languages
            </Link>
            <Link
              to="/whatsapp-voice-message-transcripts"
              className="font-medium text-primary underline"
            >
              How Voice Message Transcripts differs
            </Link>
            <Link
              to="/best-whatsapp-voice-message-translator"
              className="font-medium text-primary underline"
            >
              WhatsApp voice message translator: what to look for
            </Link>
          </span>
        </Reveal>

        <Reveal className="surface-card bg-gradient-primary mt-10 flex flex-col items-center gap-4 p-8 text-center text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Try it on the next voice note you get</h2>
          <p className="max-w-md text-sm text-primary-foreground/90">
            Free to start. No sign-up needed. Continue as a guest.
          </p>
          <DownloadButtons className="[&_a]:bg-white [&_a]:text-primary [&_span]:bg-white/15 [&_span]:text-white" />
        </Reveal>
      </Prose>
    </>
  );
}
