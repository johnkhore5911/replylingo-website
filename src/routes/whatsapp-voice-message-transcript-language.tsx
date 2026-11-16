import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { transcriptLanguageGuide } from "../content/i18n/batch9/en";

export const Route = createFileRoute("/whatsapp-voice-message-transcript-language")({
  head: () => {
    const head = guideHead(transcriptLanguageGuide);
    return { ...head, links: [...head.links, ...hreflangSet(absoluteUrl, "/whatsapp-voice-message-transcript-language")] };
  },
  component: () => <GuideTemplate config={transcriptLanguageGuide} />,
});
