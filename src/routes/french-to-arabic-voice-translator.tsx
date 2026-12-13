import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { frenchToArabicVoice } from "../content/i18n/batch30/en";

export const Route = createFileRoute("/french-to-arabic-voice-translator")({
  head: () => {
    const head = guideHead(frenchToArabicVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, frenchToArabicVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={frenchToArabicVoice} />,
});
