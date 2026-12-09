import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { voxentiVs } from "../content/i18n/batch26/en";

export const Route = createFileRoute("/replylingo-vs-voxenti")({
  head: () => {
    const head = guideHead(voxentiVs);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, voxentiVs.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={voxentiVs} />,
});
