import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { tamilToEnglish } from "../content/i18n/batch27/en";

export const Route = createFileRoute("/translate-tamil-voice-message-to-english")({
  head: () => {
    const head = guideHead(tamilToEnglish);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, tamilToEnglish.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={tamilToEnglish} />,
});
