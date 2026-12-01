import Link from "next/link";
import { site, videos } from "@/lib/site";
import SplitText from "@/components/SplitText";
import HeroVideo from "@/components/home/HeroVideo";
import Icon from "@/components/Icon";

/** Full-bleed clinic tour background video hero with directional wine scrim and minimal editorial foreground. */
export default function HeroLuxe() {
  const years = new Date().getFullYear() - site.since;

  return (
    <section className="relative isolate flex min-h-[540px] items-end overflow-hidden bg-wine-dark sm:min-h-[600px] lg:min-h-[650px] lg:items-center xl:min-h-[710px]">
      <HeroVideo src={videos.hero.src} poster={videos.hero.poster} title={videos.hero.title} />

      <div className="container-x relative z-10 w-full pb-9 pt-28 sm:pb-12 sm:pt-32 lg:py-20">
        <div className="split-now max-w-[38rem]">
          <h1 className="text-balance font-serif text-[2.05rem] font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-[2.95rem] lg:text-[3.5rem] xl:text-[3.95rem]">
            <SplitText text="Where every *smile* is designed with care." accentClassName="text-[#e9c99a]" />
          </h1>
          <p className="fade-up mt-4 max-w-[33rem] text-[15.5px] leading-[1.68] text-white/85 sm:mt-5 sm:text-[17.5px] [animation-delay:.32s]">
            Implants, smile design, root canals and skin &amp; laser care — planned personally by Dr. Himanshu Bindra
            and Dr. Sukhmani, on Ram Bagh Road, Ambala Cantt.
          </p>
          <div className="fade-up mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8 [animation-delay:.46s]">
            <Link
              href="/book-appointment"
              className="btn sheen bg-white text-forest shadow-[0_18px_40px_-14px_rgba(0,0,0,0.65)] hover:bg-blush"
            >
              Book a consultation <Icon name="arrow" size={16} />
            </Link>
            <Link href="/services" className="link-draw pb-0.5 text-[15px] font-semibold text-white">
              Explore treatments →
            </Link>
          </div>
        </div>

        {/* Quiet inline trust & clinic info bar */}
        <div className="fade-up mt-9 flex flex-col gap-5 border-t border-white/15 pt-5 sm:mt-11 lg:mt-14 lg:flex-row lg:items-center lg:justify-between [animation-delay:.6s]">
          <dl className="grid max-w-[26rem] grid-cols-3 gap-4 sm:gap-8">
            <div>
              <dd className="num font-serif text-[1.4rem] font-semibold leading-none text-white sm:text-[1.7rem]">
                {site.rating.toFixed(1)}<span className="ml-0.5 text-[#e9c99a]">★</span>
              </dd>
              <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">Google rating</dt>
            </div>
            <div>
              <dd className="num font-serif text-[1.4rem] font-semibold leading-none text-white sm:text-[1.7rem]">
                {site.reviewCount}+
              </dd>
              <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">Reviews</dt>
            </div>
            <div>
              <dd className="num font-serif text-[1.4rem] font-semibold leading-none text-white sm:text-[1.7rem]">
                {years}+
              </dd>
              <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">Years</dt>
            </div>
          </dl>

          <div className="hidden flex-wrap items-center gap-x-6 gap-y-2 pr-14 text-[14px] text-white/80 lg:flex">
            <a href={site.phoneHref} className="link-draw num flex items-center gap-2 whitespace-nowrap text-white">
              <Icon name="phone" size={15} className="text-[#e9c99a]" /> {site.phone}
            </a>
            <span className="flex items-center gap-2">
              <Icon name="clock" size={15} className="text-[#e9c99a]" /> {site.hours}
            </span>
            <Link href="/cosmetology" className="link-draw font-medium text-[#e9c99a]">
              Cosmetology →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
