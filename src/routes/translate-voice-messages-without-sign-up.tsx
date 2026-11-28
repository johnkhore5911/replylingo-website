import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { noSignUpQ } from "../content/i18n/batch18/en";

export const Route = createFileRoute("/translate-voice-messages-without-sign-up")({
  head: () => {
    const head = guideHead(noSignUpQ);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, noSignUpQ.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={noSignUpQ} />,
});
