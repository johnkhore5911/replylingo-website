import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { SOURCE_LANGS, sourceGuide } from "../content/pairs";

const config = sourceGuide(SOURCE_LANGS.find((l) => l.slug === "vietnamese")!);

export const Route = createFileRoute("/translate-vietnamese-voice-message-to-english")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      links: [
        ...head.links,
        ...hreflangSet(absoluteUrl, "/translate-vietnamese-voice-message-to-english"),
      ],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
