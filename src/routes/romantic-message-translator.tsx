import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { romanticTranslator } from "../content/i18n/batch26/en";

export const Route = createFileRoute("/romantic-message-translator")({
  head: () => {
    const head = guideHead(romanticTranslator);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, romanticTranslator.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={romanticTranslator} />,
});
