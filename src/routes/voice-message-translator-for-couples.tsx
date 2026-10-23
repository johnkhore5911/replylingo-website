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

const title = "Voice Message Translator for Couples — ReplyLingo";
const description =
  "Voice message translator for couples who speak different languages. Keep sending voice notes back and forth, each in your own language.";

const faqs = [
  {
    q: "Is this a live call translator?",
    a: "No — ReplyLingo translates voice messages, not live phone or video calls. If your relationship runs on back-and-forth voice notes rather than real-time calls, this is built for exactly that. For live call translation you'd want a different kind of tool.",
  },
  {
    q: "Will it still sound like me, not a robot?",
    a: "The reply you receive is read in a natural AI voice, not a flat text-to-speech monotone — the goal is that it still feels like hearing a person, not a machine.",
  },
  {
    q: "Does my partner need the app too?",
    a: "No. You share their voice note into ReplyLingo, and it translates your spoken reply and hands it back to your phone's share sheet to send however you normally message them — WhatsApp, Telegram, whatever you already use.",
  },
  {
    q: "Is it private? These are personal conversations.",
    a: "Your conversation history stays on your device — ReplyLingo doesn't keep a server-side copy of your voice notes or translations. Audio is sent to the AI providers only for the moment it takes to process each translation. Full detail in the Privacy Policy.",
  },
  {
    q: "What languages does it support?",
    a: "100+ languages, with more added regularly.",
  },
] as const;

export const Route = createFileRoute("/voice-message-translator-for-couples")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/voice-message-translator-for-couples") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/voice-message-translator-for-couples") }],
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
              name: "Voice Message Translator for Couples",
              item: absoluteUrl("/voice-message-translator-for-couples"),
            },
          ],
        }),
      },
    ],
  }),
  component: CouplesGuide,
});

function CouplesGuide() {
  return (
    <>
      <PageHero
        eyebrow="Guide"
        title="Voice message translation for couples across a language gap"
        subtitle="When you're dating — or building a life with — someone who speaks a different language, most of the relationship happens in small daily voice notes. Here's how to keep that natural, in both your own languages."
      />

      <Prose>
        <Reveal className="mx-auto mb-10 max-w-3xl px-0">
          <DownloadButtons />
        </Reveal>

        <Section title="Why text translation isn't quite enough">
          <p>
            Typing into a translator works for logistics — "call me at 8," "did you eat." But a lot
            of what makes a relationship feel close isn't the words alone, it's hearing them: tone,
            warmth, the little pause before someone says something they mean. Voice notes carry
            that. A translated wall of text doesn't.
          </p>
          <p>
            That's the specific gap ReplyLingo is built for — not replacing how you already talk to
            each other, just removing the language barrier from it.
          </p>
        </Section>

        <Section title="How it fits into an actual daily routine" delay={0.04}>
          <Bullets
            items={[
              "They send a voice note in their language, like they always do.",
              "You share it into ReplyLingo — it's transcribed, translated, and read back to you in seconds.",
              "You record your reply in your own language, out loud, the way you'd normally talk to them.",
              "ReplyLingo translates it and speaks it back in their language, then hands it to your phone's share sheet to send however you normally message — WhatsApp, Telegram, whatever you already use.",
            ]}
          />
          <p>
            Nobody has to switch languages, type a message they're not comfortable writing, or wait
            for the other person to be free for a video call. It fits into the exact rhythm a
            long-distance or cross-language relationship already runs on.
          </p>
        </Section>

        <Reveal delay={0.04} className="my-8 grid gap-5 sm:grid-cols-2">
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/reply-in-your-own-language.webp"
              alt="Recording a reply that gets translated back automatically in ReplyLingo"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
          <figure className="surface-card overflow-hidden p-3">
            <img
              src="/screenshots/stay-close-to-family-anywhere.webp"
              alt="ReplyLingo used to stay close across a language and distance gap"
              width={900}
              height={1957}
              loading="lazy"
              className="aspect-[9/17] w-full rounded-[1.4rem] object-cover object-top"
            />
          </figure>
        </Reveal>

        <Section title="What this isn't" delay={0.04}>
          <p>
            To be upfront: ReplyLingo translates voice <em>messages</em>, not live phone or video
            calls in real time. If your relationship runs mostly on scheduled video calls, a
            live-conversation translator is a better fit for that specific moment. If it runs on
            voice notes sent throughout the day — which is how most messaging apps actually get used
            — this is built for exactly that.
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
              to="/translate-voice-messages-any-app"
              className="font-medium text-primary underline"
            >
              Translate a voice message from any app
            </Link>
            <Link
              to="/voice-message-translator-for-family"
              className="font-medium text-primary underline"
            >
              Translator for family across languages
            </Link>
            <Link
              to="/translator-for-long-distance-relationship"
              className="font-medium text-primary underline"
            >
              Translator for a long-distance relationship
            </Link>
            <Link
              to="/reply-to-voice-message-in-another-language"
              className="font-medium text-primary underline"
            >
              Reply to a voice message in another language
            </Link>
          </span>
        </Reveal>

        <Reveal className="surface-card bg-gradient-primary mt-10 flex flex-col items-center gap-4 p-8 text-center text-primary-foreground sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Say it once. It arrives in their language.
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
