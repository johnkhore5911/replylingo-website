import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { signalApp } from "../content/i18n/batch17/en";

export const Route = createFileRoute("/best-app-to-translate-signal-voice-messages")({
  head: () => {
    const head = guideHead(signalApp);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, signalApp.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={signalApp} />,
});
