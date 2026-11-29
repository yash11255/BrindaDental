"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { images } from "@/lib/site";
import { Title } from "@/components/home/Luxe";

const slides = [images.building, images.reception, images.clinic, images.implantRoom, images.facial, images.chair, images.cosmetologyBed, images.implantSign, images.team];

/** Edge-to-edge photo slider of the clinic: autoplays, loops, pauses on hover, arrows like the reference. */
export default function ClinicSlider() {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = (el.children[0] as HTMLElement)?.offsetWidth ?? 300;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: dir * card, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => step(1), 3500);
    return () => clearInterval(t);
  }, [paused]);

  const arrow = "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-forest shadow-lg transition hover:bg-white";

  return (
    <section className="section bg-white">
      <div className="container-x">
        <Title eyebrow="Inside the clinic" title="Visit Our Clinic in Ambala Cantt" text="A newly designed space on Ram Bagh Road — calm treatment suites, a dedicated implant room and a separate cosmetology wing." />
      </div>
      <div className="relative mt-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
        <div ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-1 overflow-x-auto scroll-smooth bg-wine-dark">
          {slides.map((s) => (
            <div key={s.src} className="relative aspect-[4/3] w-[80%] shrink-0 snap-start sm:w-[45%] lg:w-[25%]">
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 80vw" className="object-cover" />
            </div>
          ))}
        </div>
        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${arrow} left-4`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m15 6-6 6 6 6" /></svg>
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${arrow} right-4`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>
    </section>
  );
}
