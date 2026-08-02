import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, FileText, LifeBuoy, Trash2, ArrowRight } from "lucide-react";
import { PageHero } from "../components/site/PageShell";
import { Reveal } from "../components/site/Reveal";

const title = "ReplyLingo — AI Voice Message Translation";
const description =
  "ReplyLingo translates voice messages instantly with AI. Find our privacy policy, terms, support and account deletion requests.";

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
        eyebrow="iOS & Android"
        title="Understand every voice message"
        subtitle="ReplyLingo uses AI to translate voice messages in seconds — private, accurate and beautifully simple."
      />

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
