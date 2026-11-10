import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { enAppGuide } from "../content/i18n/batch8/apps-en-config";

const config = enAppGuide("snapchat");

export const Route = createFileRoute("/translate-snapchat-voice-message")({
  head: () => {
    const head = guideHead(config);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, "/translate-snapchat-voice-message")] };
  },
  component: () => <GuideTemplate config={config} />,
});
