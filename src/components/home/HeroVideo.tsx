"use client";

import { useEffect, useRef, useState } from "react";

/** Full-bleed ambient clinic tour video used as the hero background.
 *  Autoplays muted inline, respects prefers-reduced-motion, and exposes an accessible play/pause toggle. */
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
    <>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <video
          ref={ref}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          className="h-full w-full object-cover object-center"
        />
        {/* Directional wine cinema scrim: crisp legibility on left/bottom, luminous video breathing on right/top */}
        <div className="absolute inset-0 bg-gradient-to-t from-wine-dark/95 via-wine-dark/75 to-wine-dark/50 lg:bg-gradient-to-r lg:from-wine-dark/92 lg:via-wine-dark/68 lg:to-wine-dark/25" />
        <div className="absolute inset-x-0 bottom-0 hidden h-44 bg-gradient-to-t from-wine-dark/90 via-wine-dark/45 to-transparent lg:block" />
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? `Play background video: ${title}` : `Pause background video: ${title}`}
        aria-pressed={paused}
        className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-wine-dark/55 text-white backdrop-blur-sm transition-colors hover:bg-wine-dark/80 sm:right-6 sm:top-6 lg:bottom-7 lg:right-8 lg:top-auto"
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
    </>
  );
}
