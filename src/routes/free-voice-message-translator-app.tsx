import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";
import { hreflangSet } from "../content/i18n";
import { absoluteUrl } from "../lib/site";

const config: GuideConfig = {
  path: "/free-voice-message-translator-app",
  title: "Free Voice Message Translator App — ReplyLingo",
  description:
    "Free voice message translator app for iPhone and Android: ReplyLingo gives 3 free translations, reset every week, in 100+ languages.",
  breadcrumb: "Free Voice Message Translator App",
  eyebrow: "Guide",
  heading: "A free voice message translator app",
  subtitle:
    "What you can translate for free, what costs money, and the honest trade-offs between the free options.",
  shortAnswer:
    "Yes, there is a free voice message translator app: ReplyLingo is free to start on iPhone and Android, with 3 free translations, reset every week, and no payment details needed. It translates into 100+ languages, with voice replies in 55, and gives you a transcript, a spoken translation and the ability to reply by voice. A Pro subscription removes the limit for people who use it every day.",
  sections: [
    {
      title: "Is there a free voice message translator app?",
      paragraphs: [
        "There are several ways to translate a voice message for free, but they are not equal. Some only transcribe, some only translate typed text, and some need you to do half the work by hand. A voice message translator has to do three things in a row: turn speech into text, translate that text, and give it back to you in a way you can use.",
        "ReplyLingo does all three in one step and is free to start. It is aimed at the everyday case: a relative, friend or partner who sends voice notes in a language you don't speak, and you want to understand them and answer without typing.",
      ],
    },
    {
      title: "What you get for free",
      bullets: [
        "3 free translations, reset every week, with no payment details needed.",
        "Automatic detection of the spoken language, across 100+ languages.",
        "A written transcript plus a natural voice reading the translation aloud.",
        "The ability to record a reply in your own language and have it translated and spoken in theirs.",
        "Works with WhatsApp, Telegram, iMessage, Signal and any app that lets you share or save the voice message as an audio file. Instagram, Messenger and Viber need a workaround, which our guides explain.",
        "On the free plan, a reply you record ends with a short spoken ReplyLingo tag. Pro removes it.",
        "A History screen with your past translations, which you can open offline and play back.",
      ],
    },
    {
      title: "How to start for free, step by step",
      numbered: true,
      steps: [
        {
          heading: "Your first translation",
          items: [
            "Download ReplyLingo from the App Store or Google Play. No sign-up is needed: continue as a guest.",
            "Open a voice message in WhatsApp or any messaging app and tap Share or Forward.",
            "Choose ReplyLingo from your phone's share sheet.",
            "Read the transcript and listen to the translation in your language.",
            "Record a reply in your own language if you want to answer back. ReplyLingo translates it and speaks it in the other person's language.",
            "Send the translated reply through the same chat from the share sheet.",
          ],
        },
      ],
      screenshot: {
        ...APP_SCREEN.translate,
        alt: "Free voice message translator app: ReplyLingo showing a detected language, Translation Complete and a Play Translation button",
        caption: "Your first translation takes a few seconds.",
      },
    },
    {
      title: "When Pro makes sense",
      paragraphs: [
        "The 3 free translations, reset every week, are enough to try the app on real messages. If you talk to someone in another language regularly, you will use them up, and Pro removes the limit.",
        "Start free and upgrade only if you need more than the 3 free translations, reset every week. Pro removes the limit. The current price is shown in the app before you subscribe, and nothing is charged unless you choose to.",
      ],
    },
    {
      title: "Other free ways to translate a voice message",
      paragraphs: [
        "There is a fully free manual method: play the voice message, type out what you hear and paste the text into a text translator. It costs nothing, but it is slow, and it only works if you can already pick out enough of the language to transcribe it.",
        "WhatsApp's own Voice Message Transcripts feature is also free, but it converts speech to text in the same language it was spoken, so a Spanish voice note becomes Spanish text. It is transcription, not translation, and its language coverage is limited.",
        "ReplyLingo sits between these: it automates the transcribing and translating so it takes seconds, and it is free for everyday, light use.",
      ],
    },
    {
      title: "Is a free translator accurate and private?",
      screenshot: {
        ...APP_SCREEN.history,
        alt: "ReplyLingo history screen on a free voice message translator app, with saved translations you can replay in the original and translated voice",
        caption: "Your history stays on your device.",
      },
      paragraphs: [
        "ReplyLingo uses modern AI speech recognition and translation, and it handles natural conversational speech well. Heavy background noise can lower accuracy, as it does for any speech-to-text system, so for anything important it is worth double-checking key details.",
        "On privacy, your conversation history stays on your device. ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations. Voice data is sent to OpenAI and Google Cloud only while a translation is being processed.",
      ],
    },
  ],
  table: {
    title: "Free options compared",
    intro: "Here is how the free ways to deal with a foreign-language voice message stack up.",
    headers: ["Option", "Cost", "Translates a voice message?", "Effort"],
    rows: [
      [
        "ReplyLingo",
        "Free to start, 3 free translations, reset every week; Pro removes the limit",
        "Yes, 100+ languages, with spoken playback and voice replies in 55",
        "Share the audio, a few seconds",
      ],
      [
        "Typing it out, then a text translator",
        "Free",
        "Only if you can transcribe it yourself",
        "Slow and manual",
      ],
      [
        "WhatsApp Voice Message Transcripts",
        "Free",
        "No, same-language text only, limited languages",
        "Switch it on in WhatsApp",
      ],
      [
        "Google Translate",
        "Free",
        "Not directly, it needs a transcript first",
        "Type or paste the text",
      ],
    ],
  },
  images: [
    {
      src: "/screenshots/translate-voice-messages.webp",
      alt: "ReplyLingo translating a voice message in the free version of the app",
    },
    {
      src: "/screenshots/100plus-languages.webp",
      alt: "ReplyLingo supporting more than 100 languages",
    },
  ],
  faqs: [
    {
      q: "Is there a free app to translate voice messages?",
      a: "Yes. ReplyLingo is free to start on iPhone and Android, with 3 free voice message translations, reset every week, and no payment details needed. A Pro subscription removes the limit.",
    },
    {
      q: "Do I need to create an account?",
      a: "No. You can start right away with the guest login, with no sign-up. You can sign in with Apple or Google if you want to.",
    },
    {
      q: "What happens when I use up the free allowance?",
      a: "The free translations reset every week. If you need more than that, upgrade to Pro, which removes the limit. Nothing is charged unless you choose to subscribe.",
    },
    {
      q: "Which languages are supported for free?",
      a: "ReplyLingo supports 100+ languages and detects the spoken language automatically. You don't need to pick the language yourself.",
    },
    {
      q: "Does it work offline?",
      a: "Not for translating. Translating and recording need an internet connection, because the processing happens online. You can open the History screen offline and listen to past translations, because the audio is cached on your device.",
    },
    {
      q: "Is it free on both iPhone and Android?",
      a: "Yes. The same free allowance applies on the App Store and Google Play versions.",
    },
  ],
  related: [
    {
      to: "/voice-message-translator-app-iphone-android",
      label: "Voice message translator for iPhone and Android",
    },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
    {
      to: "/best-whatsapp-voice-message-translator",
      label: "How to choose the best voice message translator",
    },
  ],
  ctaTitle: "Try it free today",
};

export const Route = createFileRoute("/free-voice-message-translator-app")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
