import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { persianVoice } from "../content/i18n/batch33/en";

export const Route = createFileRoute("/translate-persian-voice-message-to-english")({
  head: () => {
    const head = guideHead(persianVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, persianVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={persianVoice} />,
});
