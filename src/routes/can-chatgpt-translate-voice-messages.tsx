import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { chatgptGuide } from "../content/i18n/batch13/en";

export const Route = createFileRoute("/can-chatgpt-translate-voice-messages")({
  head: () => {
    const head = guideHead(chatgptGuide);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, "/can-chatgpt-translate-voice-messages")] };
  },
  component: () => <GuideTemplate config={chatgptGuide} />,
});
