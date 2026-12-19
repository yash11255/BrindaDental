import Image from "next/image";
import Link from "next/link";
import { dentistHref, dentists, images, serviceHref, services, site } from "@/lib/site";
import Icon, { serviceIcon } from "@/components/Icon";
import SplitText from "@/components/SplitText";

/** Centered serif section title with a small gold flourish — the boutique look used throughout. */
export function Title({ eyebrow, title, text, light = false }: { eyebrow?: string; title: string; text?: string; light?: boolean }) {
  return (
    <div data-reveal className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className={`text-[13px] font-semibold uppercase tracking-[0.2em] ${light ? "text-[#e9c99a]" : "text-gold"}`}>{eyebrow}</p>}
      <h2 className={`mt-3 font-serif text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.015em] md:text-[2.6rem] ${light ? "text-white" : "text-forest"}`}><SplitText text={title} /></h2>
      <div aria-hidden className="mx-auto mt-4 flex items-center justify-center gap-2">
        <span className={`h-px w-10 ${light ? "bg-white/40" : "bg-gold/60"}`} />
        <span className={`h-1.5 w-1.5 rotate-45 ${light ? "bg-[#e9c99a]" : "bg-gold"}`} />
        <span className={`h-px w-10 ${light ? "bg-white/40" : "bg-gold/60"}`} />
      </div>
      {text && <p className={`mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed ${light ? "text-white/80" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

const initials = (n: string) => n.replace(/^Dr\.?\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("");

/* ── Meet the doctor: framed portrait + credentials ── */
export function DoctorIntro() {
  const d = dentists[0];
  return (
    <section className="section bg-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div data-reveal className="relative mx-auto w-full max-w-sm lg:col-span-5">
          {/* offset wine frame behind the portrait */}
          <div aria-hidden className="absolute -bottom-4 -left-4 h-full w-full rounded-sm bg-forest" />
          <div data-reveal-img className="relative aspect-[4/5] overflow-hidden rounded-sm bg-white shadow-xl ring-8 ring-white">
            <Image src="/images/clinic/dr-bindra-tall.jpg" alt={d.name} fill sizes="(min-width: 1024px) 30vw, 80vw" className="object-cover object-top" />
          </div>
        </div>
        <div data-reveal className="lg:col-span-7">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">Meet the founder</p>
          <h2 className="mt-3 font-serif text-[2.1rem] font-semibold leading-tight tracking-[-0.015em] text-forest md:text-[2.8rem]"><SplitText text={d.name} /></h2>
          <p className="mt-1 text-[15px] font-medium text-ink-soft">{d.qualifications} · {d.role}</p>
          <p className="num mt-0.5 text-[13px] text-muted">Reg. No. {d.registrationNumber} ({d.registrationCouncil})</p>
          <div className="mt-5 h-px w-24 bg-gold/60" />
          <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">
            Dr. Himanshu Bindra (BDS, MS Dental Implantology) founded the clinic in {site.since} as a Centre for Dental Excellence in Sadar Bazar, Ambala Cantt, and later
            set up the Dr. Bindra Institute for Dental Implants &amp; Smile Designing. He personally leads Dental Implants, Clear Aligners, and 3D CBCT Diagnostic Planning —
            guiding every case from 3D scan through final restoration with clear, honest explanations.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {["BDS, MS (Dental Implantology)", "Dental Implants, Aligners & CBCT", `Reg. No. ${d.registrationNumber} · Since ${site.since}`, `${site.rating}★ from ${site.reviewCount}+ Google reviews`].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[15px] font-medium text-ink">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-white"><Icon name="check" size={14} /></span>{t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book-appointment" className="btn-primary">Book a consultation</Link>
            <Link href={dentistHref(d.slug)} className="btn-outline">View profile</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Three promises ── */
export function Promises() {
  const items = [
    { icon: "award", title: "Treatment by Specialists", text: "Dental implants, clear aligners & CBCT by Dr. Himanshu Bindra; pediatric dentistry & cosmetology by Dr. Sukhmani Bindra." },
    { icon: "heart", title: "Painless Treatment", text: "Gentle technique, proper anaesthesia and a team that stops the moment you need a break." },
    { icon: "sparkle", title: "Modern Technology", text: "Newly designed treatment suites, a dedicated implant room and a separate cosmetology wing." },
  ];
  return (
    <section className="bg-white pb-16">
      <div className="container-x">
        <ul data-reveal-stagger className="grid overflow-hidden rounded-2xl bg-forest text-white shadow-[0_30px_60px_-30px_rgba(123,30,58,.6)] md:grid-cols-3">
          {items.map((p, i) => (
            <li key={p.title} className={`flex gap-4 p-7 ${i > 0 ? "border-t border-white/15 md:border-l md:border-t-0" : ""}`}>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/10 text-[#e9c99a] ring-1 ring-white/20"><Icon name={p.icon} size={26} /></span>
              <div>
                <h3 className="font-serif text-xl font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/75">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Signature treatments: photo cards with overlapping icon disc ── */
export function SignatureTreatments({
  heroOverrides = {},
}: {
  heroOverrides?: Record<string, { src: string; alt: string } | null>;
}) {
  return (
    <section className="section bg-blush">
      <div className="container-x">
        <Title eyebrow="What we do" title="Discover our *signature* treatments" text="Advanced dental and aesthetic treatments under one roof — designed to restore, enhance and protect your smile." />
        <ul data-reveal-stagger className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((s, i) => {
            const cardImg = s.slug in heroOverrides ? heroOverrides[s.slug] : images[s.image];
            return (
            <li key={s.slug}>
              <Link href={serviceHref(s.slug)} className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_14px_40px_-22px_rgba(123,30,58,.45)] ring-1 ring-forest/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-28px_rgba(123,30,58,.6)]">
                {cardImg && (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={cardImg.src} alt={cardImg.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                    <span className="num absolute left-4 top-4 rounded-full bg-wine-dark/80 px-2.5 py-1 text-[12px] font-semibold text-white">{String(i + 1).padStart(2, "0")}</span>
                    <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest backdrop-blur">
                      {s.category === "Aesthetics" ? "Cosmetology" : s.category}
                    </span>
                  </div>
                )}
                <div className={`relative flex flex-1 flex-col px-6 pb-6 ${cardImg ? "pt-9" : "pt-6"}`}>
                  {cardImg && (
                    <span className="absolute -top-7 left-6 grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-forest text-white shadow-lg transition-colors duration-300 group-hover:bg-gold">
                      <Icon name={serviceIcon[s.slug]} size={24} />
                    </span>
                  )}
                  <h3 className="font-serif text-[1.2rem] font-semibold leading-snug text-forest">{s.name}</h3>
                  <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-muted">{s.tagline}</p>
                  <div className="num mt-5 flex flex-wrap gap-2 text-[12.5px]">
                    {s.facts.slice(0, 2).map((f) => (
                      <span key={f.label} className="rounded-full bg-blush px-3 py-1 text-ink-soft"><span className="text-muted">{f.label}:</span> {f.value}</span>
                    ))}
                  </div>
                  <span className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[15px] font-semibold text-forest">
                    <span className="link-draw group-hover:[background-size:100%_1px]">Explore treatment</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-forest/20 transition-all duration-300 group-hover:translate-x-1 group-hover:border-forest group-hover:bg-forest group-hover:text-white">
                      <Icon name="arrow" size={16} />
                    </span>
                  </span>
                </div>
              </Link>
            </li>
            );
          })}
        </ul>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link href="/book-appointment" className="btn-primary sheen">Book an appointment</Link>
          <Link href="/services" className="btn-outline">All treatments</Link>
        </div>
      </div>
    </section>
  );
}

/* ── Full-bleed team photo band ── */
export function TeamBand() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={images.teamWide.src} alt={images.teamWide.alt} fill sizes="100vw" className="-z-10 object-cover object-[50%_22%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-wine-dark/70" />
      <div className="container-x flex min-h-[460px] flex-col items-center justify-center py-20 text-center md:min-h-[540px]">
        <p data-reveal className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#e9c99a]">Centre for Dental Excellence · Since {site.since}</p>
        <h2 data-reveal className="mt-4 max-w-4xl font-serif text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.015em] text-white md:text-[3rem]">
          <SplitText text="Comprehensive dental & aesthetic care, under *one* roof" />
        </h2>
        <p data-reveal className="mt-4 max-w-xl text-lg text-white/80">One team, one booking desk — from your first check-up to implants, smile design and skin care.</p>
        <div data-reveal className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/book-appointment" className="btn bg-white text-forest hover:bg-blush"><Icon name="calendar" size={18} /> Book An Appointment</Link>
          <a href={site.phoneHref} className="btn border border-white/50 text-white hover:bg-white/10"><Icon name="phone" size={18} /> Call {site.phone}</a>
        </div>
      </div>
    </section>
  );
}

/* ── Our services: two-column icon list ── */
export function ServicesList() {
  return (
    <section className="section bg-blush">
      <div className="container-x">
        <Title eyebrow="Complete care" title="Our Dental Services" />
        <ul data-reveal-stagger className="mx-auto mt-12 grid max-w-5xl gap-x-12 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-forest/10">
              <Link href={serviceHref(s.slug)} className="group flex gap-4 py-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-white transition-colors group-hover:bg-gold"><Icon name={serviceIcon[s.slug]} size={22} /></span>
                <span>
                  <span className="block font-serif text-lg font-semibold text-forest group-hover:underline">{s.name}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-muted">{s.intro.split(/(?<!Dr)\. /)[0].replace(/\.$/, "")}.</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── "Most trusted clinic" split with doctor cards ── */
export function TrustedClinic() {
  return (
    <section className="section bg-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">Why Dr. Bindra Dental</p>
          <h2 className="mt-3 font-serif text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.015em] text-forest md:text-[2.6rem]"><SplitText text="The *trusted* dental clinic in Ambala Cantt" /></h2>
          <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">
            Families from Sadar Bazar and across Ambala Cantt have trusted us since {site.since}. Today the clinic brings together a dental practice,
            an institute for implants &amp; smile designing, and a centre for facial aesthetics &amp; lasers — with honest advice and a written estimate before any treatment.
          </p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {dentists.map((d) => (
              <li key={d.slug}>
                <Link href={dentistHref(d.slug)} className="flex items-center gap-4 rounded-xl border border-line bg-stone p-4 transition hover:border-forest">
                  {d.photo ? (
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-gold/60"><Image src={d.photo} alt={`${d.name}, ${d.qualifications}`} fill sizes="64px" className="object-cover" /></span>
                  ) : (
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-forest font-serif text-xl text-white">{initials(d.name)}</span>
                  )}
                  <span>
                    <span className="block font-serif text-lg font-semibold text-forest">{d.name}, {d.qualifications}</span>
                    <span className="block text-[13px] text-muted">{d.role}</span>
                    <span className="num mt-0.5 block text-[11.5px] text-muted">Reg. No. {d.registrationNumber}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn-primary mt-8">Learn more</Link>
        </div>
        <div data-reveal className="relative lg:col-span-6">
          <div data-reveal-img className="relative aspect-[4/3] overflow-hidden rounded-t-[12rem] rounded-b-2xl shadow-2xl">
            <Image src={images.reception.src} alt={images.reception.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 left-6 rounded-xl bg-forest px-6 py-4 text-white shadow-xl">
            <p className="font-serif text-3xl font-semibold">{site.rating}★</p>
            <p className="text-sm text-white/80">{site.reviewCount}+ Google reviews</p>
          </div>
          <div className="absolute -right-3 -top-5 hidden w-40 overflow-hidden rounded-xl border-4 border-white shadow-xl sm:block">
            <div className="relative aspect-square"><Image src={images.implantSign.src} alt={images.implantSign.alt} fill sizes="160px" className="object-cover" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
