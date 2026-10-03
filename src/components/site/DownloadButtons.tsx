import { Apple, PlayCircle } from "lucide-react";
import { trackStoreClick } from "@/lib/webTracking";

const APP_STORE_URL = "https://apps.apple.com/app/id6796236720";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.johnnykhore.replylingo";

export function DownloadButtons({
  className = "",
  labels = { appStore: "Download on the App Store", googlePlay: "Get it on Google Play" },
}: {
  className?: string;
  labels?: { appStore: string; googlePlay: string };
}) {
  return (
    <div className={`flex flex-col items-center gap-3 sm:flex-row sm:justify-center ${className}`}>
      <a
        href={APP_STORE_URL}
        onClick={() => trackStoreClick("app_store")}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-primary inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:w-auto"
      >
        <Apple className="h-5 w-5" aria-hidden="true" />
        {labels.appStore}
      </a>

      <a
        href={PLAY_STORE_URL}
        onClick={() => trackStoreClick("google_play")}
        target="_blank"
        rel="noopener noreferrer"
        className="surface-card inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
      >
        <PlayCircle className="h-5 w-5" aria-hidden="true" />
        {labels.googlePlay}
      </a>
    </div>
  );
}
