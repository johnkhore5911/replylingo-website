import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { bengaliToEnglish } from "../content/i18n/batch27/en";

export const Route = createFileRoute("/translate-bengali-voice-message-to-english")({
  head: () => {
    const head = guideHead(bengaliToEnglish);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, bengaliToEnglish.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={bengaliToEnglish} />,
});
