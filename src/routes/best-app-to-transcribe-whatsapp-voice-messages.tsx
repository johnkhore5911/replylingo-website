import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { transcribeWaQ } from "../content/i18n/batch24/en";

export const Route = createFileRoute("/best-app-to-transcribe-whatsapp-voice-messages")({
  head: () => {
    const head = guideHead(transcribeWaQ);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, transcribeWaQ.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={transcribeWaQ} />,
});
