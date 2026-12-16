import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { englishToArabicVoice } from "../content/i18n/batch31/en";

export const Route = createFileRoute("/english-to-arabic-voice-translator")({
  head: () => {
    const head = guideHead(englishToArabicVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, englishToArabicVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={englishToArabicVoice} />,
});
