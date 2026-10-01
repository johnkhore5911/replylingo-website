// Ready-made push notifications for the admin broadcast tool. Title <= 65
// chars and body <= 240 chars (enforced by the backend as well).
export type NotificationPreset = { id: string; label: string; title: string; body: string };

export const NOTIFICATION_PRESETS: NotificationPreset[] = [
  {
    id: "sale-50",
    label: "50% off sale",
    title: "🔥 50% OFF ReplyLingo — today only",
    body: "Understand every voice message in your language, now at half price. Grab ReplyLingo Premium before the sale ends.",
  },
  {
    id: "sale-everyone",
    label: "Sale: affordable for everyone",
    title: "We cut our price in half 💙",
    body: "We want everyone to understand every voice note. ReplyLingo Premium is now 50% off — unlimited translations for less.",
  },
  {
    id: "sale-ending",
    label: "Sale ending soon",
    title: "⏰ Last chance: 50% off ends soon",
    body: "Your half-price ReplyLingo Premium offer is almost gone. Upgrade now and never miss a voice message again.",
  },
  {
    id: "sale-family",
    label: "Sale: family & friends",
    title: "Talk to family in any language 🌍",
    body: "Voice notes from loved ones, understood instantly. ReplyLingo Premium is 50% off right now — open the app to claim it.",
  },
  {
    id: "free-limit",
    label: "Out of free translations",
    title: "Need more translations? Now 50% off",
    body: "Keep translating voice messages without limits. Premium is half price for a short time — tap to upgrade.",
  },
  {
    id: "new-feature",
    label: "New feature",
    title: "New in ReplyLingo ✨",
    body: "We just shipped improvements to make voice translation faster and clearer. Update the app and try it now.",
  },
  {
    id: "reengage",
    label: "Come back (re-engage)",
    title: "Got a voice note waiting?",
    body: "Share it into ReplyLingo and hear it translated in seconds. Premium is 50% off if you need more.",
  },
];
