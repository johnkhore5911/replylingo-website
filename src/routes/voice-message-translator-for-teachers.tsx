import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { teachersVoice } from "../content/i18n/batch40/en";

export const Route = createFileRoute("/voice-message-translator-for-teachers")({
  head: () => {
    const head = guideHead(teachersVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, teachersVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={teachersVoice} />,
});
