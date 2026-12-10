import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { englishToHindi } from "../content/i18n/batch27/en";

export const Route = createFileRoute("/translate-english-voice-message-to-hindi")({
  head: () => {
    const head = guideHead(englishToHindi);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, englishToHindi.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={englishToHindi} />,
});
