import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { longMessageGuide } from "../content/i18n/batch13/en";

export const Route = createFileRoute("/translate-long-voice-message")({
  head: () => {
    const head = guideHead(longMessageGuide);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, "/translate-long-voice-message")] };
  },
  component: () => <GuideTemplate config={longMessageGuide} />,
});
