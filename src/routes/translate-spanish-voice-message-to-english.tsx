import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { APP_SCREEN } from "../content/appScreens";

const config: GuideConfig = {
  path: "/translate-spanish-voice-message-to-english",
  title: "Translate a Spanish Voice Message to English — ReplyLingo",
  description:
    "Got a voice note in Spanish? Share it into ReplyLingo on iPhone or Android to hear it in English, then reply by voice in Spanish. Free to start.",
  breadcrumb: "Translate a Spanish Voice Message to English",
  eyebrow: "Guide",
  heading: "Translate a Spanish voice message to English",
  subtitle:
    "For when your in-laws, your partner's family, a friend, your nanny or a contractor sends a voice note in Spanish and you need to know exactly what it says.",
  shortAnswer:
    "To translate a Spanish voice message to English, share the voice note from WhatsApp, iMessage or any app into ReplyLingo, an app for iPhone and Android that is free to start. ReplyLingo transcribes the Spanish audio, translates it into English and reads the English translation aloud in a few seconds. You can then record your reply in English and ReplyLingo translates and speaks it in Spanish, ready to send back.",
  sections: [
    {
      title: "Why a Spanish voice note is harder than a Spanish text",
      paragraphs: [
        "A Spanish text message can be pasted into any translator. A voice note can't: it is an audio file, so the speech has to be transcribed before it can be translated. Doing that by hand only works if you already understand enough Spanish to type out what you hear, which is exactly the problem.",
        "Spanish voice notes are also fast, casual and full of regional words, whether the speaker is from Mexico, Colombia, Puerto Rico, Spain or anywhere else. What you need is the audio turned straight into clear English, written and spoken, so you can read it or just listen.",
      ],
    },
    {
      title: "How to translate a Spanish voice message to English",
      numbered: true,
      steps: [
        {
          heading: "Understand the voice note",
          items: [
            "Download ReplyLingo from the App Store or Google Play. No sign-up needed: continue as a guest.",
            "Press and hold the voice message in WhatsApp, iMessage or any other app, then tap Share or Forward.",
            "Choose ReplyLingo from your phone's share sheet.",
            "Read the English transcript and listen to the English translation read aloud.",
          ],
        },
        {
          heading: "Reply in Spanish without speaking Spanish",
          items: [
            "Record your reply in English.",
            "ReplyLingo translates it and speaks it in Spanish.",
            "Send the Spanish audio back through the same chat from your share sheet.",
          ],
        },
      ],
      screenshot: [
        {
          ...APP_SCREEN.translate,
          alt: "ReplyLingo translating a Spanish voice message to English with a Play Translation button",
          caption: "Spanish in, English out.",
        },
        {
          ...APP_SCREEN.record,
          alt: "Recording an English reply in ReplyLingo that is spoken back in Spanish",
          caption: "Answer in English, they hear Spanish.",
        },
      ],
    },
    {
      title: "Who this helps",
      bullets: [
        "Partners and spouses whose family speaks Spanish, especially in-laws who prefer voice notes.",
        "Parents whose nanny, babysitter or housekeeper sends updates as Spanish voice notes.",
        "Homeowners and small businesses working with Spanish-speaking contractors, crews and suppliers.",
        "Anyone with friends or relatives in Latin America or Spain who talk mainly by voice.",
      ],
    },
    {
      title: "What to expect from the translation",
      paragraphs: [
        "ReplyLingo uses modern AI speech recognition and translation, and it handles natural, conversational Spanish well, including everyday slang. Heavy background noise or very fast speech can lower accuracy, as with any speech-to-text system, so for money, health or legal details it is worth confirming with the person.",
        "Your conversation history stays on your device. ReplyLingo doesn't keep a server-side copy of your audio, transcripts or translations; voice data goes to OpenAI and Google Cloud only while a translation is being processed.",
      ],
    },
  ],
  table: {
    title: "Ways to understand a Spanish voice message in English",
    intro: "How the usual options compare for a Spanish voice note you received.",
    headers: ["Option", "English translation?", "Spoken English?", "Reply in Spanish?"],
    rows: [
      ["ReplyLingo", "Yes, from the audio", "Yes, read aloud", "Yes, record in English"],
      ["WhatsApp Voice Message Transcripts", "No, Spanish text only", "No", "No"],
      ["Google Translate", "Only if you type out the Spanish", "For typed text", "No"],
      ["Asking a bilingual friend", "Yes, if they're around", "Only by calling", "If they help"],
    ],
  },
  images: [
    {
      src: "/screenshots/understand-every-voice-message.webp",
      alt: "ReplyLingo showing an English transcript and translation of a Spanish voice message",
    },
    {
      src: "/screenshots/reply-in-your-own-language.webp",
      alt: "Recording a reply in English that ReplyLingo speaks back in Spanish",
    },
  ],
  faqs: [
    {
      q: "Is there an app that translates Spanish voice messages to English?",
      a: "Yes. ReplyLingo, for iPhone and Android, translates Spanish voice messages to English from WhatsApp, iMessage and any app that can share audio. It gives you an English transcript, reads the translation aloud and lets you reply by voice in Spanish.",
    },
    {
      q: "Can WhatsApp translate a Spanish voice note?",
      a: "Not by itself. WhatsApp can transcribe some voice messages into same-language text, so a Spanish voice note becomes Spanish text, but it doesn't turn it into English audio or text. ReplyLingo does the transcription and translation in one step.",
    },
    {
      q: "Does it understand Mexican, Latin American and Spain Spanish?",
      a: "Yes. ReplyLingo is built for natural spoken Spanish from any region. As with any AI translation, very strong slang or background noise can reduce accuracy, so double-check important details.",
    },
    {
      q: "Can I reply in Spanish if I don't speak Spanish?",
      a: "Yes. Record your reply in English and ReplyLingo translates it and speaks it in Spanish, so the other person hears your answer in their language.",
    },
    {
      q: "Is it free?",
      a: "ReplyLingo is free to start with a daily allowance of translations. A Pro subscription removes the daily limit for people who translate often.",
    },
  ],
  related: [
    {
      to: "/translate-whatsapp-voice-message-to-english",
      label: "Translate a voice message to English",
    },
    { to: "/translate-imessage-audio-message", label: "Translate an iMessage audio message" },
    {
      to: "/translate-english-voice-message-to-spanish",
      label: "Translate an English voice message to Spanish",
    },
    {
      to: "/best-apps-to-translate-whatsapp-voice-notes",
      label: "Best apps to translate WhatsApp voice notes",
    },
  ],
  ctaTitle: "Understand every Spanish voice note",
};

export const Route = createFileRoute("/translate-spanish-voice-message-to-english")({
  head: () => guideHead(config),
  component: () => <GuideTemplate config={config} />,
});
