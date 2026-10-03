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

const title = "Voice Message Translator for Family Across Languages — ReplyLingo";
const description =
  "Parents, grandparents or relatives who send WhatsApp voice notes in a language you don't fully speak? Translate every message instantly and reply back in your own.";

const faqs = [
  {
    q: "My parents or grandparents aren't tech-savvy — do they need to install anything?",
    a: "No. Only you need ReplyLingo. They keep sending voice notes on WhatsApp exactly like they always have — you're the one who shares the voice note into ReplyLingo to translate it and send a reply back.",
  },
  {
    q: "Does it handle long voice notes from relatives who like to talk?",
    a: "Yes — ReplyLingo transcribes and translates the full voice note, however long it is, not just a short clip.",
  },
  {
    q: "What about languages WhatsApp doesn't even transcribe, like Punjabi?",
    a: "WhatsApp's own Voice Message Transcripts feature only covers a limited list of languages, and Punjabi isn't one of them — so there isn't even a transcript to fall back on, let alone a translation. ReplyLingo supports 100+ languages regardless of what WhatsApp's built-in feature covers.",
  },
  {
    q: "Is it private? These are personal family conversations.",
    a: "Your conversation history stays on your device — ReplyLingo doesn't keep a server-side copy of your voice notes or translations. Audio is sent to the AI providers only for the moment it takes to process each translation. Full detail in the Privacy Policy.",
  },
  {
    q: "Does this work across time zones, or does someone need to be free at the same time?",
    a: "It's asynchronous, like the voice notes themselves — there's no live call to schedule. Translate and reply whenever it suits either of you.",
  },
  {
    q: "What languages are supported?",
    a: "100+ languages, with more added regularly.",
  },
] as const;

export const Route = createFileRoute("/voice-message-translator-for-family")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/voice-message-translator-for-family") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/voice-message-translator-for-family") },
      ...hreflangSet(absoluteUrl, "/voice-message-translator-for-family"),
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
              name: "Voice Message Translator for Family",
              item: absoluteUrl("/voice-message-translator-for-family"),
            },
          ],
        }),
      },
    ],
  }),
  component: FamilyGuide,
});

function FamilyGuide() {
  return (
    <>
      <PageHero
        eyebrow="Guide"
        title="Stay close to family, even across a language gap"
        subtitle="A parent, grandparent or relative abroad who sends voice notes in a language you don't fully speak — here's how to keep that relationship close, in both your own languages."
      />

      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons />
        </Reveal>

        <Section title="A very common gap in immigrant and diaspora families">
          <p>
            It's a familiar shape: grandparents or parents who speak mostly their first language,
            and kids or grandkids who grew up speaking mostly another one. Nobody is fluent enough
            in the other's language for a real conversation — but everyone still sends voice notes,
            because that's genuinely how the relationship happens day to day.
          </p>
          <p>
            Typing into a text translator works for short logistics, but it strips out the thing
            that actually matters in a family voice note — hearing your mother's or grandfather's
            actual voice, tone and warmth, not a wall of translated text.
          </p>
        </Section>

        <Section title="How it fits into an actual family routine" delay={0.04}>
          <Bullets
            items={[
              "They send a voice note the way they always do — no new app, no change on their end.",
              "You share it into ReplyLingo — it's transcribed, translated, and read back to you in seconds.",
              "You record your reply in your own language, out loud, the way you'd naturally talk to them.",
              "ReplyLingo translates it and speaks it back in their language, then hands it to your phone's share sheet to send on WhatsApp like normal.",
            ]}
          />
        </Section>

        <Reveal delay={0.04} className="my-8 grid gap-5 sm:grid-cols-2">
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/hero-app-preview.webp"
              alt="A Punjabi voice message from a mother, translated and read aloud in English by ReplyLingo"
              width={760}
              height={1061}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/stay-close-to-family-anywhere.webp"
              alt="ReplyLingo used to stay close to family across a language and distance gap"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
        </Reveal>

        <Section title="What about languages WhatsApp doesn't even transcribe?" delay={0.04}>
          <p>
            WhatsApp's own Voice Message Transcripts feature only supports a short list of languages
            — Punjabi, for example, isn't covered at all, and coverage differs between iPhone and
            Android for the languages it does support. And even where it works, transcription just
            turns speech into text in the <em>same</em> language — it still doesn't translate.
            Families speaking Punjabi, Tagalog, or dozens of other widely spoken languages get
            nothing from WhatsApp's built-in feature. ReplyLingo covers 100+ languages either way,
            because it's built to translate, not just transcribe.
          </p>
        </Section>

        <Section title="It's not about replacing how your family talks" delay={0.04}>
          <p>
            Nobody has to switch how they communicate — your parents or grandparents keep sending
            voice notes exactly as they do now. ReplyLingo just removes the one thing standing
            between you: the language itself.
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
              to="/translate-whatsapp-voice-message-to-english"
              className="font-medium text-primary underline"
            >
              Translate to English specifically
            </Link>
            <Link
              to="/understand-voice-message-in-another-language"
              className="font-medium text-primary underline"
            >
              Understanding voice messages in another language
            </Link>
            <Link
              to="/voice-message-translator-for-couples"
              className="font-medium text-primary underline"
            >
              In a relationship across languages instead?
            </Link>
          </span>
        </Reveal>

        <Reveal className="surface-card bg-gradient-primary mt-10 flex flex-col items-center gap-4 p-8 text-center text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Say it once. It arrives in their language.
          </h2>
          <p className="max-w-md text-sm text-primary-foreground/90">
            Free to start. No account required.
          </p>
          <DownloadButtons className="[&_a]:bg-white [&_a]:text-primary [&_span]:bg-white/15 [&_span]:text-white" />
        </Reveal>
      </Prose>
    </>
  );
}
