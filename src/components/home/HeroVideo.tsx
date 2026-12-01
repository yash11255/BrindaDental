"use client";

import { useEffect, useRef, useState } from "react";

/** Clinic tour video for the hero:
 *  - Mobile (< md): edge-to-edge uncropped 16:9 video at the top of the dark-wine hero, fading smoothly into the copy below.
 *  - Desktop (md+): full-bleed background filling the exact 16:9 aspect-video hero with zero cropping and zero black bars. */
export default function HeroVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      setPaused(true);
      return;
    }
    const p = v.play();
    if (p) p.catch(() => setPaused(true));
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPaused(false)).catch(() => setPaused(true));
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-wine-dark md:absolute md:inset-0 md:aspect-auto md:h-full">
      <video
        ref={ref}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={title}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="h-full w-full object-cover object-center md:object-[50%_15%]"
      />

      {/* Mobile: subtle bottom melt into the deep wine copy canvas so zero text covers the video */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-wine-dark via-wine-dark/35 to-transparent md:hidden"
      />

      {/* Desktop: directional wine cinema scrim — strong legibility on left, vibrant unclipped video on right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-wine-dark/88 via-wine-dark/55 to-wine-dark/12 md:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-36 bg-gradient-to-t from-wine-dark/70 via-wine-dark/25 to-transparent md:block"
      />

      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? `Play clinic video: ${title}` : `Pause clinic video: ${title}`}
        aria-pressed={paused}
        className="absolute bottom-3 right-3 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-wine-dark/65 text-white backdrop-blur-sm transition-colors hover:bg-wine-dark/90 md:bottom-auto md:right-6 md:top-6 md:h-10 md:w-10"
      >
        {paused ? (
          <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
          </svg>
        )}
      </button>
    </div>
  );
}
