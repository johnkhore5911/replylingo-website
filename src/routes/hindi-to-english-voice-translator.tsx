import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { hindiToEnglishVoice } from "../content/i18n/batch31/en";

export const Route = createFileRoute("/hindi-to-english-voice-translator")({
  head: () => {
    const head = guideHead(hindiToEnglishVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, hindiToEnglishVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={hindiToEnglishVoice} />,
});
