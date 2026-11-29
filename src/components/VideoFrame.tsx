"use client";

import { useRef, useState } from "react";

/** Framed video with a poster + big play button. On play it switches to native controls.
 *  `ambient` plays muted on loop in the background (used as decorative motion). */
export default function VideoFrame({ src, poster, title, ambient = false, className = "" }: {
  src: string; poster: string; title: string; ambient?: boolean; className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  if (ambient) {
    return (
      <video src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={title}
        className={`h-full w-full object-cover ${className}`} />
    );
  }

  return (
    <div className={`group relative overflow-hidden bg-wine-dark ${className}`}>
      <video ref={ref} src={src} poster={poster} playsInline preload="metadata" controls={playing}
        onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" aria-label={title} />
      {!playing && (
        <button type="button" onClick={() => { ref.current?.play(); setPlaying(true); }}
          className="absolute inset-0 grid place-items-center bg-wine-dark/35 text-white transition-colors hover:bg-wine-dark/25" aria-label={`Play: ${title}`}>
          <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white text-forest shadow-2xl transition-transform duration-300 group-hover:scale-110">
            <span aria-hidden className="absolute inset-0 rounded-full bg-white/60 motion-safe:animate-ping" />
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="relative ml-1"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <span className="absolute bottom-5 left-5 right-5 text-left font-serif text-lg font-semibold">{title}</span>
        </button>
      )}
    </div>
  );
}
