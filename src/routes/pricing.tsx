import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "../lib/site";
import { softwareApplicationLd } from "../lib/appSchema";
import { hreflangSet } from "../content/i18n";
import { GuideTemplate, guideHead, type GuideConfig } from "../components/site/GuideTemplate";

const config: GuideConfig = {
  path: "/pricing",
  title: "ReplyLingo Pricing: 3 Free Translations, Free Trial, Plans",
  description:
    "ReplyLingo is free: 3 free translations, reset every week. Pro has a 3-day free trial, then monthly or yearly. Prices vary by country.",
  breadcrumb: "Pricing",
  eyebrow: "Pricing",
  heading: "ReplyLingo pricing: free translations, free trial, monthly and yearly plans",
  subtitle:
    "What is free, what Pro adds, how the 3-day trial works and how to cancel. No surprises.",
  lastUpdated: "Last updated: November 2026",
  note: "Prices are not listed here on purpose: they vary by country and are always shown in the app before you subscribe.",
  published: "2026-11-02",
  modified: "2026-11-02",
  shortAnswer:
    "ReplyLingo is free to start: every new user gets 3 free translations, reset every week, with no payment details needed. To translate without a limit, ReplyLingo Pro is a monthly or yearly subscription that starts with a 3-day free trial for eligible new subscribers. Prices vary by country and are shown in the app before you subscribe.",
  sections: [
    {
      title: "What is free",
      paragraphs: [
        "Everyone gets 3 free translations, reset every week, and you do not need to enter a card to use them. You can continue as a guest or sign in with Google or Apple.",
      ],
      bullets: [
        "Free translations include everything the app does: language detection, transcript, translation, spoken translation and the voice reply.",
        "On the free plan, a reply you record ends with a short spoken ReplyLingo tag. Pro removes it.",
      ],
    },
    {
      title: "ReplyLingo Pro: free trial, monthly and yearly",
      paragraphs: [
        "Pro removes the limit so you can translate and reply as often as you like. You choose between two plans, both billed by the App Store or Google Play:",
      ],
      bullets: [
        "Monthly: billed every month. The most flexible option if you only need it for a while.",
        "Yearly: billed once a year. The app shows the monthly equivalent and the saving compared with paying monthly.",
        "3-day free trial: when you start Pro, new subscribers who are eligible get 3 days of full Pro access first. The app shows the exact trial end date and the price that applies after it, and nothing is charged during the trial.",
      ],
    },
    {
      title: "Why prices vary by country",
      paragraphs: [
        "Apple and Google set the price of a subscription in each country's currency, with local taxes included, so the amount you pay in one country differs from another. That is why this page does not list a number: the price on your paywall screen in the app is the price you will actually be charged. You see it, with the billing period, before you confirm anything.",
      ],
    },
    {
      title: "How to cancel, and what happens if you do",
      numbered: true,
      steps: [
        {
          heading: "Cancel in your store settings",
          items: [
            "iPhone: open Settings, tap your name, then Subscriptions, choose ReplyLingo and tap Cancel Subscription.",
            "Android: open Google Play, tap your profile picture, then Payments & subscriptions, then Subscriptions, choose ReplyLingo and tap Cancel subscription.",
            "To avoid being charged after a free trial, cancel before the trial end date shown in the app. If you cancel during the trial you keep Pro until the trial ends.",
          ],
        },
      ],
      paragraphs: [
        "Purchases and refunds are handled by Apple or Google, not by ReplyLingo directly, so refund requests go through the store you bought from. Deleting the app does not cancel a subscription.",
      ],
    },
  ],
  table: {
    title: "Free vs Pro at a glance",
    minWidth: "28rem",
    headers: ["", "Free", "Pro"],
    rows: [
      [
        "Cost to start",
        "Free, no payment details",
        "3-day free trial if eligible, then monthly or yearly",
      ],
      ["Translations", "3 free translations, reset every week", "No limit"],
      [
        "Voice reply in their language",
        "Yes, ends with a short spoken ReplyLingo tag",
        "Yes, without the tag",
      ],
      ["Languages and features", "All of them", "All of them"],
      ["Cancel", "Nothing to cancel", "Anytime in App Store or Google Play settings"],
    ],
  },
  images: [],
  faqs: [
    {
      q: "Is ReplyLingo free?",
      a: "It is free to start. You get 3 free translations, reset every week, with no payment details, enough to try it on real voice messages. Pro removes the limit.",
    },
    {
      q: "How much does ReplyLingo Pro cost?",
      a: "It depends on your country. Apple and Google set the price in local currency, and the app shows the exact monthly and yearly price on the paywall before you subscribe.",
    },
    {
      q: "Is there a free trial?",
      a: "Yes. New subscribers who are eligible get a 3-day free trial of Pro. The app shows when it ends and what the price is afterwards, and you can cancel in your store settings before the trial ends to avoid being charged.",
    },
    {
      q: "Should I choose the monthly or the yearly plan?",
      a: "Monthly suits a short stay or a trial run. Yearly suits regular use, because the app shows a lower monthly equivalent and the saving compared with paying monthly.",
    },
    {
      q: "Do the free translations reset?",
      a: "They reset every week. If you use them up before the reset, the app asks you to start Pro.",
    },
    {
      q: "How do I cancel my subscription or trial?",
      a: "In your phone's store settings: Settings > your name > Subscriptions on iPhone, or Google Play > Payments & subscriptions > Subscriptions on Android. Cancel before the trial ends to avoid the first charge.",
    },
    {
      q: "Can I get a refund?",
      a: "Payments are processed by Apple or Google, so refund requests are made to them. ReplyLingo cannot refund a store purchase directly.",
    },
  ],
  related: [
    { to: "/free-voice-message-translator-app", label: "Free voice message translator app" },
    { to: "/faq", label: "ReplyLingo FAQ: 20 common questions" },
    { to: "/languages", label: "Supported languages" },
    { to: "/translate-whatsapp-voice-message", label: "How to translate a WhatsApp voice message" },
  ],
  ctaTitle: "Start free: 3 free translations, reset every week",
};

export const Route = createFileRoute("/pricing")({
  head: () => {
    const head = guideHead(config);
    return {
      ...head,
      links: [...head.links, ...hreflangSet(absoluteUrl, config.path)],
      scripts: [
        ...head.scripts,
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationLd()) },
      ],
    };
  },
  component: () => <GuideTemplate config={config} />,
});
