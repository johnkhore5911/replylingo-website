import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { sendQ } from "../content/i18n/batch18/en";

export const Route = createFileRoute("/send-voice-message-in-another-language")({
  head: () => {
    const head = guideHead(sendQ);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, sendQ.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={sendQ} />,
});
