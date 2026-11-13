import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";

const config: GuideConfig = {
  path: "/whatlingo-alternative",
  title: "WhatLingo Alternative: ReplyLingo for Voice Messages",
  description:
    "Looking for a WhatLingo alternative? A factual comparison: what each app does with voice notes, replies and trials, and who should choose which.",
  breadcrumb: "WhatLingo Alternative",
  eyebrow: "Comparison",
  heading: "WhatLingo Alternative: When ReplyLingo Is the Better Fit",
  subtitle:
    "Both apps help with WhatsApp in another language. They differ in how you answer, so the right one depends on how you chat.",
  lastUpdated: "Last updated: November 2026",
  note: "Competitor details come from our October 2026 comparison and may have changed. Check the App Store for current information.",
  published: "2026-11-06",
  modified: "2026-11-06",
  shortAnswer:
    "ReplyLingo is a WhatLingo alternative if you want to answer a voice message with a voice message: you record in your language and it speaks the translation in theirs. WhatLingo is a chat translation app where, as of October 2026, replies are typed. If you mostly read and type, WhatLingo may suit you better.",
  sections: [
    {
      title: "The main difference",
      paragraphs: [
        "Both apps help when someone writes or speaks to you in a language you do not know. ReplyLingo is built around the voice note: you share it in, read and hear it in your language, and send back a voice message in theirs. WhatLingo is built around chat translation, and replies are typed.",
      ],
    },
    {
      title: "Side by side",
      table: {
        minWidth: "36rem",
        headers: ["", "ReplyLingo", "WhatLingo"],
        rows: [
          ["Best for", "Voice notes in both directions", "Chat translation by typing"],
          ["Translates incoming voice notes", "Yes", "Yes"],
          [
            "Reply as a voice message in their language",
            "Yes (55 voice languages)",
            "No, replies are typed",
          ],
          ["Languages", "Translates into 100+", "See its App Store listing"],
          [
            "Free trial",
            "3 days for new subscribers, plus 3 free translations, reset every week",
            "7 days (as of October 2026)",
          ],
        ],
      },
    },
    {
      title: "Who should choose which",
      bullets: [
        "Choose ReplyLingo if family, a partner or colleagues send voice notes and you want to answer by voice in their language.",
        "Choose WhatLingo if you mainly read and type and want chat messages translated.",
        "Try both if you are unsure: each has a free way to start.",
      ],
    },
    {
      title: "Where ReplyLingo falls short",
      bullets: [
        "It handles recorded voice messages, not live calls.",
        "The spoken reply is a computer-generated voice, not your own.",
        "Pro is paid after the trial, and the current price is shown in the app.",
      ],
      links: [
        {
          to: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp",
          label: "Full comparison: ReplyLingo vs WhatLingo vs Transcriber vs Owll",
        },
        {
          to: "/best-whatsapp-voice-message-translator",
          label: "How to choose the best voice message translator",
        },
        {
          to: "/translate-whatsapp-voice-message",
          label: "How to translate a WhatsApp voice message",
        },
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "What is a good WhatLingo alternative?",
      a: "If you want to reply by voice, ReplyLingo: you record in your own language and it speaks the translation in the other person's language. If you want typed chat translation, WhatLingo itself may be the better fit.",
    },
    {
      q: "Does WhatLingo reply by voice?",
      a: "As of our October 2026 comparison, WhatLingo replies are typed. Check its App Store page for the current feature list.",
    },
    {
      q: "Is ReplyLingo cheaper than WhatLingo?",
      a: "We do not list prices here because they change by country and plan. Each price is shown in the App Store before you subscribe.",
    },
    {
      q: "Can I use ReplyLingo with WhatsApp?",
      a: "Yes. Long-press a WhatsApp voice message, tap Share and choose ReplyLingo. It also works with Telegram and any app that can share an audio file.",
    },
  ],
  related: [
    {
      to: "/replylingo-vs-whatlingo-vs-transcriber-for-whatsapp",
      label: "ReplyLingo vs WhatLingo vs Transcriber",
    },
    { to: "/voice-translator-app", label: "Voice translator app" },
    {
      to: "/reply-to-voice-message-in-another-language",
      label: "Reply to a voice message in another language",
    },
  ],
  ctaTitle: "Answer voice notes in their language",
};

export const Route = createFileRoute("/whatlingo-alternative")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
