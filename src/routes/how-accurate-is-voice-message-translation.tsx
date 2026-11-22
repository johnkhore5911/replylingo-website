import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { accuracyGuide } from "../content/i18n/batch13/en";

export const Route = createFileRoute("/how-accurate-is-voice-message-translation")({
  head: () => {
    const head = guideHead(accuracyGuide);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, "/how-accurate-is-voice-message-translation")] };
  },
  component: () => <GuideTemplate config={accuracyGuide} />,
});
