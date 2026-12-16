import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { chineseToEnglishVoice } from "../content/i18n/batch31/en";

export const Route = createFileRoute("/chinese-to-english-voice-translator")({
  head: () => {
    const head = guideHead(chineseToEnglishVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, chineseToEnglishVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={chineseToEnglishVoice} />,
});
