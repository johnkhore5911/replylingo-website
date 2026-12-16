import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { arabicToFrenchVoice } from "../content/i18n/batch31/en";

export const Route = createFileRoute("/arabic-to-french-voice-translator")({
  head: () => {
    const head = guideHead(arabicToFrenchVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, arabicToFrenchVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={arabicToFrenchVoice} />,
});
