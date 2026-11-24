import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { nottaGuide } from "../content/i18n/batch14/en";

export const Route = createFileRoute("/replylingo-vs-notta")({
  head: () => {
    const head = guideHead(nottaGuide);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, nottaGuide.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={nottaGuide} />,
});
