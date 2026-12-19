import Image from "next/image";
import Link from "next/link";
import SplitText from "@/components/SplitText";
import { images, serviceHref, site, type Service } from "@/lib/site";

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text?: string; image?: { src: string; alt: string } }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-blush">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-20 hidden h-[520px] w-[400px] rounded-b-full border border-gold/20 md:block" />
      <div className={`container-x relative grid items-center gap-10 py-14 md:py-20 ${image ? "lg:grid-cols-12" : ""}`}>
        <div className={`split-now ${image ? "lg:col-span-7" : "max-w-4xl"}`}>
          <nav aria-label="Breadcrumb" className="fade-up text-[13px] text-muted">
            <Link href="/" className="link-draw">Home</Link> <span aria-hidden className="mx-1.5 text-gold">/</span> {eyebrow}
          </nav>
          <p className="fade-up mt-6 flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.28em] text-gold">
            <span className="h-px w-10 bg-gold" /> {eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.015em] text-forest md:text-[3.2rem]">
            <SplitText text={title} />
          </h1>
          {text && <p className="fade-up mt-6 max-w-[56ch] text-[18px] font-light leading-[1.7] text-ink-soft [animation-delay:.45s]">{text}</p>}
        </div>
        {image && (
          <div className="relative mx-auto hidden w-full max-w-[380px] lg:col-span-5 lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border-[6px] border-white shadow-[0_30px_70px_-30px_rgba(61,15,31,.55)] motion-safe:animate-[arch-in_1.3s_cubic-bezier(.77,0,.18,1)_both]">
              <Image src={image.src} alt={image.alt} fill priority sizes="380px" className="object-cover" />
            </div>
            <span aria-hidden className="absolute -bottom-4 -left-4 grid h-20 w-20 place-items-center rounded-full bg-forest text-[#e9c99a] shadow-xl motion-safe:animate-[float-y_6s_ease-in-out_infinite]">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /></svg>
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

export function Stars({ n = 5 }: { n?: number }) {
  return <span className="tracking-[0.1em] text-clay" aria-label={`${n} out of 5 stars`}>{"★".repeat(n)}</span>;
}

export function RatingBadge() {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-ink-soft">
      <Stars /> <span className="num">{site.rating}</span> from <span className="num">{site.reviewCount}</span> Google reviews
    </span>
  );
}

export function ServiceCard({
  s,
  imageOverride,
}: {
  s: Service;
  imageOverride?: { src: string; alt: string } | null;
}) {
  const cardImg = imageOverride === undefined ? images[s.image] : imageOverride;
  return (
    <Link href={serviceHref(s.slug)} className="lift group flex flex-col overflow-hidden rounded-[20px] bg-white ring-1 ring-line">
      {cardImg && (
        <Photo src={cardImg.src} label={cardImg.alt} className="aspect-[16/10] rounded-none" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-2xl text-ink group-hover:text-forest">{s.name}</h3>
        <p className="mt-1.5 flex-1 text-[15px]">{s.short}</p>
        <p className="num mt-4 text-xs text-muted">{s.facts.slice(0, 2).map((f) => `${f.label}: ${f.value}`).join(" · ")}</p>
        <span className="mt-3 text-sm text-forest">Read about it <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
      </div>
    </Link>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="relative h-3 w-3 shrink-0">
              <span className="absolute inset-x-0 top-1/2 h-px bg-ink" />
              <span className="absolute inset-y-0 left-1/2 w-px bg-ink transition-transform duration-300 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="max-w-[62ch] pb-6 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Image frame. With `src` it renders an optimised next/image; without, a warm sand placeholder with caption. */
export function Photo({ label, src, className = "", sizes = "(min-width: 768px) 50vw, 100vw", priority = false, position = "center" }:
  { label: string; src?: string; className?: string; sizes?: string; priority?: boolean; position?: string }) {
  return (
    <figure className={`relative overflow-hidden rounded-[20px] bg-sand ${className}`}>
      {src ? (
        <Image src={src} alt={label} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: position }} />
      ) : (
        <>
          <div aria-hidden className="absolute inset-0 opacity-[0.35] [background:repeating-linear-gradient(135deg,transparent_0_14px,rgba(28,35,33,0.06)_14px_15px)]" />
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/85 px-3 py-1 text-xs text-muted">{label}</figcaption>
        </>
      )}
    </figure>
  );
}

/** Monogram stand-in for staff portraits until real photos are supplied — reads as intentional, not empty. */
export function Monogram({ name, className = "" }: { name: string; className?: string }) {
  const initials = name.replace(/^Dr\.?\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <div className={`grid place-items-center rounded-[20px] bg-forest text-paper ${className}`}>
      <span className="font-serif text-6xl tracking-[-0.02em] md:text-7xl">{initials}</span>
    </div>
  );
}

export function CtaBand({ title = "Come in for a *conversation* first.", text = "A first visit is a talk and a check — no treatment unless you ask for it." }) {
  return (
    <section className="relative overflow-hidden bg-wine-dark text-white">
      <div aria-hidden className="pointer-events-none absolute -left-20 top-1/2 h-[420px] w-[320px] -translate-y-1/2 rounded-t-full border border-gold/25" />
      <div aria-hidden className="pointer-events-none absolute -right-16 -bottom-40 h-[420px] w-[320px] rounded-t-full border border-gold/20" />
      <div data-reveal className="container-x relative grid gap-8 py-20 md:grid-cols-12 md:items-center md:py-24">
        <div className="md:col-span-7">
          <p className="text-[12px] font-medium uppercase tracking-[0.28em] text-[#e9c99a]">Book your visit</p>
          <h2 className="mt-3 font-serif text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.015em] md:text-[2.6rem]"><SplitText text={title} /></h2>
          <p className="mt-4 max-w-[48ch] text-[18px] font-light text-white/75">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
          <Link href="/book-appointment" className="btn sheen bg-white text-forest hover:bg-blush">Book a visit</Link>
          <a href={site.phoneHref} className="btn num border border-white/40 text-white hover:bg-white/10">Call {site.phone}</a>
        </div>
      </div>
    </section>
  );
}
