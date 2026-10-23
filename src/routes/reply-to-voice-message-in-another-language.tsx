import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/reply-to-voice-message-in-another-language",
  title: "Reply to a Voice Message in Another Language",
  description:
    "Record your answer in your own language and send it back as a voice message in theirs. How to reply to a voice note in another language with ReplyLingo.",
  breadcrumb: "Reply to a Voice Message in Another Language",
  eyebrow: "Guide",
  heading: "How to Reply to a Voice Message in Another Language",
  subtitle:
    "Understanding a voice note is half of it. Here is how to answer it out loud, in the other person's language, without typing.",
  lastUpdated: "Last updated: October 2026",
  published: "2026-10-22",
  modified: "2026-10-22",
  shortAnswer:
    "To reply to a voice message in another language, record your answer in your own language in ReplyLingo. It translates your reply and speaks it in the sender's language, you listen to a preview, and you send the translated voice message back through WhatsApp or any chat app from your share sheet.",
  howTo: {
    name: "How to reply to a voice message in another language",
    steps: [
      "Share the voice message you received to ReplyLingo and read or listen to the translation.",
      "Tap the record button and speak your reply in your own language.",
      "Stop recording. ReplyLingo translates your reply into the sender's language.",
      "Play the preview of the translated voice message.",
      "Tap send and choose the chat from your share sheet to send the translated voice message back.",
    ],
  },
  sections: [
    {
      title: "Reply to a voice note in five steps",
      numbered: true,
      steps: [
        {
          heading: "From their voice note to your answer",
          items: [
            "Share the voice message you received to ReplyLingo and read or listen to the translation. ReplyLingo detects the language the sender spoke.",
            "Tap the record button and speak your reply in your own language, at a normal pace.",
            "Stop recording. ReplyLingo translates your reply into the sender's language. The screen tells you which language it will use.",
            "Play the preview to hear the translated voice message before it goes anywhere.",
            "Tap send and pick the chat from your share sheet. The reply goes back as a voice message.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo showing the translation of a received voice message",
          caption: "First, understand what they said.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording a voice reply in ReplyLingo with a preview of the translated voice before sending",
          caption: "Then record and preview your reply.",
        },
      ],
    },
    {
      title: "What the other person receives",
      paragraphs: [
        "They get an ordinary voice message in their language, in the same chat as before. They don't need ReplyLingo or any other app. The voice is computer-generated, so it is not a recording of your own voice, and they hear the translated wording rather than your original.",
      ],
    },
    {
      title: "Starting a conversation instead of replying",
      paragraphs: [
        "You don't have to wait for a voice message. Open the record screen in ReplyLingo, choose the language you want to speak to the other person in, record what you want to say, and send the translated voice message to any chat.",
      ],
    },
    {
      title: "Why reply by voice instead of typing",
      bullets: [
        "It sounds like a conversation. A short voice message feels warmer than a translated block of text.",
        "It's faster. Speaking is quicker than typing, and you skip the copy-and-paste between a translator and your chat app.",
        "It keeps the chat in the same format. If they send voice notes, they get voice notes back.",
        "It helps when the other person isn't comfortable reading, for example an older relative who prefers to listen.",
      ],
    },
    {
      title: "Tips for a reply that translates well",
      bullets: [
        "Speak naturally at a normal pace. There is no need to talk slowly or use simple words.",
        "Keep each reply to one or two topics. A short reply translates more cleanly than a long one.",
        "Record somewhere quiet. Background noise lowers accuracy for any speech-to-text system.",
        "Always play the preview first. If something sounds wrong, record the reply again.",
        "For important details, such as dates, amounts and addresses, say them clearly and confirm them in a follow-up.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Can I reply to a voice message in a language I don't speak?",
      a: "Yes. You record your reply in your own language, and ReplyLingo translates it and speaks it in the other person's language. You can listen to a preview of the translated voice message before you send it.",
    },
    {
      q: "Will the other person hear my own voice?",
      a: "No. The translated reply is spoken by a computer-generated voice in the other person's language. It is a normal voice message they can play in the chat, but it is not a recording of you.",
    },
    {
      q: "Does the other person need ReplyLingo?",
      a: "No. They receive a normal voice message in their language in the chat app they already use.",
    },
    {
      q: "Can I choose which language my reply is translated into?",
      a: "When you reply to a voice message you shared to ReplyLingo, the reply is translated into the language the sender spoke, and the screen shows which one. To pick a language yourself, start from the record screen.",
    },
    {
      q: "Does it work with WhatsApp, Telegram and iMessage?",
      a: "It works with any chat app that lets you share an audio file into it, which includes WhatsApp and Telegram. You send the reply from your share sheet.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo is free to start, with a daily allowance of translations and no payment details needed. A Pro subscription removes the daily limit. The current price is shown in the app.",
    },
  ],
  related: [
    {
      to: "/understand-voice-message-in-another-language",
      label: "Understand a voice message in another language",
    },
    {
      to: "/how-to-translate-a-voice-message",
      label: "How to translate a voice message from any app",
    },
    {
      to: "/translate-whatsapp-voice-message",
      label: "How to translate a WhatsApp voice message",
    },
    {
      to: "/voice-message-translator-for-family",
      label: "Voice message translator for family",
    },
  ],
  ctaTitle: "Answer your next voice message in their language",
};

export const Route = createFileRoute("/reply-to-voice-message-in-another-language")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
