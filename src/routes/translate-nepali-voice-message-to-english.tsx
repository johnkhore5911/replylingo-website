import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { nepaliVoice } from "../content/i18n/batch35/en";

export const Route = createFileRoute("/translate-nepali-voice-message-to-english")({
  head: () => {
    const head = guideHead(nepaliVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, nepaliVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={nepaliVoice} />,
});
