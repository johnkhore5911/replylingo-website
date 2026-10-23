import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-viber-voice-message",
  title: "Translate Viber Voice Messages — ReplyLingo",
  description:
    "Viber transcribes voice messages only for Viber Plus on iPhone and never translates them. How to get a Viber voice message into ReplyLingo.",
  breadcrumb: "Translate Viber Voice Messages",
  eyebrow: "Guide",
  heading: "How to translate a Viber voice message",
  subtitle:
    "Viber is popular in Poland, Ukraine and across Eastern Europe, but it has no translate button for voice messages. Here is what it offers and what you can do about it.",
  lastUpdated: "Last updated: October 2026",
  note: "Based on Viber's Help Center as read in October 2026.",
  published: "2026-10-23",
  modified: "2026-10-23",
  shortAnswer:
    "Yes, with a workaround. Viber translates text messages but not voice messages, and its Help Center lists no Save or Share option for a voice message on a phone. The practical routes are to find the file on Viber for computer, where received voice messages are kept in a folder, or to ask for the message again through WhatsApp or Telegram, then share the audio to ReplyLingo.",
  howTo: {
    name: "How to translate a Viber voice message with ReplyLingo",
    steps: [
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "Get the audio out of Viber: ask the sender to resend it through WhatsApp or Telegram, or find it in the media folder of Viber for computer.",
      "Move the audio file to your phone, for example by email or cloud storage.",
      "On the phone open the file, tap Share and choose ReplyLingo.",
      "Read the transcript and listen to the translation in your language, then record a reply if you want to answer by voice.",
    ],
  },
  sections: [
    {
      title: "What Viber does with voice messages",
      bullets: [
        "Translate: touch and hold a message and tap Translate. Viber describes this as translating the message for you only; it does not say voice messages are included.",
        "Voice to text: Viber Plus subscribers can transcribe a received voice message with the transcribe icon in the bubble. Viber says this is currently only on iOS, needs an internet connection, is limited to 7,000 characters, and uses the languages of iOS dictation. The transcript stays in the spoken language.",
        "Saving: on a phone, the long-press menu in Viber's Help Center shows Reply, Copy, Forward, Translate, Pin and Delete. Download and Save as are listed as options for Viber on a computer.",
        "On a computer: Viber says all photos, videos and voice messages received are saved in a folder you can see in the desktop settings. Media you never open is deleted after 14 days.",
      ],
    },
    {
      title: "Get a Viber voice message into ReplyLingo",
      numbered: true,
      steps: [
        {
          heading: "Option 1: from Viber on a computer",
          items: [
            "Open Viber on your computer and let the voice message download by opening it.",
            "In Viber's settings on the computer, open the media folder shown there and find the new file.",
            "Send the file to your phone by email or cloud storage and open it.",
            "Tap Share and choose ReplyLingo.",
          ],
        },
        {
          heading: "Option 2: ask for it again",
          items: [
            "Ask the sender to send the voice message through WhatsApp or Telegram, or as an audio file.",
            "Touch and hold it there, tap Share and choose ReplyLingo.",
          ],
        },
        {
          heading: "Option 3: record the playback",
          items: [
            "Play the voice message in Viber with the volume up.",
            "Record it with Voice Memos on iPhone, or with Google Recorder or Samsung Voice Recorder on Android.",
            "Open the recording, tap Share (in Voice Memos: More, then Share) and choose ReplyLingo.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing a translation of a shared audio message",
          caption: "From the audio file to your language in a few seconds.",
        },
      ],
    },
    {
      title: "What does not work",
      bullets: [
        "Viber does not document the audio format of its voice messages. If ReplyLingo cannot open a file from the computer folder, use option 2 or 3.",
        "Playback recordings pick up room noise. Check names, dates and amounts with the sender.",
        "ReplyLingo works with clips of about three minutes. A longer file is cut to three minutes or not accepted, depending on the format.",
        "Viber Plus voice to text is a paid feature, not on every country's Viber, and it does not translate.",
      ],
    },
    {
      title: "A typical case: a message in Ukrainian or Russian",
      paragraphs: [
        "A person in Poland, Romania or Bulgaria gets a Viber voice message from a Ukrainian-speaking colleague or neighbour. Viber's Plus transcript would only give Ukrainian text. With the audio in ReplyLingo you get the transcript, the translation in your language, and an answer you can speak in yours and send in theirs.",
      ],
      links: [
        { to: "/translate-ukrainian-voice-message", label: "Translate a Ukrainian voice message" },
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can Viber translate voice messages?",
      a: "Viber has a Translate option for messages, but its Help Center does not say it works on voice messages. What it does offer, for Viber Plus subscribers on iOS, is a transcript in the language spoken.",
    },
    {
      q: "Does Viber transcribe voice messages?",
      a: "Yes, as a Viber Plus feature, currently only on iOS according to Viber's Help Center. You tap the transcribe icon in the message bubble. It needs internet and is limited to 7,000 characters.",
    },
    {
      q: "Can I save a Viber voice message?",
      a: "On a phone, Viber's Help Center does not show a save option for voice messages. On Viber for computer, received voice messages are stored in a folder shown in the desktop settings.",
    },
    {
      q: "Does it work on iPhone and Android?",
      a: "ReplyLingo does, through the normal share menu. How you get the Viber audio out is the hard part, which is why the steps above use the computer, a resend or a recording.",
    },
    {
      q: "Is it private?",
      a: "Your conversation history stays on your device and ReplyLingo keeps no server-side copy of audio or translations. Audio goes to OpenAI and Google Cloud only while the translation is processed. A copy of a Viber voice message on your computer or phone is outside Viber.",
    },
  ],
  related: [
    {
      to: "/how-to-translate-a-voice-message",
      label: "How to translate a voice message from any app",
    },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
    {
      to: "/reply-to-voice-message-in-another-language",
      label: "Reply to a voice message in another language",
    },
    { to: "/translate-ukrainian-voice-message", label: "Translate a Ukrainian voice message" },
    { to: "/translate-signal-voice-message", label: "Translate a Signal voice message" },
  ],
  ctaTitle: "Understand your next Viber voice message",
};

export const Route = createFileRoute("/translate-viber-voice-message")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
