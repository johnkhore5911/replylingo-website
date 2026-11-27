import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { freeNotesApp } from "../content/i18n/batch17/en";

export const Route = createFileRoute("/free-app-to-translate-voice-notes")({
  head: () => {
    const head = guideHead(freeNotesApp);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, freeNotesApp.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={freeNotesApp} />,
});
