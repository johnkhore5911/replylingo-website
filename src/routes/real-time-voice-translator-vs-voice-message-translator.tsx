import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { realTimeQ } from "../content/i18n/batch24/en";

export const Route = createFileRoute("/real-time-voice-translator-vs-voice-message-translator")({
  head: () => {
    const head = guideHead(realTimeQ);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, realTimeQ.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={realTimeQ} />,
});
