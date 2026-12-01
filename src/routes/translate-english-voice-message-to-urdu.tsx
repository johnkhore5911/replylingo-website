import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { absoluteUrl } from "../lib/site";
import { urduGuide } from "../content/i18n/batch19/en";

export const Route = createFileRoute("/translate-english-voice-message-to-urdu")({
  head: () => {
    const head = guideHead(urduGuide);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, "/translate-english-voice-message-to-urdu")],
    };
  },
  component: () => <GuideTemplate config={urduGuide} />,
});
