import { createFileRoute } from "@tanstack/react-router";
import { GuideTemplate, guideHead } from "../components/site/GuideTemplate";
import { hreflangSet } from "../content/i18n";
import { softwareApplicationLd } from "../lib/appSchema";
import { absoluteUrl } from "../lib/site";
import { whatsappVoiceMessageTranslator } from "../content/i18n/batch29/en";

export const Route = createFileRoute("/whatsapp-voice-message-translator")({
  head: () => {
    const head = guideHead(whatsappVoiceMessageTranslator);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, whatsappVoiceMessageTranslator.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={whatsappVoiceMessageTranslator} />,
});
