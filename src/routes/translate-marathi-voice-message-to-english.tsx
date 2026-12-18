import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { marathiVoice } from "../content/i18n/batch33/en";

export const Route = createFileRoute("/translate-marathi-voice-message-to-english")({
  head: () => {
    const head = guideHead(marathiVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, marathiVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={marathiVoice} />,
});
