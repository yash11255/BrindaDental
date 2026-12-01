import Link from "next/link";
import { site, videos } from "@/lib/site";
import SplitText from "@/components/SplitText";
import HeroVideo from "@/components/home/HeroVideo";
import Icon from "@/components/Icon";

/** Clean editorial hero pairing concise clinic copy with a full 16:9 clinic tour video.
 *  Mobile: headline → copy → CTA → full uncropped 16:9 video → trust metrics (all visible above the fold).
 *  Desktop: 5/7 asymmetric split giving the widescreen clinic film generous breathing room. */
export default function HeroLuxe() {
  const years = new Date().getFullYear() - site.since;

  const stats = (
    <dl className="grid grid-cols-3 gap-4 border-t border-gold/25 pt-5 sm:gap-6">
      <div>
        <dd className="num font-serif text-[1.45rem] font-semibold leading-none text-forest sm:text-[1.7rem]">
          {site.rating.toFixed(1)}<span className="ml-0.5 text-gold">★</span>
        </dd>
        <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft/80">Google rating</dt>
      </div>
      <div>
        <dd className="num font-serif text-[1.45rem] font-semibold leading-none text-forest sm:text-[1.7rem]">
          {site.reviewCount}+
        </dd>
        <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft/80">Reviews</dt>
      </div>
      <div>
        <dd className="num font-serif text-[1.45rem] font-semibold leading-none text-forest sm:text-[1.7rem]">
          {years}+
        </dd>
        <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft/80">Years</dt>
      </div>
    </dl>
  );

  return (
    <section className="relative overflow-hidden border-b border-line/60 bg-blush">
      <div className="container-x relative grid items-center gap-6 pb-9 pt-5 sm:gap-9 sm:pb-12 sm:pt-10 lg:grid-cols-12 lg:gap-12 lg:pb-16 lg:pt-14 xl:gap-14">
        {/* ── Copy ── */}
        <div className="split-now lg:col-span-5">
          <h1 className="text-balance font-serif text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.025em] text-forest sm:text-[2.65rem] lg:text-[2.85rem] xl:text-[3.15rem]">
            <SplitText text="Where every *smile* is designed with care." />
          </h1>
          <p className="fade-up mt-3.5 max-w-[34rem] text-[15.5px] leading-[1.65] text-ink-soft sm:mt-5 sm:text-[17px] [animation-delay:.35s]">
            Implants, smile design, root canals and skin &amp; laser care — planned personally by Dr. Himanshu Bindra
            and Dr. Sukhmani, on Ram Bagh Road, Ambala Cantt.
          </p>
          <div className="fade-up mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7 [animation-delay:.48s]">
            <Link href="/book-appointment" className="btn-primary sheen shadow-[0_14px_30px_-12px_rgba(142,36,66,.55)]">
              Book a consultation <Icon name="arrow" size={16} />
            </Link>
            <Link href="/services" className="link-draw pb-0.5 text-[15px] font-semibold text-forest">
              Explore treatments →
            </Link>
          </div>
          <div className="fade-up mt-8 hidden lg:block [animation-delay:.62s]">{stats}</div>
          <div className="fade-up mt-5 hidden flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink-soft lg:flex [animation-delay:.74s]">
            <a href={site.phoneHref} className="link-draw num flex items-center gap-2 whitespace-nowrap">
              <Icon name="phone" size={15} className="text-gold" /> {site.phone}
            </a>
            <span className="flex items-center gap-2">
              <Icon name="clock" size={15} className="text-gold" /> {site.hours}
            </span>
          </div>
        </div>

        {/* ── 16:9 Clinic Video ── */}
        <div className="fade-up lg:col-span-7 [animation-delay:.25s]">
          <HeroVideo src={videos.hero.src} poster={videos.hero.poster} title={videos.hero.title} />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 text-[13px] text-ink-soft">
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
              Inside the clinic · Ram Bagh Road, Ambala Cantt
            </span>
            <Link href="/cosmetology" className="link-draw font-semibold text-forest">
              Cosmetology by Dr. Sukhmani →
            </Link>
          </div>
        </div>

        {/* ── Trust metrics for phones / tablets ── */}
        <div className="lg:hidden">{stats}</div>
      </div>
    </section>
  );
}
