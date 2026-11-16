import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { saveVoiceGuide } from "../content/i18n/batch9/en";

export const Route = createFileRoute("/save-voice-message-messenger-instagram-telegram")({
  head: () => {
    const head = guideHead(saveVoiceGuide);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, "/save-voice-message-messenger-instagram-telegram")] };
  },
  component: () => <GuideTemplate config={saveVoiceGuide} />,
});
