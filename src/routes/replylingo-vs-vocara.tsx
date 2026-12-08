import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { vocaraVs } from "../content/i18n/batch25/en";

export const Route = createFileRoute("/replylingo-vs-vocara")({
  head: () => {
    const head = guideHead(vocaraVs);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, vocaraVs.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={vocaraVs} />,
});
