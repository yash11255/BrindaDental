"use client";

import { useEffect, useRef, useState } from "react";

/** Clean, seek-safe ambient clinic tour video for the hero section.
 *  Autoplays muted inline; respects prefers-reduced-motion; provides an accessible play/pause control. */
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
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-wine-dark shadow-[0_28px_64px_-24px_rgba(61,15,31,0.42)]">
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
        className="h-full w-full object-cover"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-wine-dark/45 to-transparent"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play clinic tour video" : "Pause clinic tour video"}
        aria-pressed={paused}
        className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-wine-dark/75 text-white backdrop-blur-sm transition-colors hover:bg-wine-dark sm:bottom-3.5 sm:right-3.5 sm:h-10 sm:w-10"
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
