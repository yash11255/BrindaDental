"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cosmetologyInstagram, images, instagram, instagramEmbed, videos } from "@/lib/site";
import { InstagramIcon } from "@/components/Icon";

/** Clinic video in a phone-shaped card. Muted preview plays on hover/when tapped; tap again for sound. */
function VideoTile({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (!playing) { v.play(); setPlaying(true); }
    else if (!sound) { v.muted = false; setSound(true); }
    else { v.pause(); v.muted = true; setPlaying(false); setSound(false); }
  };
  return (
    <div
      className="lift group relative block aspect-[9/16] w-[215px] overflow-hidden rounded-[22px] bg-ink sm:w-[232px] xl:w-full"
      onMouseEnter={() => { if (!playing) ref.current?.play(); }}
      onMouseLeave={() => { if (!playing) ref.current?.pause(); }}
    >
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-dark/85 via-wine-dark/20 to-wine-dark/15" />
      <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-clay px-2.5 py-1 text-[11px] font-semibold text-white">● Clinic video</span>
      <button
        type="button"
        onClick={toggle}
        aria-label={!playing ? `Play: ${title}` : !sound ? "Turn sound on" : "Pause"}
        className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink shadow-lg transition-transform duration-300 hover:scale-110 sm:h-14 sm:w-14 xl:h-12 xl:w-12"
      >
        {!playing ? <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5"><path d="M8 5v14l11-7z" /></svg>
          : !sound ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5 6 9H3v6h3l5 4V5Zm5.5 3.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></svg>
          : <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>}
      </button>
      <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
        <span className="block font-serif text-[16px] leading-snug text-paper xl:text-[15px]">{title}</span>
        <span className="mt-1 block text-xs text-paper/75">{!playing ? "Tap to play" : !sound ? "Tap for sound" : "Tap to pause"}</span>
      </span>
    </div>
  );
}

/** Reels strip shown right under the hero. Each reel is Instagram's official iframe embed (lazy-loaded).
 *  Desktop (xl+): centered 6-column row aligned with container-x.
 *  Mobile / tablet: swipeable, snap-scrolling row with safe left/right padding and no left-edge clipping. */
export default function InstagramReels() {
  const embeds = instagram.reels.map(instagramEmbed).filter((u): u is string => !!u);
  const track = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  const scroll = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  const header = (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium tracking-[0.12em] text-gold">
          <InstagramIcon size={14} className="shrink-0" />
          <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="hover:underline">@{instagram.handle}</a>
          <span aria-hidden className="text-gold/50">·</span>
          <a href={cosmetologyInstagram.url} target="_blank" rel="noopener noreferrer" className="hover:underline">@{cosmetologyInstagram.handle}</a>
        </p>
        <h2 className="h2 mt-3">See the clinic in motion.</h2>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        {embeds.length > 2 && (
          <>
            <button onClick={() => scroll(-1)} aria-label="Previous reels" className="hidden h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink/50 hover:bg-white md:grid">←</button>
            <button onClick={() => scroll(1)} aria-label="Next reels" className="hidden h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink/50 hover:bg-white md:grid">→</button>
          </>
        )}
        <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 text-[14px]">
          <InstagramIcon size={16} /> Dental Instagram
        </a>
        <a href={cosmetologyInstagram.url} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 text-[14px]">
          <InstagramIcon size={16} /> Cosmetology Instagram
        </a>
      </div>
    </div>
  );

  if (!embeds.length) {
    // Preview tiles until real reel links are added in site.ts — each opens the matching Instagram profile.
    const previews = [
      { img: images.implantRoom, title: "Our implant suite", url: instagram.url },
      { img: images.facial, title: "The cosmetology wing", url: cosmetologyInstagram.url },
      { img: images.teamWide, title: "Meet the team", url: instagram.url },
      { img: images.reception, title: "Welcome to the clinic", url: instagram.url },
    ];
    return (
      <section className="bg-paper py-12 md:py-14" aria-label="Instagram">
        <div className="container-x">{header}</div>
        <div className="no-scrollbar mt-8 snap-x snap-mandatory scroll-px-5 overflow-x-auto pb-2 sm:scroll-px-8 xl:overflow-visible">
          <ul
            className="mx-auto flex w-max gap-4 px-5 sm:px-8 xl:grid xl:w-full xl:max-w-[1240px] xl:grid-cols-6 xl:px-8"
          >
            <li className="shrink-0 snap-start xl:min-w-0"><VideoTile {...videos.patient} /></li>
            <li className="shrink-0 snap-start xl:min-w-0"><VideoTile {...videos.intro} title="Precision. Confidence. Your smile." /></li>
            {previews.map((v) => (
              <li key={v.title} className="shrink-0 snap-start xl:min-w-0">
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${v.title} — watch on Instagram`}
                  className="lift group relative block aspect-[9/16] w-[215px] overflow-hidden rounded-[22px] bg-ink sm:w-[232px] xl:w-full"
                >
                  <Image
                    src={v.img.src}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 190px, 232px"
                    className="object-cover opacity-95 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-wine-dark/85 via-wine-dark/20 to-wine-dark/15" />
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-ink/55 px-2.5 py-1 text-[11px] font-medium text-paper backdrop-blur-sm">
                    <InstagramIcon size={12} /> Reel
                  </span>
                  <span aria-hidden className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper/90 text-ink shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14 xl:h-12 xl:w-12">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-4">
                    <span className="block font-serif text-[16px] leading-snug text-paper xl:text-[15px]">{v.title}</span>
                    <span className="mt-1 block text-xs text-paper/75">Watch on Instagram →</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-paper py-12 md:py-14" aria-labelledby="ig-h">
      <div className="container-x">
        <span id="ig-h" className="sr-only">Instagram reels</span>
        {header}
      </div>
      <div ref={track} className="no-scrollbar mt-8 snap-x snap-mandatory scroll-px-5 overflow-x-auto scroll-smooth pb-2 sm:scroll-px-8">
        <ul className="mx-auto flex w-max gap-4 px-5 sm:px-8">
          {embeds.map((src, i) => (
            <li key={src} className="relative w-[280px] shrink-0 snap-start overflow-hidden rounded-[22px] bg-white ring-1 ring-line sm:w-[320px]">
              {!loaded[i] && (
                <div aria-hidden className="absolute inset-0 animate-pulse bg-sand" />
              )}
              <iframe
                src={src}
                title={`Instagram reel ${i + 1} from @${instagram.handle}`}
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                scrolling="no"
                onLoad={() => setLoaded((l) => ({ ...l, [i]: true }))}
                className="relative block h-[560px] w-full border-0 sm:h-[620px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
