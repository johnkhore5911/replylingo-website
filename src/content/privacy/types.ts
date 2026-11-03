export type PrivacySection = { title: string; paragraphs?: string[]; bullets?: string[] };

// One translated privacy policy. The structure is identical in every language so nothing can be
// dropped in translation; English (/privacy) remains the authoritative text.
export type PrivacyDoc = {
  title: string; // <title>, <= 60 chars
  description: string; // meta description, <= 155 chars
  h1: string;
  subtitle: string;
  updated: string; // "Last updated: November 2026"
  languageLabel: string; // label for the dropdown, e.g. "Language"
  notice: string; // "Translation for convenience; the English version applies if they differ"
  englishLinkLabel: string; // "Read the English version"
  summary: {
    heading: string;
    points: { lead: string; body: string }[]; // exactly 4
    transparency: { before: string; openaiLink: string; between: string; googleLink: string; after: string };
  };
  sections: PrivacySection[]; // exactly 11, in this order: processed data, recipients, storage and retention, account and usage, purposes, choices and consent, deletion, analytics, subscriptions, security, children
  contact: { heading: string; email: string; phone: string };
};
