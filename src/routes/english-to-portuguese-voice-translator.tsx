import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { englishToPortugueseVoice } from "../content/i18n/batch31/en";

export const Route = createFileRoute("/english-to-portuguese-voice-translator")({
  head: () => {
    const head = guideHead(englishToPortugueseVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, englishToPortugueseVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={englishToPortugueseVoice} />,
});
