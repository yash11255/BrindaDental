"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { TreatmentGalleryPhoto } from "@/sanity/treatmentMedia";

/** Responsive clinic photo gallery with lightbox viewer, rendered automatically when photos are uploaded for a treatment. */
export default function TreatmentGallerySection({
  treatmentName,
  photos,
  dark = false,
}: {
  treatmentName: string;
  photos: TreatmentGalleryPhoto[];
  dark?: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      else if (e.key === "ArrowLeft") setActiveIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
      else if (e.key === "ArrowRight") setActiveIdx((i) => (i === null ? null : (i + 1) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIdx, photos.length]);

  if (!photos.length) return null;

  const activePhoto = activeIdx !== null ? photos[activeIdx] : null;

  return (
    <section
      id="gallery"
      className={`section scroll-mt-32 border-t border-line ${dark ? "bg-blush" : "bg-white"}`}
      aria-labelledby="treatment-gallery-h"
    >
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow">Clinic gallery</p>
          <h2 id="treatment-gallery-h" className="h2 mt-2">
            {treatmentName} photos
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
            Real photos from Dr. Bindra Dental Care Centre — tap any photo to view full size.
          </p>
        </div>

        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, idx) => (
            <li key={photo.key}>
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="group block w-full overflow-hidden rounded-[20px] border border-line bg-paper text-left shadow-[0_14px_36px_-24px_rgba(61,15,31,0.35)] transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                  <Image
                    src={photo.url}
                    alt={photo.alt || photo.caption || `${treatmentName} photo ${idx + 1}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                {photo.caption && (
                  <p className="px-4 py-3 text-sm font-medium text-ink">{photo.caption}</p>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {activePhoto && activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption || activePhoto.alt || treatmentName}
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center"
          >
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <span className="text-xs font-medium text-white/75">
                {activeIdx + 1} / {photos.length}
                {activePhoto.caption ? ` · ${activePhoto.caption}` : ""}
              </span>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close photo"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                ✕
              </button>
            </div>
            <div className="relative flex max-h-[78vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.url}
                alt={activePhoto.alt || activePhoto.caption || treatmentName}
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
            </div>
            {photos.length > 1 && (
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx - 1 + photos.length) % photos.length)}
                  className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx + 1) % photos.length)}
                  className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
