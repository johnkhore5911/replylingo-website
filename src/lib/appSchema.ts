import { absoluteUrl } from "./site";
import { LANGUAGES } from "../content/i18n";

// One SoftwareApplication JSON-LD object, reused on the homepage, pricing page and comparison page
// so every page describes the app identically. No ratings or review counts are included on purpose:
// the app has no verified rating data on this site.
export const APP_STORE_URL = "https://apps.apple.com/app/id6796236720";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.johnnykhore.replylingo";

export function softwareApplicationLd(url: string = absoluteUrl("/")) {
  return {
    "@context": "https://schema.org",
    "@type": ["MobileApplication", "SoftwareApplication"],
    name: "ReplyLingo",
    alternateName: "ReplyLingo WhatsApp Voice Message Translator",
    operatingSystem: "iOS, Android",
    applicationCategory: "UtilitiesApplication",
    description:
      "ReplyLingo translates voice messages from WhatsApp, Telegram and any app that can share audio. Read and hear the translation in your language, then reply by voice in the sender's language.",
    url,
    image: absoluteUrl("/og-image.jpg"),
    screenshot: absoluteUrl("/screenshots/hero-app-preview2.webp"),
    inLanguage: ["en", ...LANGUAGES.map((l) => l.locale)],
    featureList: [
      "Share a voice message from WhatsApp, Telegram, Signal or any app that can share audio",
      "Detects the spoken language automatically",
      "Shows the original transcript next to the translation",
      "Reads the translation aloud",
      "Reply by voice: you speak your language and the sender hears theirs (55 languages)",
      "Translate into 100+ languages",
      "Voice messages up to about 3 minutes",
      "No account needed: continue as a guest",
      "Conversation history stays on your phone",
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      category: "Freemium",
      description: "Free to start: 3 free translations, reset every week. ReplyLingo Pro removes the limit.",
    },
    downloadUrl: [APP_STORE_URL, PLAY_STORE_URL],
  };
}
