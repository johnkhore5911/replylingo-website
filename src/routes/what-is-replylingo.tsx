import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/what-is-replylingo",
  title: "What Is ReplyLingo? Voice Message Translator App Explained",
  description:
    "ReplyLingo translates voice messages from WhatsApp, Telegram and more. What it does, who it is for, languages, price, free plan, limits and privacy.",
  breadcrumb: "What Is ReplyLingo?",
  eyebrow: "About the app",
  heading: "What Is ReplyLingo?",
  subtitle:
    "The facts in one place: what the app does, who it is for, which phones and languages it supports, what it costs and what it cannot do.",
  lastUpdated: "Last updated: November 2026",
  published: "2026-11-01",
  modified: "2026-11-01",
  shortAnswer:
    "ReplyLingo is a voice message translator app for iPhone and Android. You share a voice message from WhatsApp, Telegram or any app that can share audio, and it detects the language, writes out what was said, translates it into your language and reads the translation aloud. You can then record a reply in your own language, and ReplyLingo speaks it in the sender's language so you can send it back as a voice message. It is free to start with 3 translations, and a Pro subscription removes the limit.",
  sections: [
    {
      title: "What ReplyLingo does",
      bullets: [
        "Detects the language of a voice message automatically, so you do not need to know what it is.",
        "Shows a written transcript in the original language, and the translation in your language. Tap Show original to switch between them.",
        "Reads the translation aloud with a natural voice.",
        "Lets you record a reply in your own language, translates it, speaks it in the sender's language and lets you preview it before you send it.",
        "Keeps your past translations in a History tab on your device, which you can open offline.",
      ],
    },
    {
      title: "Who it is for",
      bullets: [
        "People who receive voice notes in a language they do not speak: from a partner, relatives, colleagues, tenants, staff or customers.",
        "Families spread across countries, where grandparents or in-laws prefer to talk rather than type.",
        "Anyone who wants to answer a voice message in the sender's language without learning it.",
      ],
      paragraphs: [
        "It is built for recorded voice messages. It is not a live interpreter for a conversation happening in the same room, and it is not a dictation app for typing by voice.",
      ],
    },
    {
      title: "How it works",
      numbered: true,
      steps: [
        {
          heading: "Four steps",
          items: [
            "Install ReplyLingo from the App Store or Google Play and continue as a guest. No sign-up is needed.",
            "In the chat app, long-press the voice message, tap Share and choose ReplyLingo.",
            "Read the transcript and translation, and listen to the translation in your language.",
            "Record your reply in your own language, preview the translated voice, and send it back through the same chat.",
          ],
        },
      ],
      screenshot: [
        {
          src: "/screenshots/share-directly-from-whatsapp.webp",
          width: 900,
          height: 1957,
          alt: "Sharing a WhatsApp voice message to ReplyLingo from the phone's share sheet",
          caption: "Share the voice note from the chat.",
        },
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing a translated voice message with the detected language and a Play Translation button",
          caption: "Read it and hear it in your language.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording a voice reply in ReplyLingo that is translated and spoken in the sender's language",
          caption: "Reply by voice in your own language.",
        },
      ],
    },
    {
      title: "Supported phones and apps",
      paragraphs: [
        "ReplyLingo is available for iPhone on the App Store and for Android on Google Play. It works through the normal share menu of each phone, so it works with WhatsApp, Telegram, iMessage and Signal, and with any other app that lets you share or save a voice message as an audio file.",
        "Some apps keep voice messages inside the app and offer no Share, Forward or Save option. Instagram, Messenger and Viber are examples, and there ReplyLingo needs a workaround, which our guides explain.",
      ],
      links: [
        { to: "/how-to-translate-a-voice-message", label: "How to translate a voice message from any app" },
        { to: "/translate-voice-messages-any-app", label: "App by app: where voice messages can be shared from" },
      ],
    },
    {
      title: "Languages",
      paragraphs: [
        "ReplyLingo translates into 100+ languages (110 in the app's language list) and detects the spoken language automatically. Voice replies are available in 55 of them; in the others you get the translated text. The app's own screens are translated into many languages, including Arabic, French, German, Hindi, Italian, Dutch, Polish, Portuguese, Punjabi, Spanish, Turkish and Urdu.",
        "You choose the language you want translations in under Preferred Translation Language in Settings.",
      ],
    },
    {
      title: "Price and free plan",
      bullets: [
        "Free to start: you get 3 free translations with no payment details. They are a one-time allowance and do not reset. A voice note you share costs half a translation and a reply you record costs one.",
        "On the free plan, a reply you record ends with a short spoken ReplyLingo tag. Pro removes it.",
        "Pro is a subscription, billed through the App Store or Google Play. It removes the free limit. The current price, and any free trial available to you, is shown in the app before you subscribe, and it can differ by country.",
        "You can cancel at any time in your App Store or Google Play subscription settings.",
      ],
      links: [
        { to: "/free-voice-message-translator-app", label: "Free voice message translator app: what you get for free" },
      ],
    },
    {
      title: "Limits you should know about",
      bullets: [
        "Voice messages work best up to about three minutes. For a longer one, ReplyLingo translates the first three minutes and tells you so.",
        "It needs an internet connection to translate or record. Past translations in History can be opened offline.",
        "Like any speech recognition, accuracy drops with background noise, fast speech, strong accents and mixed languages. Names, places and numbers are the words most worth double-checking. For money, health or legal details, confirm with the sender.",
        "The spoken reply uses a computer-generated voice. It is not a recording of your own voice.",
      ],
    },
    {
      title: "Privacy",
      paragraphs: [
        "Your conversation history stays on your device, and ReplyLingo does not keep a server-side copy of your audio, transcripts or translations. The audio is sent to AI providers (OpenAI and Google Cloud) only for the moment it takes to process the translation you asked for. The full details are in the privacy policy.",
      ],
      links: [{ to: "/privacy", label: "Privacy policy" }],
    },
    {
      title: "Official website and contact",
      paragraphs: [
        "The official website is replylingo.com. The app is published on the App Store and Google Play under the name ReplyLingo. Questions and bug reports go through the support page.",
      ],
      links: [{ to: "/support", label: "Support" }],
    },
  ],
  images: [],
  faqs: [
    {
      q: "What does ReplyLingo do?",
      a: "It translates voice messages. You share a voice note to the app, and it detects the language, transcribes it, translates it into your language and reads it aloud. You can then reply by voice in your own language, and ReplyLingo speaks the reply in the sender's language.",
    },
    {
      q: "Is ReplyLingo free?",
      a: "It is free to start: you get 3 free translations with no payment details, and they do not reset. A voice note you share costs half a translation and a reply you record costs one. A Pro subscription removes the limit, and the current price is shown in the app.",
    },
    {
      q: "Does ReplyLingo work with WhatsApp?",
      a: "Yes. Long-press a WhatsApp voice message, tap Share and choose ReplyLingo. It works the same on iPhone and Android.",
    },
    {
      q: "Is ReplyLingo available on Android and iPhone?",
      a: "Yes. It is on Google Play for Android and on the App Store for iPhone.",
    },
    {
      q: "Is ReplyLingo a live translator?",
      a: "No. It is built for recorded voice messages that you share into the app, not for interpreting a conversation as it happens.",
    },
    {
      q: "Is ReplyLingo private?",
      a: "Your conversation history stays on your device and ReplyLingo keeps no server-side copy of your audio, transcripts or translations. The audio goes to AI providers (OpenAI and Google Cloud) only while a translation is processed.",
    },
  ],
  related: [
    { to: "/how-to-translate-a-voice-message", label: "How to translate a voice message" },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
    { to: "/free-voice-message-translator-app", label: "Free voice message translator app" },
    { to: "/voice-message-translator-app-iphone-android", label: "Voice message translator for iPhone and Android" },
  ],
  ctaTitle: "Try ReplyLingo on your next voice message",
};

export const Route = createFileRoute("/what-is-replylingo")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, config.path)],
      scripts: [
        ...head.scripts,
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["MobileApplication", "SoftwareApplication"],
            name: "ReplyLingo",
            alternateName: "ReplyLingo Voice Message Translator",
            operatingSystem: "iOS, Android",
            applicationCategory: "UtilitiesApplication",
            description:
              "ReplyLingo translates voice messages from WhatsApp, Telegram and other apps. It transcribes the audio, translates it into your language, reads it aloud and lets you reply by voice in the sender's language.",
            url: absoluteUrl("/what-is-replylingo"),
            image: absoluteUrl("/og-image.jpg"),
            screenshot: absoluteUrl("/screenshots/hero-app-preview2.webp"),
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD", category: "Freemium" },
            downloadUrl: [
              "https://apps.apple.com/app/id6796236720",
              "https://play.google.com/store/apps/details?id=com.johnnykhore.replylingo",
            ],
          }),
        },
      ],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
