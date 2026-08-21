import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  FileText,
  LifeBuoy,
  Trash2,
  ArrowRight,
  Mic,
  Languages,
  Send,
} from "lucide-react";
import { PageHero } from "../components/site/PageShell";
import { Reveal } from "../components/site/Reveal";
import { DownloadButtons } from "../components/site/DownloadButtons";

const title = "ReplyLingo — Understand Any Voice Message, Reply in Your Language";
const description =
  "Someone sent you a voice message translated with ReplyLingo. Get the app to understand voice messages in any language and reply in your own, instantly.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const steps = [
  {
    icon: Mic,
    title: "Receive a voice message",
    body: "Get a voice note in a language you don't speak — from WhatsApp or anywhere else.",
  },
  {
    icon: Languages,
    title: "ReplyLingo translates it",
    body: "AI transcribes, translates and reads it back to you in seconds, in your language.",
  },
  {
    icon: Send,
    title: "Reply in your own language",
    body: "Record your reply and ReplyLingo translates your voice back for them to hear.",
  },
] as const;

const cards = [
  {
    to: "/privacy",
    icon: ShieldCheck,
    title: "Privacy Policy",
    body: "How we handle voice messages, authentication and analytics.",
  },
  {
    to: "/terms",
    icon: FileText,
    title: "Terms of Service",
    body: "The rules for using ReplyLingo and its subscriptions.",
  },
  {
    to: "/support",
    icon: LifeBuoy,
    title: "Support",
    body: "Report a bug, request a feature or ask us anything.",
  },
  {
    to: "/delete-account",
    icon: Trash2,
    title: "Delete Account",
    body: "Request deletion of your account and associated data.",
  },
] as const;

function Index() {
  return (
    <>
      <PageHero
        eyebrow="iOS · Android coming soon"
        title="Understand any voice message. Reply in your own language."
        subtitle="ReplyLingo uses AI to translate voice messages in seconds — private, accurate and beautifully simple. If someone just sent you a message translated with ReplyLingo, this is the app that made it happen."
      />

      <Reveal className="mx-auto -mt-2 mb-16 max-w-3xl px-5 sm:mb-20">
        <DownloadButtons />
      </Reveal>

      <div className="mx-auto mb-20 max-w-5xl px-5 sm:mb-24">
        <Reveal>
          <h2 className="text-center text-2xl font-semibold sm:text-3xl">How it works</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="surface-card flex h-full flex-col p-7">
                <span className="bg-gradient-primary grid h-12 w-12 place-items-center rounded-2xl text-primary-foreground">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-5 px-5 sm:grid-cols-2">
        {cards.map((card, i) => (
          <Reveal key={card.to} delay={i * 0.06}>
            <Link
              to={card.to}
              className="surface-card group flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="bg-gradient-primary grid h-12 w-12 place-items-center rounded-2xl text-primary-foreground">
                <card.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-semibold">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Open
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
