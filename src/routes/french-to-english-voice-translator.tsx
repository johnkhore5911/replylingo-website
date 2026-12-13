import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { frenchToEnglishVoice } from "../content/i18n/batch30/en";

export const Route = createFileRoute("/french-to-english-voice-translator")({
  head: () => {
    const head = guideHead(frenchToEnglishVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, frenchToEnglishVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={frenchToEnglishVoice} />,
});
