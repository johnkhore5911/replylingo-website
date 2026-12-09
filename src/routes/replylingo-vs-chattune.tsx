import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { chattuneVs } from "../content/i18n/batch26/en";

export const Route = createFileRoute("/replylingo-vs-chattune")({
  head: () => {
    const head = guideHead(chattuneVs);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, chattuneVs.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={chattuneVs} />,
});
