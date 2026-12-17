import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { darijaVoice } from "../content/i18n/batch32/en";

export const Route = createFileRoute("/translate-moroccan-darija-voice-message-to-english")({
  head: () => {
    const head = guideHead(darijaVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, darijaVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={darijaVoice} />,
});
