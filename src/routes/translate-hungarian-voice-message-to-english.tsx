import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { hungarianVoice } from "../content/i18n/batch38/en";

export const Route = createFileRoute("/translate-hungarian-voice-message-to-english")({
  head: () => {
    const head = guideHead(hungarianVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, hungarianVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={hungarianVoice} />,
});
