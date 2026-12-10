import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { songOnWhatsapp } from "../content/i18n/batch27/en";

export const Route = createFileRoute("/translate-song-sent-on-whatsapp")({
  head: () => {
    const head = guideHead(songOnWhatsapp);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, songOnWhatsapp.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={songOnWhatsapp} />,
});
