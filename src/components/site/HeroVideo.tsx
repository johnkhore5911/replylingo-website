import { useEffect, useRef, useState } from "react";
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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!playing) return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      // Autoplay policy (e.g. iOS Safari) blocked playback with sound:
      // retry muted. Controls stay visible so the viewer can unmute.
      video.muted = true;
      video.play().catch(() => {});
    });
  }, [playing]);

  if (playing) {
    return (
      <video
        ref={videoRef}
        src="/videos/replylingo-demo.mp4"
        poster={POSTER}
        controls
        playsInline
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
        className="absolute top-1/2 left-1/2 grid h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_30px_-6px_rgb(0_0_0/0.45)] ring-4 ring-white/40 transition-transform hover:scale-105 focus-visible:ring-primary/50 focus-visible:outline-none active:scale-95"
      >
        <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
      </button>
    </div>
  );
}
