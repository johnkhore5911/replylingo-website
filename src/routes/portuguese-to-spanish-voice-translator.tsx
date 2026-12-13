import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { portugueseToSpanishVoice } from "../content/i18n/batch30/en";

export const Route = createFileRoute("/portuguese-to-spanish-voice-translator")({
  head: () => {
    const head = guideHead(portugueseToSpanishVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, portugueseToSpanishVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={portugueseToSpanishVoice} />,
});
