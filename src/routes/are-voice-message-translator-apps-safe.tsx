import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { absoluteUrl } from "../lib/site";

// "Are voice message translator apps safe? What happens to your audio": English source of truth for
// 11 localized versions. ReplyLingo facts come from the privacy policy (src/routes/privacy.tsx), the
// backend (audio is received with multer memoryStorage and never written to disk or a database) and
// the mobile app permissions (microphone, notifications, vibration; no accessibility or
// notification-listener access). OpenAI and Google statements are quoted as the privacy policy
// states them ("as published by them in November 2026"). Keep this page consistent with /privacy
// and never claim more than the policy says. Never mention the checkout bonus. Do not put the
// support email on this page; link to /privacy instead.
const config: GuideConfig = {
  path: "/are-voice-message-translator-apps-safe",
  title: "Are Voice Message Translator Apps Safe? Your Audio Explained",
  description:
    "Are voice message translator apps safe? What happens to your audio, what to check before you install, and exactly how ReplyLingo handles your data.",
  breadcrumb: "Are Voice Message Translator Apps Safe?",
  eyebrow: "Guide",
  heading: "Are voice message translator apps safe? What happens to your audio",
  subtitle:
    "A voice message is personal. Here is what a translator app really does with it, five questions to ask before you install one, and exactly how ReplyLingo handles your audio.",
  lastUpdated: "Last updated: 20 November 2026",
  published: "2026-11-20",
  modified: "2026-11-20",
  shortAnswer:
    "A voice message translator can be safe, but not automatically: almost every one sends your audio over the internet to an AI service to turn it into text, so you should check where it goes, whether it is stored, whether you need an account and how to delete it. ReplyLingo sends your audio over an encrypted connection to OpenAI for transcription and translation and does not save it on any ReplyLingo server. Only the translated text, never your recording, goes to Google Cloud to create the spoken translation. Your history stays on your phone, you can use it as a guest, and it only handles the voice messages you choose to share.",
  sections: [
    {
      title: "What happens to a voice message in a translator app",
      numbered: true,
      steps: [
        {
          heading: "The usual path, step by step",
          items: [
            "You share a voice message into the app (or record one). Nothing is sent until you do this.",
            "The audio is sent over the internet to a speech-to-text service, because phones cannot translate speech well on their own.",
            "The text is translated, usually by a second AI service.",
            "If the app speaks the translation, the translated text is sent to a text-to-speech service and the audio comes back.",
            "The app shows the result. What it keeps afterwards depends on the app, and that is the part to check.",
          ],
        },
      ],
    },
    {
      title: "Five questions to ask before you install one",
      bullets: [
        "Where does my audio go? The app should name the AI providers that receive it.",
        "Is my audio, transcript or translation stored on the app's servers, and for how long?",
        "Do I need an account, or can I use it as a guest?",
        "Which permissions does it ask for? A voice translator needs the microphone for replies. It should not need access to your contacts, your other chats or your notifications.",
        "How do I delete my data, and what is left afterwards?",
      ],
    },
    {
      title: "How ReplyLingo handles your audio",
      paragraphs: [
        "Your audio is not stored. When you share or record a voice message, it goes over an encrypted connection to OpenAI, which turns it into text and translates it. ReplyLingo does not save it on a server, in a database or on disk: it exists only in memory while your request is processed and is then gone. The same goes for the transcript, the translation and the generated voice.",
        "The spoken voice is made from text, not from your recording. Only the translated text is sent to Google Cloud Text-to-Speech to create the spoken translation. For languages without a spoken voice, ReplyLingo returns the translated text and sends nothing to a text-to-speech provider.",
        "Your history stays on your phone. Conversations are kept on your own device, so there is no copy on ReplyLingo servers to read, sell or lose.",
        "What ReplyLingo does keep is a small usage record to prevent abuse: your account ID if you signed in, how many free translations have been used, your subscription status and a hashed device identifier. It contains no audio, no text and nothing you said. Guests have no account details.",
        "Permissions: on Android ReplyLingo asks for the microphone (to record your reply), notifications and vibration. It does not ask for accessibility or notification-reading access, so it cannot read your other chats. It only receives the voice message you choose to share.",
      ],
      links: [
        { to: "/privacy", label: "ReplyLingo privacy policy (full details)" },
        { to: "/what-is-replylingo", label: "What is ReplyLingo?" },
      ],
    },
    {
      title: "What the AI providers say about your data",
      paragraphs: [
        "OpenAI and Google process the data to return your result under their own terms, and ReplyLingo cannot control their practices. As published by them in November 2026: OpenAI states that it does not train its models on API data and does not retain audio sent for transcription. Text sent for translation may be held by OpenAI for up to 30 days for abuse monitoring under its standard terms. Google states that it does not log the text sent to Cloud Text-to-Speech. These practices may change, so check the sources below.",
      ],
      links: [
        { href: "https://developers.openai.com/api/docs/guides/your-data", label: "OpenAI's data controls" },
        { href: "https://docs.cloud.google.com/text-to-speech/docs/data-logging", label: "Google's data logging policy" },
      ],
    },
    {
      title: "Red flags to avoid",
      bullets: [
        "It asks for access to all your chats, your contacts or your notifications just to translate one voice message.",
        "It requires an account and personal details for a basic translation.",
        "Its privacy policy is missing, or vague about whether audio is stored and who receives it.",
        "It offers no way to delete your data.",
        "It tells you it works fully offline but still needs an internet connection to translate.",
      ],
    },
    {
      title: "Is it safe to translate sensitive messages?",
      paragraphs: [
        "WhatsApp protects your messages with end-to-end encryption inside WhatsApp. When you share a voice message into another app, that copy leaves WhatsApp, and the other app and its AI providers process it. That is your choice to make, message by message.",
        "For anything very sensitive, such as medical, legal or financial details, think twice before sharing it with any app, and always double-check the key details with the sender, because AI translation can make mistakes.",
      ],
    },
  ],
  images: [],
  faqs: [
    {
      q: "Are voice message translator apps safe to use?",
      a: "They can be, if you pick one that is open about where your audio goes, does not store it, does not force an account and lets you delete your data. Almost all of them send audio to an AI service on the internet, so read the privacy policy first.",
    },
    {
      q: "Does ReplyLingo store my voice messages?",
      a: "No. Your audio, transcript, translation and generated voice are held in memory only while your request is processed and are never saved on a ReplyLingo server. Your history stays on your phone.",
    },
    {
      q: "Who receives my audio when I use ReplyLingo?",
      a: "OpenAI receives the audio to turn it into text and translate it. Google Cloud receives only the translated text, never your recording, to create the spoken translation. For languages without a spoken voice, nothing is sent to Google.",
    },
    {
      q: "Does a translator app listen to my chats all the time?",
      a: "ReplyLingo does not. It does not record in the background, and it only handles a voice message when you share it or record a reply. On Android it does not ask for accessibility or notification-reading access.",
    },
    {
      q: "Does sharing a voice message out of WhatsApp break its encryption?",
      a: "WhatsApp's end-to-end encryption protects the message inside WhatsApp. Once you choose to share a copy into another app, that app processes the copy under its own privacy policy, so share only what you are comfortable with.",
    },
    {
      q: "Do I need an account to use ReplyLingo?",
      a: "No. You can continue as a guest. If you sign in with Apple or Google, ReplyLingo keeps your basic sign-in details; guests have none.",
    },
    {
      q: "How do I delete my data from ReplyLingo?",
      a: "Delete your history inside the app, or clear the app's data or uninstall it, to remove everything stored on your phone. Because there is no server copy of your audio, transcripts or translations, there is nothing of that kind to delete. For account deletion, follow the steps in the privacy policy.",
    },
    {
      q: "Does ReplyLingo work offline?",
      a: "Not for translating or recording, because the processing happens online. You can open the History screen offline and play back past translations, since they are stored on your phone.",
    },
  ],
  related: [
    { to: "/privacy", label: "ReplyLingo privacy policy" },
    { to: "/what-is-replylingo", label: "What is ReplyLingo?" },
    { to: "/replylingo-vs-vocalingo", label: "ReplyLingo vs VocaLingo" },
    {
      to: "/best-iphone-app-to-translate-voice-messages",
      label: "Best iPhone app to translate voice messages",
    },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
    { to: "/faq", label: "ReplyLingo FAQ" },
  ],
  ctaTitle: "Translate your next voice message",
};

export const Route = createFileRoute("/are-voice-message-translator-apps-safe")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, config.path)] };
  },
  component: () => <GuideTemplate config={config} />,
});
