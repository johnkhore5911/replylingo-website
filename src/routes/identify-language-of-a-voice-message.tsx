import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/identify-language-of-a-voice-message",
  title: "How to Find Out What Language a Voice Message Is In",
  description:
    "Not sure what language a voice message or audio is in? Share it to ReplyLingo: it names the spoken language and translates it into yours.",
  breadcrumb: "Identify the Language of a Voice Message",
  eyebrow: "Guide",
  heading: "How to find out what language a voice message is in",
  subtitle:
    "A voice note arrives and you cannot tell if it is Portuguese or Spanish, Hindi or Urdu. Here is how to find out, and then understand it.",
  lastUpdated: "Last updated: November 2026",
  published: "2026-11-01",
  modified: "2026-11-01",
  shortAnswer:
    "To find out what language a voice message is in, share it to ReplyLingo. It detects the spoken language automatically and shows it on screen as \"Language detected\", then transcribes the audio and translates it into your language. You do not need to know the language beforehand.",
  howTo: {
    name: "How to find out what language a voice message is in",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "In your chat app, long-press the voice message and tap Share.",
      "Choose ReplyLingo from the share sheet.",
      "Wait a few seconds. The detected language appears on screen.",
      "Read the translation in your language, or tap Show original to see the transcript in the detected language.",
    ],
  },
  sections: [
    {
      title: "Find the language in five steps",
      numbered: true,
      steps: [
        {
          heading: "From unknown audio to a named language",
          items: [
            "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
            "In your chat app, long-press the voice message and tap Share.",
            "Choose ReplyLingo from the share sheet.",
            "Wait a few seconds. The detected language appears on screen.",
            "Read the translation in your language, or tap Show original to see the transcript in the detected language.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing the detected language of a voice message above its translation",
          caption: "The detected language is shown with the translation.",
        },
      ],
    },
    {
      title: "Why it is hard to tell by ear",
      paragraphs: [
        "Related languages sound alike. Spanish and Portuguese, Hindi and Urdu, Russian and Ukrainian, or Indonesian and Malay can be hard to tell apart if you do not speak any of them. Names and loanwords in a message can also mislead you.",
        "Typing a guess into a translator does not help, because you cannot type words you do not understand. Detecting the language from the sound itself is what makes the next step possible.",
      ],
    },
    {
      title: "What you can and cannot rely on",
      bullets: [
        "Clear, everyday speech is generally detected well.",
        "Very short clips, heavy background noise or music make detection less reliable.",
        "Messages that mix two languages may be detected as just one of them.",
        "Detection is for spoken voice messages. It is not a tool for identifying a song or a written text.",
      ],
    },
    {
      title: "Other ways to identify a language, and their limits",
      bullets: [
        "Ask the sender. Often the quickest, if you can reach them.",
        "Listen for names, places or numbers and search them. This only narrows it down.",
        "Paste a written transcript into a text language detector. You need the words written down first, which is the hard part.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can ReplyLingo tell me what language a voice message is in?",
      a: "Yes. It detects the spoken language automatically when you share the voice message to it, and shows the detected language on screen with the translation.",
    },
    {
      q: "Do I have to choose the language first?",
      a: "No. ReplyLingo detects it for you. You only choose the language you want the translation in, under Preferred Translation Language in Settings.",
    },
    {
      q: "Does it work for audio that did not come from a chat app?",
      a: "It works with any audio you can share to it as a file, for example a voice memo or a recording saved on your phone.",
    },
    {
      q: "How long can the audio be?",
      a: "ReplyLingo works best with audio of up to about three minutes. For a longer recording it translates the first three minutes and tells you so.",
    },
    {
      q: "How accurate is the language detection?",
      a: "Clear everyday speech is generally detected well. Short clips, noise and mixed languages are less reliable, so treat the result as a strong hint and confirm with the sender if it matters.",
    },
  ],
  related: [
    { to: "/understand-voice-message-in-another-language", label: "Understand a voice message in another language" },
    { to: "/how-to-translate-a-voice-message", label: "How to translate a voice message from any app" },
    { to: "/translate-audio-file-or-voice-memo", label: "Translate an audio file or voice memo" },
    { to: "/what-is-replylingo", label: "What is ReplyLingo?" },
  ],
  ctaTitle: "Find out what language that voice note is in",
};

export const Route = createFileRoute("/identify-language-of-a-voice-message")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
