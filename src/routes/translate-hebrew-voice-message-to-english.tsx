import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { hebrewVoice } from "../content/i18n/batch33/en";

export const Route = createFileRoute("/translate-hebrew-voice-message-to-english")({
  head: () => {
    const head = guideHead(hebrewVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, hebrewVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={hebrewVoice} />,
});
