import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { botQ } from "../content/i18n/batch18/en";

export const Route = createFileRoute("/whatsapp-bot-to-translate-voice-messages")({
  head: () => {
    const head = guideHead(botQ);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, botQ.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={botQ} />,
});
