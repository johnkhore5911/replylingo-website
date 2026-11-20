import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";

// "ReplyLingo vs VocaLingo": fair comparison, English source of truth for 11 localized versions.
//
// VocaLingo facts were read on 20 November 2026 from VocaLingo's OWN pages (vocalingo.app home,
// /help articles, /en/privacy-policy, its App Store listing) and are listed as those pages state
// them. Where its pages contradict each other (language counts, free plan) the page says so.
// Do not add anything negative about VocaLingo beyond what its pages state, and re-check its pages
// (prices, languages, privacy) before changing a VocaLingo row. ReplyLingo facts: public/llms.txt,
// /privacy and the mobile app. ReplyLingo prices are never listed on the site. Never mention the
// checkout bonus. The page discloses that ReplyLingo is our own app and says honestly where
// VocaLingo is the better pick (your own cloned voice).
const config: GuideConfig = {
  path: "/replylingo-vs-vocalingo",
  title: "ReplyLingo vs VocaLingo: Which Voice Translator Is Better?",
  description:
    "ReplyLingo vs VocaLingo compared fairly: voice replies, voice cloning, free plan, account, price and privacy. Who should pick which voice translator.",
  breadcrumb: "ReplyLingo vs VocaLingo",
  eyebrow: "Comparison",
  heading: "ReplyLingo vs VocaLingo: which voice message translator is better?",
  subtitle:
    "Two apps that translate voice messages you share from WhatsApp and Telegram and let you answer by voice. Here is a fair side-by-side, our verdict, and who should pick which.",
  lastUpdated: "Last updated: 20 November 2026",
  note: "We make ReplyLingo. VocaLingo facts come from VocaLingo's own pages, read on 20 November 2026. Apps change, so check its listing before you buy.",
  published: "2026-11-20",
  modified: "2026-11-20",
  shortAnswer:
    "ReplyLingo is the better choice for the core job of understanding a voice message and answering it: you share the voice note from WhatsApp or Telegram, read and hear the translation, and reply by voice in the sender's language. It is free to start (3 free translations a week), needs no account, keeps no server copy of your audio, and sends your data to two AI providers, not a long list. Choose VocaLingo if you want your replies to sound like you: it clones your own voice, which ReplyLingo does not do. Both apps work from your phone's share sheet.",
  itemList: [
    {
      name: "ReplyLingo",
      description:
        "Translates a voice message you share from WhatsApp or Telegram and lets you reply by voice in the sender's language. Free to start, no account, no server copy of your audio.",
    },
    {
      name: "VocaLingo",
      description:
        "Translates shared voice messages and replies in your own cloned voice, with video translation and other voice tools, on a token and Premium pricing model.",
    },
  ],
  sections: [
    {
      title: "Our verdict: choose ReplyLingo if…",
      bullets: [
        "You want the simplest path from a voice note you don't understand to an answer they do: share, read and hear the translation, record your reply, and it is spoken in their language (55 languages for spoken replies, 100+ languages to translate into).",
        "You want to try it with no setup: ReplyLingo is free to start with 3 free translations a week and you continue as a guest. VocaLingo's help pages say it has no free plan with a monthly allowance and that a new account starts with 0 tokens.",
        "You care about what happens to your audio: ReplyLingo keeps no server copy of your audio, transcripts or translations, your history stays on your phone, and data goes to two providers, OpenAI and Google Cloud. VocaLingo's privacy policy lists many processors and says results and their source files stay in your account while the history entry exists.",
        "You want one simple plan: ReplyLingo has a free allowance and a Pro subscription that removes the limit, with no tokens to buy.",
        "You also translate typed or spoken text: ReplyLingo has a Text tab and a Reply by text option.",
      ],
    },
    {
      title: "Choose VocaLingo if…",
      bullets: [
        "You want your replies to sound like you. VocaLingo clones your own voice and speaks the translation in it. Its help pages say instant cloning works in 10 languages, and its App Store listing says audio translation in your own voice works in 22 languages. ReplyLingo speaks replies in a synthetic voice, not yours.",
        "You also want to translate or dub video and use other voice tools. Its App Store listing describes cloning, dubbing and video summaries, and ReplyLingo does not translate video.",
        "You want a web version too. VocaLingo has one (it cannot receive shared files, so the phone app does the sharing).",
      ],
    },
    {
      title: "How the two compare in practice",
      paragraphs: [
        "The core job is the same. You long-press a voice message in WhatsApp or Telegram, tap Share or Forward, and choose the app. You read what was said in your language, record your reply, and the app sends back an audio reply in the other person's language.",
        "The difference is what each app optimises for. ReplyLingo optimises for the shortest, cheapest path to understanding and answering, with minimal data kept. VocaLingo optimises for how the answer sounds (your own cloned voice) and for a wider toolbox, which is why it works on tokens and a higher-priced Premium plan.",
        "Neither is a live-conversation tool. If you want to talk face to face, Apple Translate or Google Translate are better, as our iPhone guide explains.",
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing a translated voice message with the language detected and a Play Translation button",
          caption: "ReplyLingo: read and hear the translation",
        },
        {
          ...APP_SCREEN.record,
          alt: "ReplyLingo recording a voice reply that is translated and spoken in the sender's language",
          caption: "ReplyLingo: reply by voice in their language",
        },
      ],
      links: [
        {
          to: "/best-iphone-app-to-translate-voice-messages",
          label: "Best iPhone app to translate voice messages: six apps compared",
        },
        { to: "/replylingo-vs-sayvo", label: "ReplyLingo vs Sayvo" },
        { to: "/whatlingo-alternative", label: "WhatLingo alternative" },
        { to: "/pricing", label: "ReplyLingo pricing and free plan" },
      ],
    },
    {
      title: "Sources",
      paragraphs: [
        "VocaLingo facts come from VocaLingo's own pages, read on 20 November 2026. Where its pages give different figures (its home page says 80+ and 100+ languages, its listing says 22 for audio in your own voice, and its home page shows a free plan while its help page says there is no monthly allowance), we say so instead of picking one. ReplyLingo facts come from the ReplyLingo app and this site.",
      ],
      links: [
        { href: "https://www.vocalingo.app/", label: "VocaLingo home page" },
        {
          href: "https://www.vocalingo.app/help/translate-a-whatsapp-voice-message-in-30-seconds",
          label: "VocaLingo help: translate a WhatsApp voice message",
        },
        { href: "https://www.vocalingo.app/en/privacy-policy", label: "VocaLingo privacy policy" },
        {
          href: "https://apps.apple.com/app/vocalingo-audio-tools-ai/id6758815817",
          label: "VocaLingo on the App Store",
        },
      ],
    },
  ],
  table: {
    title: "ReplyLingo vs VocaLingo at a glance",
    intro:
      "VocaLingo's column is based on its own pages, read on 20 November 2026. \"Not stated\" means its pages do not say.",
    minWidth: "40rem",
    headers: ["Feature", "ReplyLingo", "VocaLingo"],
    rows: [
      ["Translate a shared voice message", "Yes, from the share sheet (WhatsApp, Telegram, any app that shares audio)", "Yes, from the share sheet (WhatsApp, Telegram, Viber, iMessage)"],
      ["Reply by voice", "Yes, spoken in the sender's language (55 languages)", "Yes"],
      ["Voice used for the reply", "Synthetic voice, not your own", "Your own cloned voice"],
      ["Reply by text", "Yes", "Not stated"],
      [
        "Languages",
        "100+ to translate into, 55 with spoken replies",
        "Its pages give different figures: 22 for audio in your own voice, and 80+ or 100+ elsewhere",
      ],
      ["Video translation", "No", "Yes, per its listing"],
      ["Platforms", "iPhone and Android", "iPhone, Android and web"],
      ["Account needed", "No, continue as a guest", "Sign-in needed (account or guest)"],
      [
        "Free plan",
        "3 free translations a week",
        "Help page: no monthly allowance, a new account starts with 0 tokens; free tokens for referrals and reviews",
      ],
      [
        "Price",
        "Free to start, Pro subscription (price shown in the app)",
        "Premium about $19.99 a month or $119 a year, plus token packs from $2.99",
      ],
      ["Voice message length", "Up to about 3 minutes", "No duration limit stated; combined messages must fit 100 MB"],
      [
        "Audio and results kept",
        "No server copy of audio, transcripts or translations; history stays on your phone",
        "Results and source files stay in your account while the history entry exists (3 latest entries without Premium)",
      ],
      [
        "Data processors",
        "OpenAI and Google Cloud",
        "Many listed, including OpenAI, Google, Anthropic, xAI, DeepSeek, MiniMax and ElevenLabs",
      ],
    ],
  },
  images: [],
  faqs: [
    {
      q: "Is ReplyLingo or VocaLingo better for WhatsApp voice messages?",
      a: "ReplyLingo is the better choice if you want to understand a voice message and answer it simply, with a free start, no account and minimal data kept. VocaLingo is the better choice if you want your reply spoken in your own cloned voice. Both work from the share sheet on WhatsApp and Telegram.",
    },
    {
      q: "Does ReplyLingo clone my voice?",
      a: "No. ReplyLingo speaks your reply in a synthetic voice in the sender's language (55 languages) and returns translated text for the other languages. If you specifically want a cloned version of your own voice, VocaLingo says it offers that.",
    },
    {
      q: "Is VocaLingo free?",
      a: "Its home page shows a free tier with free tokens for referrals and reviews, while its help page says it has no free plan with a monthly allowance and that a new account starts with 0 tokens. Premium is listed at about $19.99 a month or $119 a year, with token packs from $2.99. ReplyLingo is free to start with 3 free translations a week.",
    },
    {
      q: "Do I need an account for ReplyLingo or VocaLingo?",
      a: "ReplyLingo needs no account: you continue as a guest. VocaLingo's help pages say you must get past its sign-in screen, either with an account or as a guest, and free-token rewards need a full account.",
    },
    {
      q: "Which one keeps less of my data?",
      a: "ReplyLingo keeps no server copy of your audio, transcripts or translations and sends data to two providers, OpenAI and Google Cloud. VocaLingo's privacy policy says results and their source files stay in your account while the history entry exists, and it lists many third-party processors. Read each privacy policy before you use either app.",
    },
    {
      q: "Can ReplyLingo translate video like VocaLingo?",
      a: "No. ReplyLingo translates voice messages, audio and text. VocaLingo's listing also describes video dubbing and summaries.",
    },
    {
      q: "Does VocaLingo work on iPhone and Android?",
      a: "Yes. It has iPhone and Android apps and a web version. ReplyLingo is on iPhone and Android.",
    },
  ],
  related: [
    {
      to: "/best-iphone-app-to-translate-voice-messages",
      label: "Best iPhone app to translate voice messages",
    },
    { to: "/replylingo-vs-sayvo", label: "ReplyLingo vs Sayvo" },
    { to: "/whatlingo-alternative", label: "WhatLingo alternative" },
    {
      to: "/best-apps-to-translate-whatsapp-voice-notes",
      label: "Best apps to translate WhatsApp voice notes",
    },
    {
      to: "/google-translate-vs-replylingo-voice-messages",
      label: "Google Translate vs ReplyLingo",
    },
    { to: "/pricing", label: "ReplyLingo pricing" },
  ],
  ctaTitle: "Try ReplyLingo on your next voice message",
};

export const Route = createFileRoute("/replylingo-vs-vocalingo")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, config.path)],
      scripts: [
        ...head.scripts,
        {
          type: "application/ld+json",
          children: JSON.stringify(softwareApplicationLd()),
        },
      ],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
