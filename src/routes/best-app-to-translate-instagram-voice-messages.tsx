import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { instagramApp } from "../content/i18n/batch19/en";

export const Route = createFileRoute("/best-app-to-translate-instagram-voice-messages")({
  head: () => {
    const head = guideHead(instagramApp);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, "/best-app-to-translate-instagram-voice-messages")],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={instagramApp} />,
});
