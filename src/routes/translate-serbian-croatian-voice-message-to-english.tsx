import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { serbianCroatianVoice } from "../content/i18n/batch36/en";

export const Route = createFileRoute("/translate-serbian-croatian-voice-message-to-english")({
  head: () => {
    const head = guideHead(serbianCroatianVoice);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, serbianCroatianVoice.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={serbianCroatianVoice} />,
});
