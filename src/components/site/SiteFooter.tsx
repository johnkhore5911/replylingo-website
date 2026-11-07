import { Link } from "@tanstack/react-router";
import { Languages } from "lucide-react";
import { LANGUAGE_LINKS } from "@/content/i18n/codes";
import { GUIDE_LINKS } from "@/content/guides";

const links = [
  { to: "/guides", label: "All Guides" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms" },
  { to: "/support", label: "Support" },
  { to: "/delete-account", label: "Delete Account" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/70 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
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

          <div className="grid gap-10 sm:grid-cols-3 sm:gap-x-12">
            <nav aria-label="Guides" className="grid content-start gap-3">
              <h2 className="text-sm font-semibold text-foreground">Guides</h2>
              {GUIDE_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <nav aria-label="Languages" className="grid content-start gap-3">
              <h2 className="text-sm font-semibold text-foreground">Languages</h2>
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

            <nav aria-label="Footer" className="grid content-start gap-3">
              <h2 className="text-sm font-semibold text-foreground">ReplyLingo</h2>
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Featured on
          </span>
          <a
            href="https://alternativeto.net/software/replylingo/about/?utm_source=badge&utm_medium=referral"
            target="_blank"
            rel="noopener"
            className="inline-block max-w-full"
          >
            <img
              src="https://alternativeto.net/static/badges/badge-compact-color.svg"
              alt="ReplyLingo on AlternativeTo"
              width="244"
              height="79"
              loading="lazy"
              className="h-auto w-[180px] max-w-full sm:w-[244px]"
            />
          </a>
          <a
            href="https://fazier.com"
            target="_blank"
            rel="noopener"
            className="inline-block max-w-full"
          >
            <img
              src="https://fazier.com/api/v1/public/badges/launch_badges.svg?badge_type=launched&theme=light"
              alt="Fazier badge"
              width="120"
              loading="lazy"
              className="h-auto w-[120px] max-w-full"
            />
          </a>
          <a
            href="https://startupbase.io/products/replylingo?utm_source=startupbase&utm_medium=badge&utm_campaign=launch-badge-light"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block max-w-full"
          >
            <img
              src="https://statics.startupbase.io/site/badges/launched-on-sb.svg"
              alt="Launched on StartupBase"
              width="206"
              height="55"
              loading="lazy"
              style={{ height: 55, width: "auto" }}
            />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-1 border-t border-border/70 pt-6 text-xs text-muted-foreground">
          <p>Copyright © 2026 ReplyLingo</p>
          <p>Designed with the same visual identity as the mobile app.</p>
        </div>
      </div>
    </footer>
  );
}
