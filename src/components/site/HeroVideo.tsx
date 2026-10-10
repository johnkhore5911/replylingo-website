import { useState } from "react";
import { Play } from "lucide-react";

const POSTER = "/screenshots/hero-app-preview2.webp";
const POSTER_ALT =
  "ReplyLingo translating a voice message from Amma in Punjabi and preparing a spoken reply";

/**
 * Click-to-play hero demo. The poster image is what ships on first paint; the
 * <video> element (and its network request) only exists after the click.
 */
export function HeroVideo() {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        src="/videos/replylingo-demo.mp4"
        poster={POSTER}
        controls
        playsInline
        autoPlay
        preload="none"
        muted={false}
        aria-label="ReplyLingo demo: translate a WhatsApp voice message and reply by voice"
        className="aspect-[1024/1536] w-full rounded-[2rem] bg-black object-contain shadow-lift"
      />
    );
  }

  return (
    <div className="relative">
      <img
        src={POSTER}
        alt={POSTER_ALT}
        width={1024}
        height={1536}
        className="w-full rounded-[2rem] shadow-lift"
        loading="eager"
        fetchPriority="high"
      />
      <button
        type="button"
        onClick={() => setPlaying(true)}
        aria-label="Play the ReplyLingo demo video"
        className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-primary shadow-lift ring-8 ring-white/30 transition-transform hover:scale-105 focus-visible:ring-primary/50 focus-visible:outline-none active:scale-95 sm:h-20 sm:w-20"
      >
        <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
      </button>
    </div>
  );
}
