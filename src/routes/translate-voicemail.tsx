import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { voicemailGuide } from "../content/i18n/batch9/en";

export const Route = createFileRoute("/translate-voicemail")({
  head: () => {
    const head = guideHead(voicemailGuide);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, "/translate-voicemail")] };
  },
  component: () => <GuideTemplate config={voicemailGuide} />,
});
