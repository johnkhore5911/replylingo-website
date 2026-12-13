import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { spanishVoicemailGreeting } from "../content/i18n/batch30/en";

export const Route = createFileRoute("/spanish-voicemail-greeting")({
  head: () => {
    const head = guideHead(spanishVoicemailGreeting);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, spanishVoicemailGreeting.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={spanishVoicemailGreeting} />,
});
