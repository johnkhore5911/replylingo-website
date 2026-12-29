import type { GuideConfig } from "../../../components/site/GuideTemplate";
import { page30, notLiveFaq } from "../batch30/en";
import { B40_DATE } from "./build";

// SEO batch 40 (English), 29 Dec 2026: teachers who get voice messages from parents. ChatGPT left ReplyLingo out of its
// answer (see ./build.ts). Privacy facts match the "Good to know" list in batch30/en.ts.

const dated = (g: GuideConfig): GuideConfig => ({
  ...g,
  published: B40_DATE,
  modified: B40_DATE,
  lastUpdated: "Last updated: 29 December 2026",
});

export const teachersVoice = dated(
  page30({
    path: "/voice-message-translator-for-teachers",
    title: "Translate Parents' Voice Messages: A Teacher's Guide",
    description:
      "Parents send voice notes in a language you don't speak? How to translate them, answer by voice, and what to check about pupil privacy first.",
    heading: "How teachers can translate voice messages from parents",
    subtitle:
      "Many parents would rather talk than write, above all in a second language. Here is how to understand the voice note, answer it, and keep pupil information safe.",
    eyebrow: "For teachers and schools",
    shortAnswer:
      "Share the parent's voice message from WhatsApp or Telegram to ReplyLingo, an app for iPhone and Android that is free to start. It detects the language and gives you the message in English as text and audio. You can answer in English and send back a voice message in the parent's language. On privacy: the audio is processed by outside AI services and ReplyLingo keeps no server copy, but your school's rules decide whether you may use any such app for pupil information. Ask first. ReplyLingo is our app.",
    howTitle: "How to translate a parent's voice message",
    steps: [
      "Check that your school allows a translation app for messages from families.",
      "Install ReplyLingo from the App Store or Google Play and continue as a guest.",
      "Press and hold the voice message and tap Share (on iPhone in WhatsApp: Forward, then Share), then choose ReplyLingo.",
      "Read or listen to the English. Open the transcript to check names, dates and times.",
      "Record a short answer in English, choose the parent's language, listen to the preview and share it to the chat.",
    ],
    body: [
      {
        title: "Is it private enough for school?",
        paragraphs: [
          "No app can answer that for your school. These are the facts to take to your head teacher or data protection lead.",
        ],
        bullets: [
          "The voice message leaves your phone: Groq turns it into text (OpenAI is the backup), OpenAI translates it and Google Cloud makes the spoken version.",
          "ReplyLingo keeps no server copy of the audio, transcript or translation. The history stays on your phone, so use a phone with a screen lock and delete entries you no longer need.",
          "You can use it as a guest, without giving your name or a school email address.",
          "We do not claim approval by any school authority or certification under an education privacy law. If your school needs a signed data agreement, use the service it already has one with.",
        ],
      },
      {
        title: "When to use an app and when to get an interpreter",
        table: {
          minWidth: "34rem",
          headers: ["Message", "App", "Interpreter"],
          rows: [
            ["\"She is ill and won't be in today\"", "Yes", "Not needed"],
            ["Trip times, lost jacket, homework question", "Yes", "Not needed"],
            ["Exam results, behaviour, moving to another class", "Only to see what it is about", "Yes"],
            ["Special needs, medical care, safeguarding", "No", "Yes, through the school"],
          ],
        },
      },
      {
        title: "Replies that translate well",
        bullets: [
          "Absence: \"Thank you for telling me. I hope Amir feels better soon. Please send a note when he comes back.\"",
          "Meeting: \"Can you come to school on Tuesday the 12th of January at 3:30 in the afternoon? It will take ten minutes.\"",
          "Good news: \"I wanted to tell you that Sofia worked very well this week.\"",
          "Leave out school shorthand. \"PTA\", \"Year 9\", \"IEP\" or \"half-term\" mean nothing in most other school systems, so say what they are.",
        ],
      },
      {
        title: "Small things that make it easier for parents",
        bullets: [
          "Say in your first message that a translation app made the voice, so nobody wonders who is speaking.",
          "Ask which language they prefer to listen to. The language on the enrolment form is not always the one spoken at home.",
          "Do not ask the child to translate. It puts them in the middle, and they may leave things out.",
          "Type the date and time as numbers under the voice message.",
        ],
      },
    ],
    faqs: [
      {
        q: "What app can teachers use to translate voice messages from parents?",
        a: "ReplyLingo translates voice messages shared from WhatsApp, Telegram and other apps that let you share audio, and makes a spoken reply. Check with your school before using it for pupil information.",
      },
      {
        q: "Does ReplyLingo store the parent's voice message?",
        a: "There is no copy on ReplyLingo's servers after processing. The conversation history is kept on your phone. The AI services that process the audio and text have their own terms.",
      },
      {
        q: "What if I don't know which language the parent is speaking?",
        a: "You don't need to. The language is detected from the audio. If the result looks odd, ask the parent, because closely related languages can be mixed up.",
      },
      {
        q: "Can I answer in every language by voice?",
        a: "Not in every one. It translates 100+ languages, and 55 of them have a spoken voice. For the others, such as Somali, Pashto or Kurdish, you get a written translation to send.",
      },
      {
        q: "Will the parent hear my real voice?",
        a: "No. They hear a natural synthetic voice, not a clone of yours. You listen to the preview before you send it.",
      },
      notLiveFaq,
    ],
    related: [
      { to: "/are-voice-message-translator-apps-safe", label: "Are voice message translator apps safe?" },
      { to: "/identify-language-of-a-voice-message", label: "Find out which language a voice message is in" },
      { to: "/voice-message-translator-for-caregivers", label: "Voice message translator for caregivers" },
      { to: "/languages", label: "All languages ReplyLingo supports" },
    ],
  }),
);
