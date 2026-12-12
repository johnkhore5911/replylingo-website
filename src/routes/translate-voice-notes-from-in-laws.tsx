import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { voiceNotesFromInLaws } from "../content/i18n/batch29/en";

export const Route = createFileRoute("/translate-voice-notes-from-in-laws")({
  head: () => {
    const head = guideHead(voiceNotesFromInLaws);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, voiceNotesFromInLaws.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={voiceNotesFromInLaws} />,
});
