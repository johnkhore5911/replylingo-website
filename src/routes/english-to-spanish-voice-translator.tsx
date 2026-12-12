import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { englishToSpanishVoice } from "../content/i18n/batch29/en";

export const Route = createFileRoute("/english-to-spanish-voice-translator")({
  head: () => {
    const head = guideHead(englishToSpanishVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, englishToSpanishVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={englishToSpanishVoice} />,
});
