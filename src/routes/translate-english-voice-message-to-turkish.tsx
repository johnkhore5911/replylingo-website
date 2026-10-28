import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { TARGET_LANGS, targetGuide } from "../content/pairs";

const config = targetGuide(TARGET_LANGS.find((l) => l.slug === "turkish")!);

export const Route = createFileRoute("/translate-english-voice-message-to-turkish")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      links: [
        ...head.links,
        ...hreflangSet(absoluteUrl, "/translate-english-voice-message-to-turkish"),
      ],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
