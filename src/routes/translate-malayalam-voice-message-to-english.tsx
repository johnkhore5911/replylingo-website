import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { malayalamToEnglish } from "../content/i18n/batch27/en";

export const Route = createFileRoute("/translate-malayalam-voice-message-to-english")({
  head: () => {
    const head = guideHead(malayalamToEnglish);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, malayalamToEnglish.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={malayalamToEnglish} />,
});
