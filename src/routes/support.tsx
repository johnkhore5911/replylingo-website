import { createFileRoute } from "@tanstack/react-router";
import { Bug, Sparkles, MessageCircle, Mail, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHero, Prose } from "../components/site/PageShell";
import { Reveal } from "../components/site/Reveal";
import { absoluteUrl } from "../lib/site";

const title = "Support — ReplyLingo";
const description =
  "Need help with ReplyLingo? Report a bug, request a feature, read the FAQ or contact our team directly.";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/support") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/support") }],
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
    ],
  }),
  component: SupportPage,
});

const cards = [
  {
    icon: Bug,
    title: "Report a Bug",
    body: "Something not working? Send us the details and we'll fix it fast.",
    subject: "ReplyLingo — Bug Report",
  },
  {
    icon: Sparkles,
    title: "Feature Request",
    body: "Have an idea that would make ReplyLingo better? We'd love to hear it.",
    subject: "ReplyLingo — Feature Request",
  },
  {
    icon: MessageCircle,
    title: "General Support",
    body: "Questions about your account, subscription or translations.",
    subject: "ReplyLingo — General Support",
  },
] as const;

const faqs = [
  {
    q: "How do I translate voice messages?",
    a: "Open ReplyLingo, import or record the voice message you want to understand, pick your target language and tap translate. The AI transcribes, translates and can read the reply back out loud in seconds.",
  },
  {
    q: "How do subscriptions work?",
    a: "Premium is a recurring subscription billed through the App Store or Google Play. It renews automatically at the end of each period unless you cancel beforehand.",
  },
  {
    q: "How do I cancel Premium?",
    a: "Cancel anytime from your Apple App Store subscription settings or your Google Play subscription settings. Premium stays active until the end of the current billing period.",
  },
  {
    q: "How many languages are supported?",
    a: "ReplyLingo supports a wide range of major world languages for both translation and speech generation, and we keep adding more with each update.",
  },
  {
    q: "Does ReplyLingo work with WhatsApp?",
    a: "Yes. You can share or import a voice message from WhatsApp and other messaging apps into ReplyLingo to translate it.",
  },
  {
    q: "How do I delete my data?",
    a: "Conversation history is stored locally on your device and can be deleted inside the app at any time. To delete your account information, email support@replylingo.com.",
  },
] as const;

function SupportPage() {
  return (
    <>
      <PageHero eyebrow="Support" title="Need Help?" subtitle="We're here to help." />

      <div className="mx-auto grid max-w-5xl gap-5 px-5 sm:grid-cols-3">
        {cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.06}>
            <a
              href={`mailto:support@replylingo.com?subject=${encodeURIComponent(card.subject)}`}
              className="surface-card flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="bg-gradient-primary grid h-12 w-12 place-items-center rounded-2xl text-primary-foreground">
                <card.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-semibold">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
            </a>
          </Reveal>
        ))}
      </div>

      <Prose>
        <Reveal className="mt-16 mb-6 text-center">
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

        <Reveal className="surface-card mt-10 p-7 text-center sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Still need a hand?</h2>
          <p className="mt-2 font-semibold">John Khore</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href="mailto:support@replylingo.com"
              className="flex items-center justify-center gap-2.5 rounded-3xl bg-secondary px-5 py-4 text-sm font-medium transition-colors hover:bg-accent"
            >
              <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate">support@replylingo.com</span>
            </a>
            <a
              href="tel:+919056653906"
              className="flex items-center justify-center gap-2.5 rounded-3xl bg-secondary px-5 py-4 text-sm font-medium transition-colors hover:bg-accent"
            >
              <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate">+91 9056653906</span>
            </a>
          </div>
          <a
            href="mailto:support@replylingo.com?subject=ReplyLingo%20Support"
            className="bg-gradient-primary mt-7 inline-flex w-full items-center justify-center rounded-3xl px-8 py-5 text-base font-semibold text-primary-foreground shadow-lift transition-transform duration-300 hover:scale-[1.02] sm:w-auto"
          >
            Contact Support
          </a>
        </Reveal>
      </Prose>
    </>
  );
}