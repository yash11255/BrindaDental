import Image from "next/image";
import Link from "next/link";
import { cosmetologyInstagram, dentistHref, dentists, getService, images, site, videos, whatsappLink } from "@/lib/site";
import { buildServicePageSchema } from "@/lib/schema";
import SplitText from "@/components/SplitText";
import Icon, { InstagramIcon } from "@/components/Icon";
import VideoFrame from "@/components/VideoFrame";
import { Faq } from "@/components/ui";
import EnquiryForm, { WhatsAppIcon } from "@/components/EnquiryForm";
import { Title } from "@/components/home/Luxe";
import TreatmentGallerySection from "@/components/TreatmentGallerySection";
import {
  resolveSubTreatmentImage,
  resolveTreatmentHeroImage,
  type TreatmentMediaRecord,
} from "@/sanity/treatmentMedia";

const ICONS = ["sparkle", "face", "heart", "shield", "star", "award"];

export default function CosmetologyPage({ media = null }: { media?: TreatmentMediaRecord | null }) {
  const s = getService("facial-aesthetics")!;
  const doctor = dentists[1];
  const subs = s.subTreatments ?? [];
  const heroImg = resolveTreatmentHeroImage(s, media);
  const schema = buildServicePageSchema(s, "/cosmetology");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── HERO ── */}
      <section className="bg-blush">
        <div className="container-x grid items-center gap-12 py-12 md:py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="split-now lg:col-span-6">
            <nav aria-label="Breadcrumb" className="fade-up text-[13px] text-muted">
              <Link href="/" className="link-draw">Home</Link> <span className="mx-1.5 text-gold">/</span> Cosmetology
            </nav>
            <p className="fade-up mt-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-[12px]">
              Centre for Facial Aesthetics &amp; Lasers
            </p>
            <h1 className="mt-4 font-serif text-[2.1rem] font-semibold leading-[1.15] tracking-[-0.015em] text-forest sm:text-[2.6rem] lg:text-[3rem]">
              <SplitText text="Skin & laser care by *Dr. Sukhmani Bindra*" />
            </h1>
            <p className="fade-up mt-5 max-w-[34rem] text-[17px] leading-[1.7] text-ink-soft [animation-delay:.45s]">
              Medical-grade skin treatments in the clinic&apos;s dedicated cosmetology wing — every plan starts with a
              one-to-one consultation and a written estimate.
            </p>
            <div className="fade-up mt-7 flex flex-col gap-3 sm:flex-row [animation-delay:.6s]">
              <a href="#book" className="btn-primary sheen w-full sm:w-auto">Book a skin consultation</a>
              <a href={whatsappLink("Hello, I'd like to ask about cosmetology treatments.")} target="_blank" rel="noopener"
                className="btn-outline w-full sm:w-auto"><WhatsAppIcon /> Ask on WhatsApp</a>
            </div>
            <ul className="fade-up mt-8 flex flex-wrap gap-2 [animation-delay:.75s]" aria-label="Treatments">
              {subs.map((t) => (
                <li key={t.name}>
                  <a href="#treatments" className="inline-block rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-soft transition hover:border-forest hover:text-forest">{t.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative pb-10 sm:pb-8">
              {heroImg ? (
                <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] shadow-[0_30px_70px_-35px_rgba(61,15,31,.55)] motion-safe:animate-[fade-up_1s_.2s_both]">
                  <Image src={heroImg.src} alt={heroImg.alt} fill priority sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
                </div>
              ) : (
                <div className="flex aspect-[5/4] items-center justify-center rounded-[28px] border border-line bg-white/60 p-8 text-center">
                  <p className="font-serif text-xl text-forest">Centre for Facial Aesthetics &amp; Lasers</p>
                </div>
              )}
              {/* doctor card — bottom-left */}
              <Link href={dentistHref(doctor.slug)} className="absolute bottom-0 left-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-[0_20px_50px_-20px_rgba(61,15,31,.5)] transition hover:ring-2 hover:ring-gold/60 motion-safe:animate-[fade-up_1s_.6s_both] sm:-left-6">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-gold/60">
                  <Image src="/images/clinic/dr-sukhmani-portrait.jpg" alt={`${doctor.name}, ${doctor.qualifications}`} fill sizes="56px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-serif text-[15px] font-semibold text-forest">{doctor.name}, {doctor.qualifications}</span>
                  <span className="block text-[12px] text-muted">{doctor.role}</span>
                  <span className="num block text-[11px] text-muted">Reg. No. {doctor.registrationNumber}</span>
                </span>
              </Link>
              {/* stat card — top-right */}
              <div className="absolute -top-4 right-4 rounded-2xl bg-forest px-5 py-3 text-white shadow-xl motion-safe:animate-[fade-up_1s_.8s_both] sm:-right-4">
                <p className="font-serif text-2xl font-semibold leading-none">{subs.length}</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/75">Skin treatments</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ticker ── */}
      <div className="group overflow-hidden border-y border-gold/30 bg-forest py-4 text-white" aria-label="Cosmetology treatments">
        <ul className="flex w-max gap-10 motion-safe:animate-[marquee_35s_linear_infinite] group-hover:[animation-play-state:paused]">
          {[...subs, ...subs].map((t, i) => (
            <li key={i} aria-hidden={i >= subs.length} className="flex items-center gap-10 whitespace-nowrap font-serif text-lg font-medium md:text-xl">
              {t.name} <span className="text-[#e9c99a]">✦</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Treatment menu ── */}
      <section className="section bg-blush" id="treatments">
        <div className="container-x">
          <Title eyebrow="Treatment menu" title="Treatments for every *skin* concern" text="Each plan starts with a consultation — your skin type, history and goals — before anything is booked." />
          <ul data-reveal-stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subs.map((t, i) => {
              const subImg = resolveSubTreatmentImage(t, media);
              return (
                <li key={t.name} className="group flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_14px_40px_-22px_rgba(123,30,58,.45)] transition duration-500 hover:-translate-y-1.5">
                  {subImg && (
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <Image src={subImg} alt={t.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-110" style={{ objectPosition: "50% 30%" }} />
                    </div>
                  )}
                  <div className={`relative flex flex-1 flex-col px-6 pb-6 ${subImg ? "pt-9" : "pt-6"}`}>
                    {subImg && (
                      <span className="absolute -top-7 left-6 grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-forest text-white shadow-lg transition-colors group-hover:bg-gold">
                        <Icon name={ICONS[i % ICONS.length]} size={24} />
                      </span>
                    )}
                    <h3 className="font-serif text-[1.2rem] font-semibold text-forest">{t.name}</h3>
                    <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-muted">{t.text}</p>
                    {t.duration && <p className="num mt-4 inline-flex w-fit rounded-full bg-blush px-3 py-1 text-[12.5px] text-ink-soft">{t.duration}</p>}
                    <a href={whatsappLink(`Hello, I'd like to book a consultation for ${t.name}.`)} target="_blank" rel="noopener"
                      className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[15px] font-semibold text-forest">
                      <span className="link-draw">Enquire on WhatsApp</span>
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-forest/20 transition group-hover:bg-forest group-hover:text-white"><Icon name="arrow" size={16} /></span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-center text-[13px] text-muted">Exact treatments, devices and session counts are confirmed at your consultation.</p>
        </div>
      </section>

      {/* ── Uploaded Cosmetology Gallery ── */}
      <TreatmentGallerySection treatmentName="Cosmetology & Laser Treatments" photos={media?.gallery ?? []} />

      {/* ── Videos ── */}
      <section className="section bg-white">
        <div className="container-x">
          <Title eyebrow="Watch" title="See the *clinic* for yourself" text="Step inside Dr. Bindra Dental Care Centre — the same building, standards and booking desk as the cosmetology wing." />
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-8">
              <VideoFrame src={videos.intro.src} poster={videos.intro.poster} title="Inside Dr. Bindra Dental Care Centre" className="aspect-video rounded-[22px] shadow-[0_30px_60px_-30px_rgba(61,15,31,.6)]" />
            </div>
            <div data-reveal className="grid gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
              <VideoFrame src={videos.patient.src} poster={videos.patient.poster} title="A happy patient" className="aspect-video rounded-[22px] lg:aspect-[4/3]" />
              <Link href="/gallery" className="group relative block aspect-video overflow-hidden rounded-[22px] lg:aspect-[4/3]">
                <Image src={images.cosmetologyBed.src} alt={images.cosmetologyBed.alt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-wine-dark/40" />
                <span className="absolute bottom-5 left-5 font-serif text-lg font-semibold text-white">Photo gallery →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Meet Dr. Sukhmani Bindra ── */}
      <section className="section bg-blush">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div data-reveal className="relative mx-auto w-full max-w-sm lg:col-span-5">
            <div aria-hidden className="absolute -bottom-4 -left-4 h-full w-full rounded-t-full border border-gold/60" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-white shadow-2xl">
              <Image src="/images/clinic/dr-sukhmani.jpg" alt="Dr. Sukhmani Bindra in the cosmetology wing" fill sizes="(min-width: 1024px) 30vw, 80vw" className="object-cover object-[50%_20%]" />
            </div>
          </div>
          <div data-reveal className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-gold">Meet your cosmetologist</p>
            <h2 className="mt-3 font-serif text-[2.1rem] font-semibold leading-tight text-forest md:text-[2.8rem]"><SplitText text={doctor.name} /></h2>
            <p className="mt-1 text-[15px] font-medium text-ink-soft">{doctor.qualifications} · {doctor.role}</p>
            <p className="num mt-0.5 text-[13px] text-muted">Reg. No. {doctor.registrationNumber} ({doctor.registrationCouncil})</p>
            <div className="mt-5 h-px w-24 bg-gold/60" />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">
              Dr. Sukhmani Bindra heads the clinic&apos;s cosmetology wing alongside pediatric dental care. Every treatment begins with a one-to-one skin consultation and a written plan —
              number of sessions, expected results and cost — so you know exactly what to expect before you begin.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Personal skin assessment", "Written plan & cost upfront", "Settings chosen for Indian skin", "Same hygiene standards as the dental clinic"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px] font-medium text-ink">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-white"><Icon name="check" size={14} /></span>{t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#book" className="btn-primary sheen">Book with Dr. Sukhmani Bindra</a>
              <Link href={dentistHref(doctor.slug)} className="btn-outline">View profile</Link>
              <a
                href={cosmetologyInstagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <InstagramIcon size={17} /> @{cosmetologyInstagram.handle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Right for you? ── */}
      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-gold">Is it right for you?</p>
            <h2 className="mt-3 font-serif text-[1.9rem] font-semibold leading-tight text-forest md:text-[2.6rem]"><SplitText text="Common reasons patients *visit* us" /></h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">Not sure which treatment fits? Book a consultation — we&apos;ll recommend only what your skin actually needs.</p>
          </div>
          <ul data-reveal-stagger className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {s.signs.map((x) => (
              <li key={x} className="flex items-start gap-3 rounded-2xl border border-line bg-blush/60 p-5 text-[15.5px] leading-relaxed text-ink">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold text-white"><Icon name="check" size={14} /></span>{x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="section bg-forest text-white">
        <div className="container-x">
          <Title light eyebrow="How it works" title="From consultation to *glowing* results" />
          <ol data-reveal-stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.process.map((p, i) => (
              <li key={p.title} className="rounded-[22px] border border-white/15 bg-white/[0.06] p-6">
                <span className="num font-serif text-[2.6rem] font-semibold leading-none text-[#e9c99a]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-serif text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Wing gallery ── */}
      <section className="section bg-white">
        <div className="container-x">
          <Title eyebrow="The wing" title="A calm, private space for your *skin*" />
          <div data-reveal-stagger className="mt-12 grid gap-4 md:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] md:col-span-7 md:row-span-2 md:aspect-auto md:min-h-[460px]">
              <Image src={images.facial.src} alt={images.facial.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] md:col-span-5">
              <Image src={images.cosmetologyTeam.src} alt={images.cosmetologyTeam.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-[50%_25%]" />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] md:col-span-5">
              <Image src={images.consultation.src} alt={images.consultation.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-[50%_25%]" />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ + booking ── */}
      <section className="section bg-blush">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div data-reveal className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-gold">FAQs</p>
            <h2 className="mb-6 mt-3 font-serif text-[1.9rem] font-semibold text-forest md:text-[2.4rem]">Questions about skin treatments</h2>
            <Faq items={s.faqs} />
          </div>
          <div id="book" data-reveal className="scroll-mt-28 lg:col-span-6">
            <div className="rounded-[24px] bg-white p-6 shadow-[0_24px_60px_-30px_rgba(61,15,31,.45)] sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-forest">Book a skin consultation</h2>
              <p className="mb-6 mt-1.5 text-[15px] text-muted">Opens WhatsApp with your request ready to send — or call <a href={site.phoneHref} className="num text-forest underline underline-offset-4">{site.phone}</a>.</p>
              <EnquiryForm defaultService={s.name} showDate />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
