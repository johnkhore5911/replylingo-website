import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { TARGET_LANGS, targetGuide } from "../content/pairs";

const base = targetGuide(TARGET_LANGS.find((l) => l.slug === "spanish")!);

// Tuned for the query "translate english to spanish voice": the title, description, H1 and
// first paragraph answer it directly. Everything else comes from the shared target-language guide.
const config = {
  ...base,
  title: "Translate English to Spanish Voice Messages (Free to Try) – ReplyLingo",
  description:
    "Translate English to Spanish voice messages: share the audio into ReplyLingo, hear it in Spanish, then reply with a Spanish voice note.",
  heading: "Translate English to Spanish voice messages",
  subtitle:
    "To translate an English voice message into Spanish, share it into ReplyLingo. You hear it in Spanish, then record your reply and send it back as a Spanish voice note.",
  shortAnswer:
    "To translate an English voice message into Spanish, share it from WhatsApp, Telegram or any app into ReplyLingo, an app for iPhone and Android that is free to try. ReplyLingo detects the English, transcribes it, translates it into Spanish and reads the Spanish aloud in seconds. To reply, record your answer in English and ReplyLingo turns it into a Spanish voice note you can send back in the same chat.",
};

export const Route = createFileRoute("/translate-english-voice-message-to-spanish")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      links: [
        ...head.links,
        ...hreflangSet(absoluteUrl, "/translate-english-voice-message-to-spanish"),
      ],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
