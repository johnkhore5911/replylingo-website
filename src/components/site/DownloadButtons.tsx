import { Apple, PlayCircle } from "lucide-react";

// Single place to flip when Android ships: swap `androidReady` to true and
// give it a real Play Store href. Nothing else on the site references
// these URLs directly.
const APP_STORE_URL = "https://apps.apple.com/ph/app/replylingo/id6796236720";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.johnnykhore.replylingo";
const androidReady = false;

export function DownloadButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-3 sm:flex-row sm:justify-center ${className}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-primary inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:w-auto"
      >
        <Apple className="h-5 w-5" aria-hidden="true" />
        Download on the App Store
      </a>

      {androidReady ? (
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="surface-card inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
        >
          <PlayCircle className="h-5 w-5" aria-hidden="true" />
          Get it on Google Play
        </a>
      ) : (
        <span
          aria-label="Android app coming soon"
          className="surface-card inline-flex w-full cursor-default items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-muted-foreground sm:w-auto"
        >
          <PlayCircle className="h-5 w-5" aria-hidden="true" />
          Android — Coming Soon
        </span>
      )}
    </div>
  );
}
