import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { geminiQ } from "../content/i18n/batch18/en";

export const Route = createFileRoute("/can-gemini-translate-voice-messages")({
  head: () => {
    const head = guideHead(geminiQ);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, geminiQ.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={geminiQ} />,
});
