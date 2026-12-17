import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { egyptianArabicVoice } from "../content/i18n/batch32/en";

export const Route = createFileRoute("/translate-egyptian-arabic-voice-message-to-english")({
  head: () => {
    const head = guideHead(egyptianArabicVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, egyptianArabicVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={egyptianArabicVoice} />,
});
