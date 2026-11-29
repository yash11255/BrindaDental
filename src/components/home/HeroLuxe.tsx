import Image from "next/image";
import Link from "next/link";
import { images, site, whatsappLink } from "@/lib/site";
import SplitText from "@/components/SplitText";
import CountUp from "@/components/CountUp";
import Icon from "@/components/Icon";

/** Mobile-first editorial hero.
 *  Phone: headline → copy → CTAs → arched portrait (badges pinned inside its frame) → stats.
 *  Desktop: 7/5 split; a second, smaller arch joins the portrait. Every decoration is positioned
 *  relative to the portrait frame itself, so nothing drifts at any width. */
export default function HeroLuxe() {
  const years = new Date().getFullYear() - site.since;

  const stats = (
    <dl className="grid grid-cols-3 divide-x divide-gold/30 rounded-2xl border border-gold/25 bg-white/70 py-4 backdrop-blur-sm">
      {[
        { label: "Google rating", node: <><CountUp to={site.rating} decimals={1} /><span className="text-gold">★</span></> },
        { label: "Reviews", node: <CountUp to={site.reviewCount} suffix="+" /> },
        { label: "Years", node: <CountUp to={years} suffix="+" /> },
      ].map((s) => (
        <div key={s.label} className="px-3 text-center sm:px-5 sm:text-left">
          <dd className="font-serif text-[1.65rem] leading-none text-forest sm:text-[2rem]">{s.node}</dd>
          <dt className="mt-1.5 text-[10.5px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">{s.label}</dt>
        </div>
      ))}
    </dl>
  );

  return (
    <section className="relative overflow-hidden bg-blush">
      <div className="container-x relative grid items-center gap-12 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-16">
        {/* ── Copy ── */}
        <div className="split-now lg:col-span-7">
          <p className="fade-up flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[12px]">
            <span className="h-px w-8 bg-gold sm:w-10" /> Ambala Cantt · Est. {site.since}
          </p>
          <h1 className="mt-5 font-serif text-[2.3rem] font-semibold leading-[1.1] tracking-[-0.02em] text-forest sm:text-[3rem] lg:text-[3.5rem] xl:text-[4rem]">
            <SplitText text="Where every *smile* is designed with care." />
          </h1>
          <p className="fade-up mt-6 max-w-[36rem] text-[17px] leading-[1.7] text-ink-soft sm:text-[18px] [animation-delay:.5s]">
            Implants, smile design, root canals and skin &amp; laser care — planned personally by Dr. Himanshu Bindra
            and Dr. Sukhmani, in a calm new clinic on Ram Bagh Road.
          </p>
          <div className="fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 [animation-delay:.65s]">
            <Link href="/book-appointment" className="btn-primary sheen w-full shadow-[0_14px_30px_-12px_rgba(142,36,66,.7)] sm:w-auto">
              Book a consultation <Icon name="arrow" size={16} />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn-outline w-full sm:hidden">WhatsApp us</a>
            <Link href="/services" className="link-draw hidden pb-0.5 text-[15px] font-semibold text-forest sm:inline">Explore treatments →</Link>
          </div>
          <div className="fade-up mt-10 hidden max-w-[36rem] lg:block [animation-delay:.8s]">{stats}</div>
          <div className="fade-up mt-6 hidden flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink-soft lg:flex [animation-delay:.95s]">
            <a href={site.phoneHref} className="link-draw flex items-center gap-2"><Icon name="phone" size={16} className="text-gold" /> {site.phone}</a>
            <span className="flex items-center gap-2"><Icon name="clock" size={16} className="text-gold" /> {site.hours}</span>
          </div>
        </div>

        {/* ── Portrait ── */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-[88%] max-w-[440px] sm:w-[70%] lg:w-full">
            {/* gold outline arch, offset */}
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full border border-gold/50 sm:translate-x-5 sm:translate-y-5" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-sand shadow-[0_40px_80px_-35px_rgba(61,15,31,.6)] motion-safe:animate-[arch-in_1.3s_cubic-bezier(.77,0,.18,1)_both]">
              <Image src="/images/clinic/dr-bindra-tall.jpg" alt="Dr. Himanshu Bindra in the implant treatment room" fill priority
                sizes="(min-width: 1024px) 36vw, (min-width: 640px) 60vw, 88vw" className="object-cover object-[45%_18%]" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-[92px] bg-wine-dark/80 sm:h-[104px]" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-center text-white sm:p-6">
                <p className="font-serif text-lg font-semibold sm:text-xl">Dr. Himanshu Bindra</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-white/75">Implantologist · Smile designer</p>
              </div>
            </div>

            {/* spinning seal — pinned to the frame's top-left */}
            <div className="absolute -left-5 top-[26%] grid h-24 w-24 place-items-center sm:-left-10 sm:h-32 sm:w-32">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full drop-shadow-lg motion-safe:animate-[spin-slow_24s_linear_infinite]" aria-hidden>
                <defs><path id="seal" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" /></defs>
                <circle cx="100" cy="100" r="98" fill="#fff" />
                <text fill="#7b1e3a" style={{ fontSize: 14, letterSpacing: 2.6, textTransform: "uppercase", fontWeight: 600 }}>
                  <textPath href="#seal">Dental excellence · Since {site.since} · Ambala ·</textPath>
                </text>
              </svg>
              <span className="relative grid h-10 w-10 place-items-center rounded-full bg-forest text-white sm:h-14 sm:w-14"><Icon name="tooth" size={22} /></span>
            </div>

            {/* small cosmetology arch — desktop only, pinned to the frame */}
            <Link href="/cosmetology" className="group absolute -left-20 bottom-[8%] hidden w-36 xl:block">
              <span className="relative block aspect-[3/4] overflow-hidden rounded-t-full border-[5px] border-white shadow-2xl motion-safe:animate-[float-y_7s_ease-in-out_infinite]">
                <Image src={images.facial.src} alt={images.facial.alt} fill sizes="144px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </span>
              <span className="mt-2 block text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">Cosmetology →</span>
            </Link>

            {/* review card — pinned to the frame's top-right */}
            <div className="absolute -right-3 top-[6%] w-[min(220px,62%)] rounded-2xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(61,15,31,.5)] motion-safe:animate-[fade-up_1s_1s_both] sm:-right-8">
              <p className="text-[13px] tracking-wider text-gold">★★★★★</p>
              <p className="mt-1 font-serif text-[15px] italic leading-snug text-ink">“Quick, smooth and painless.”</p>
              <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.18em] text-muted">Google review</p>
            </div>
          </div>
        </div>

        {/* stats + contact for phones / tablets */}
        <div className="lg:hidden">
          {stats}
          <a href={site.phoneHref} className="mt-4 flex items-center justify-center gap-2 text-[15px] font-semibold text-forest"><Icon name="phone" size={16} /> {site.phone}</a>
        </div>
      </div>
    </section>
  );
}
