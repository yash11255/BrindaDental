"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  cosmetologyInstagram,
  instagram,
  instagramEmbed,
  instagramReels,
  type InstagramReelItem,
} from "@/lib/site";
import { InstagramIcon } from "@/components/Icon";

/**
 * Chromeless Instagram Reel modal.
 *
 * Instagram's official `/reel/<id>/embed/` document always lays out as:
 *   - Top profile header (.Header): 54px fixed
 *   - 4:5 media frame (.Content): width * 1.25 tall, containing a 9:16 video
 *     centered with 14.84375% pillarbox on each side (visible video width = 0.703125 * iframeWidth)
 *   - Bottom chrome (.HoverCard + .Feedback + .SocialProof + .Footer): 154px fixed
 *
 * Framing the iframe at width = 142.2222% (1 / 0.703125), height = calc(100% + 208px),
 * top = -54px, left = 50% (-50% translateX) inside a 9:16 overflow-hidden viewport
 * hides the Instagram header, like/comment/share/save buttons, comments box, and black sidebars,
 * leaving only the clean 9:16 video player visible.
 */
function ReelModal({
  reels,
  activeIndex,
  onClose,
  onChange,
}: {
  reels: InstagramReelItem[];
  activeIndex: number;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}) {
  const reel = reels[activeIndex];
  const embedSrc = instagramEmbed(reel.url);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const prev = useCallback(() => {
    onChange((activeIndex - 1 + reels.length) % reels.length);
  }, [activeIndex, onChange, reels.length]);

  const next = useCallback(() => {
    onChange((activeIndex + 1) % reels.length);
  }, [activeIndex, onChange, reels.length]);

  useEffect(() => {
    setIframeLoaded(false);
  }, [reel.id]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, prev, next]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${reel.title} — Instagram Reel by @${reel.handle}`}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal top bar above the video frame */}
        <div
          className="mb-2.5 flex items-center justify-between gap-3 px-0.5 text-white"
          style={{
            width: "min(340px, calc((100dvh - 155px) * 9 / 16), calc(100vw - 32px))",
          }}
        >
          <a
            href={reel.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-0 items-center gap-1.5 text-[12px] font-medium text-white/85 transition-colors hover:text-white"
          >
            <InstagramIcon size={14} className="shrink-0 text-gold" />
            <span className="truncate">@{reel.handle}</span>
          </a>
          <div className="flex shrink-0 items-center gap-2">
            <span className="text-[11px] tabular-nums text-white/55">
              {activeIndex + 1} / {reels.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reel"
              className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Video stage + side prev/next arrows on desktop */}
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous reel"
            className="mr-4 hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-white/12 text-white backdrop-blur-sm transition-colors hover:bg-white/25 sm:grid"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Pure 9:16 cropped Instagram embed container — only the video is visible */}
          <div
            className="relative overflow-hidden rounded-[22px] bg-black shadow-2xl ring-1 ring-white/15"
            style={{
              width: "min(340px, calc((100dvh - 155px) * 9 / 16), calc(100vw - 32px))",
              aspectRatio: "9 / 16",
            }}
          >
            {/* Poster + spinner behind the iframe while loading */}
            <Image
              src={reel.poster}
              alt=""
              fill
              sizes="340px"
              className={`object-cover transition-opacity duration-300 ${iframeLoaded ? "opacity-0" : "opacity-60"}`}
            />
            {!iframeLoaded && (
              <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/35">
                <span className="h-9 w-9 animate-spin rounded-full border-2 border-white/25 border-t-white" />
              </div>
            )}

            {embedSrc && (
              <iframe
                key={reel.id}
                src={embedSrc}
                title={`${reel.title} — Reel by @${reel.handle}`}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
                scrolling="no"
                onLoad={() => setIframeLoaded(true)}
                style={{
                  position: "absolute",
                  top: "-56px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "calc(142.2222% + 6px)",
                  height: "calc(100% + 220px)",
                  border: 0,
                  background: "#000",
                }}
                className={`transition-opacity duration-300 ${iframeLoaded ? "opacity-100" : "opacity-0"}`}
              />
            )}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next reel"
            className="ml-4 hidden h-11 w-11 shrink-0 place-items-center rounded-full bg-white/12 text-white backdrop-blur-sm transition-colors hover:bg-white/25 sm:grid"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Compact caption + mobile prev/next controls below video */}
        <div
          className="mt-3 flex items-center justify-between gap-2 px-0.5 text-white"
          style={{
            width: "min(340px, calc((100dvh - 155px) * 9 / 16), calc(100vw - 32px))",
          }}
        >
          <div className="min-w-0">
            <p className="truncate font-serif text-[15px] leading-snug text-white">{reel.title}</p>
            <a
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-0.5 inline-block text-[11px] text-white/60 transition-colors hover:text-white"
            >
              Open on Instagram ↗
            </a>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous reel"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next reel"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/**
 * "See the clinic in motion." Instagram Reels strip.
 * Shows crisp 9:16 cover posters from @implantologist_drbindra and @dr.cosmetologist_sukhmani.
 * Clicking any card opens a clean video-only popup playing the official Instagram Reel embed
 * with Instagram's header and like/comment/share chrome hidden.
 */
export default function InstagramReels() {
  const track = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * 280, behavior: "smooth" });

  return (
    <section className="bg-paper py-12 md:py-14" aria-labelledby="ig-h">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium tracking-[0.12em] text-gold">
              <InstagramIcon size={14} className="shrink-0" />
              <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                @{instagram.handle}
              </a>
              <span aria-hidden className="text-gold/50">·</span>
              <a href={cosmetologyInstagram.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                @{cosmetologyInstagram.handle}
              </a>
            </p>
            <h2 id="ig-h" className="h2 mt-3">See the clinic in motion.</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Scroll reels left"
              className="hidden h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink/50 hover:bg-white md:grid xl:hidden"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Scroll reels right"
              className="hidden h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink/50 hover:bg-white md:grid xl:hidden"
            >
              →
            </button>
            <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 text-[14px]">
              <InstagramIcon size={16} /> Dental Instagram
            </a>
            <a href={cosmetologyInstagram.url} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 text-[14px]">
              <InstagramIcon size={16} /> Cosmetology Instagram
            </a>
          </div>
        </div>
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-8 snap-x snap-mandatory scroll-px-5 overflow-x-auto scroll-smooth pb-2 sm:scroll-px-8 xl:overflow-visible"
      >
        <ul className="mx-auto flex w-max gap-4 px-5 sm:px-8 xl:grid xl:w-full xl:max-w-[1240px] xl:grid-cols-6 xl:px-8">
          {instagramReels.map((reel, i) => (
            <li key={reel.id} className="shrink-0 snap-start xl:min-w-0">
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Play reel: ${reel.title} by @${reel.handle}`}
                className="lift group relative block aspect-[9/16] w-[215px] cursor-pointer overflow-hidden rounded-[22px] bg-ink text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:w-[232px] xl:w-full"
              >
                <Image
                  src={reel.poster}
                  alt={reel.title}
                  fill
                  sizes="(min-width: 1280px) 260px, 320px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-dark/95 via-wine-dark/45 via-35% to-wine-dark/15"
                />

                {/* Top badges: department + duration */}
                <span
                  className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium text-paper backdrop-blur-sm ${
                    reel.department === "Dental" ? "bg-clay/90" : "bg-ink/65"
                  }`}
                >
                  <InstagramIcon size={11} />
                  {reel.department}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium tabular-nums text-white/90 backdrop-blur-sm">
                  {reel.duration}
                </span>

                {/* Centered play circle */}
                <span
                  aria-hidden
                  className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper/92 text-ink shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14 xl:h-12 xl:w-12"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>

                {/* Bottom title + account handle */}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                  <span className="block font-serif text-[16px] leading-snug text-paper xl:text-[15px]">
                    {reel.title}
                  </span>
                  <span className="mt-1 block truncate text-[11px] text-paper/75">
                    @{reel.handle}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {mounted && activeIndex !== null && (
        <ReelModal
          reels={instagramReels}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={setActiveIndex}
        />
      )}
    </section>
  );
}
