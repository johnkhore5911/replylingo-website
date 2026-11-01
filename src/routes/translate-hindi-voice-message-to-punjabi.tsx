import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-hindi-voice-message-to-punjabi",
  title: "Translate a Hindi Voice Message to Punjabi (and Back)",
  description:
    "Translate a Hindi voice message into Punjabi, or a Punjabi voice note into Hindi, without English in between. Share it to ReplyLingo and reply by voice.",
  breadcrumb: "Translate Hindi Voice Messages to Punjabi",
  eyebrow: "Guide",
  heading: "Translate a Hindi voice message to Punjabi (and Punjabi to Hindi)",
  subtitle:
    "Hindi and Punjabi speakers often share a family but not a script. Here is how to understand a voice note in one and answer in the other.",
  lastUpdated: "Last updated: November 2026",
  published: "2026-11-01",
  modified: "2026-11-01",
  shortAnswer:
    "To translate a Hindi voice message into Punjabi, set Punjabi as your Preferred Translation Language in ReplyLingo's Settings, then share the voice message to ReplyLingo from WhatsApp or Telegram. It detects Hindi, writes out what was said and gives you the Punjabi translation as text and audio. To go the other way, choose Hindi and share the Punjabi voice note.",
  howTo: {
    name: "How to translate a Hindi voice message to Punjabi",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "Open Settings and choose Punjabi as your Preferred Translation Language.",
      "In WhatsApp or Telegram, long-press the Hindi voice message and tap Share.",
      "Choose ReplyLingo from the share sheet.",
      "Read the Punjabi translation and listen to it. Tap Show original to see the Hindi transcript.",
      "Record your reply in Punjabi. ReplyLingo speaks it in Hindi, and you send it back through the same chat.",
    ],
  },
  sections: [
    {
      title: "Hindi to Punjabi in six steps",
      numbered: true,
      steps: [
        {
          heading: "Understand the Hindi voice note in Punjabi",
          items: [
            "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
            "Open Settings and choose Punjabi as your Preferred Translation Language.",
            "In WhatsApp or Telegram, long-press the Hindi voice message and tap Share.",
            "Choose ReplyLingo from the share sheet.",
            "Read the Punjabi translation and listen to it. Tap Show original to see the Hindi transcript.",
          ],
        },
        {
          heading: "Answer in Punjabi, they hear Hindi",
          items: [
            "Record your reply in Punjabi.",
            "ReplyLingo translates it and speaks it in Hindi, the language of the sender it detected.",
            "Send the audio back through the same chat from your share sheet.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo translating a voice message with the detected language shown and a Play Translation button",
          caption: "The detected language is shown for you.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording a voice reply in ReplyLingo that is translated and spoken in the sender's language",
          caption: "Reply in your own language.",
        },
      ],
    },
    {
      title: "Why Hindi and Punjabi are not the same",
      paragraphs: [
        "Hindi and Punjabi share many words and many families speak both, but they are different languages with different scripts: Hindi is written in Devanagari, and Punjabi in Gurmukhi in India or Shahmukhi in Pakistan. A relative who is comfortable speaking Hindi may not read Gurmukhi, and the other way round. Voice notes get around the script problem, but you can still be left with a message you only half follow.",
        "ReplyLingo goes straight from the audio to the language you chose, so you do not have to read either script, and you do not have to pass through English.",
      ],
    },
    {
      title: "Punjabi to Hindi",
      paragraphs: [
        "Choose Hindi as your Preferred Translation Language in Settings, share the Punjabi voice message, and the Hindi translation appears as text and audio. Your reply is recorded in Hindi and spoken back in Punjabi.",
      ],
    },
    {
      title: "How accurate is it?",
      paragraphs: [
        "ReplyLingo detects the spoken language automatically, and clear everyday speech is generally handled well. Hindi and Punjabi speakers often mix in Urdu and English words, and regional speech differs, so mixed-language sentences, fast talking and background noise lower accuracy, as they do for any speech-to-text system.",
        "Names of people, villages and shops are the words most worth double-checking. For money, health or legal details, confirm the important parts with the sender in a quick reply.",
      ],
    },
    {
      title: "Tips",
      bullets: [
        "If someone sends a very long voice note, ask them to split it into clips of a minute or two. ReplyLingo works best with messages of up to about three minutes.",
        "A quiet recording gives a clearer translation.",
        "The app screens are also available in Hindi and Punjabi, so you can use ReplyLingo entirely in the language you read best.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can I translate Hindi to Punjabi without going through English?",
      a: "Yes. Choose Punjabi as your Preferred Translation Language in ReplyLingo's Settings and share the Hindi voice message. You get the Punjabi translation directly as text and audio.",
    },
    {
      q: "Can ReplyLingo translate Punjabi to Hindi?",
      a: "Yes. Choose Hindi as your Preferred Translation Language and share the Punjabi voice message.",
    },
    {
      q: "Do I need to read Devanagari or Gurmukhi?",
      a: "No. A voice message is audio, and ReplyLingo gives you the translation as spoken audio as well as text.",
    },
    {
      q: "Will the reply sound like me?",
      a: "No. The translated reply is spoken by a computer-generated voice in the sender's language. It is not a recording of your own voice.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo is free to start with 3 translations included, no payment details needed. A voice note you share costs half a translation and a reply you record costs one. A Pro subscription removes the limit, and the current price is shown in the app.",
    },
  ],
  related: [
    { to: "/translate-punjabi-voice-message-to-english", label: "Translate a Punjabi voice message to English" },
    { to: "/translate-hindi-voice-message-to-english", label: "Translate a Hindi voice message to English" },
    { to: "/translate-hindi-punjabi-voice-message-to-english", label: "Hindi and Punjabi voice messages to English" },
    { to: "/how-to-translate-a-voice-message", label: "How to translate a voice message from any app" },
  ],
  ctaTitle: "Understand the next Hindi or Punjabi voice note",
};

export const Route = createFileRoute("/translate-hindi-voice-message-to-punjabi")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
