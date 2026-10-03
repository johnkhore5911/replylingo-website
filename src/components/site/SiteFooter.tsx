import { Link } from "@tanstack/react-router";
import { Languages } from "lucide-react";
import { LANGUAGE_LINKS } from "@/content/i18n/codes";

const links = [
  { to: "/guides", label: "All Guides" },
  { to: "/translate-whatsapp-voice-message", label: "Translate a WhatsApp Voice Message" },
  {
    to: "/translate-whatsapp-voice-message-to-english",
    label: "Translate a Voice Message to English",
  },
  { to: "/translate-voice-messages-any-app", label: "Translate Voice Messages from Any App" },
  { to: "/voice-message-translator-for-family", label: "Translator for Family" },
  { to: "/voice-message-translator-for-couples", label: "Translator for Long-Distance Couples" },
  { to: "/best-whatsapp-voice-message-translator", label: "Best WhatsApp Voice Translator" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms" },
  { to: "/support", label: "Support" },
  { to: "/delete-account", label: "Delete Account" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/70 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="bg-gradient-primary grid h-9 w-9 shrink-0 place-items-center rounded-2xl text-primary-foreground">
                <Languages className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold">ReplyLingo</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              AI powered voice message translation for iOS and Android.
            </p>
          </div>

          <nav aria-label="Footer" className="grid gap-3 sm:grid-cols-2 sm:gap-x-16">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
            {LANGUAGE_LINKS.map((l) => (
              <Link
                key={l.lang}
                to="/$lang"
                params={{ lang: l.lang }}
                hrefLang={l.locale}
                lang={l.locale}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {l.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-1 border-t border-border/70 pt-6 text-xs text-muted-foreground">
          <p>Copyright © 2026 ReplyLingo</p>
          <p>Designed with the same visual identity as the mobile app.</p>
        </div>
      </div>
    </footer>
  );
}
