import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/multilingual-voicemail-greeting",
  title: "Multilingual Voicemail Greeting: Same Message, Any Language",
  description:
    "How to make a voicemail greeting or voice message in several languages: say it in your language, pick the target language and get the spoken version.",
  breadcrumb: "Multilingual Voicemail Greeting",
  eyebrow: "Guide",
  heading: "How to Make a Multilingual Voicemail Greeting",
  subtitle:
    "You speak only your own language. ReplyLingo turns the message into a spoken version in each other language, ready to share.",
  lastUpdated: "Last updated: November 2026",
  published: "2026-11-06",
  modified: "2026-11-06",
  shortAnswer:
    "To make a voicemail greeting in several languages, record your message in your own language in ReplyLingo's Record tab, choose the language you want, and play the translated voice message it produces. Repeat with the next language, then share each audio file. ReplyLingo makes the audio; whether you can upload it as your voicemail greeting depends on your carrier or phone system.",
  howTo: {
    name: "How to make a voicemail greeting in several languages",
    steps: [
      "Write down your greeting in your own language: who you are, when you will call back, any other number.",
      "Open the Record tab in ReplyLingo and choose the first target language.",
      "Record the greeting in your own language and play the translated preview.",
      "Share the voice message to a place you can keep it, such as Files or your email.",
      "Repeat for each other language, then check how your carrier or phone system accepts a greeting.",
    ],
  },
  sections: [
    {
      title: "What you can and cannot do",
      bullets: [
        "You can create a spoken version of your greeting in each language ReplyLingo offers voice replies in (55 languages), without speaking those languages yourself.",
        "You always record in your own language. ReplyLingo does not reuse one recording for several languages: pick the language, record, and repeat for the next.",
        "ReplyLingo does not set your voicemail greeting for you. Carriers and business phone systems each have their own way: some accept an uploaded audio file, others only record over a phone call.",
        "The voice is computer-generated. It will not sound like you.",
      ],
    },
    {
      title: "Step by step",
      numbered: true,
      steps: [
        {
          heading: "Make one version per language",
          items: [
            "Keep the greeting short: your name or business, when you call back, and what to do next. A short script translates more cleanly.",
            "Open ReplyLingo and go to the Record tab. Tap the language picker and choose the language of the first version.",
            "Tap to start recording and read your greeting in your own language at a normal pace.",
            "Stop and wait a few seconds. Play the preview of the translated voice message.",
            "If something sounds wrong, record again. Numbers, names and addresses deserve a second listen.",
            "Share the audio to Files, email or another app so you can keep it. Repeat from step 2 with the next language.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.record,
          alt: "ReplyLingo Record tab: choose the language, record your message and preview the translated voice",
          caption: "Choose the language, record, and preview the spoken version.",
        },
      ],
    },
    {
      title: "Getting the greeting onto your voicemail",
      paragraphs: [
        "Check your carrier's voicemail settings or your business phone system first. If it lets you upload an audio file, use the file you saved. If it only records by phone, ReplyLingo cannot enter the audio for you; ask your provider whether a file upload is available.",
        "A single greeting that plays several languages one after another needs the audio joined into one file, which ReplyLingo does not do. Some phone systems offer a separate greeting per language or a language menu instead.",
      ],
    },
    {
      title: "Other places to use the same audio",
      bullets: [
        "A welcome voice message for customers or guests who speak another language.",
        "A short voice note sent in a chat or by email, in the other person's language.",
        "An announcement for a shared household, a class or a small team.",
      ],
      links: [
        {
          to: "/reply-to-voice-message-in-another-language",
          label: "Reply to a voice message in another language",
        },
        {
          to: "/voice-message-translator-for-business",
          label: "Voice message translator for business",
        },
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can I record my voicemail greeting once and get it in other languages?",
      a: "You record in your own language each time. For every extra language you choose that language in the Record tab, record the same greeting and get the translated voice message. You never have to speak the other languages.",
    },
    {
      q: "Does ReplyLingo change my voicemail for me?",
      a: "No. It creates the audio. Whether you can upload it as your greeting depends on your carrier or phone system, so check what they accept.",
    },
    {
      q: "Which languages can the greeting be spoken in?",
      a: "ReplyLingo translates into 100+ languages, and voice replies are available in 55 of them. For the others you get the translated text only.",
    },
    {
      q: "Will it sound like my voice?",
      a: "No. The spoken version uses a computer-generated voice, not a recording of your own voice.",
    },
    {
      q: "Is it free?",
      a: "You can try it free with 3 free translations, reset every week. A Pro subscription removes the limit, and new subscribers get a 3-day free trial.",
    },
  ],
  related: [
    { to: "/voice-translator-app", label: "Voice translator app" },
    {
      to: "/how-to-translate-a-voice-message",
      label: "How to translate a voice message from any app",
    },
    { to: "/languages", label: "Languages ReplyLingo supports" },
  ],
  ctaTitle: "Make your greeting in another language",
};

export const Route = createFileRoute("/multilingual-voicemail-greeting")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
