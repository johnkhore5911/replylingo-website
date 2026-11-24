import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { hearlessGuide } from "../content/i18n/batch14/en";

export const Route = createFileRoute("/replylingo-vs-hearless")({
  head: () => {
    const head = guideHead(hearlessGuide);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, hearlessGuide.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={hearlessGuide} />,
});
