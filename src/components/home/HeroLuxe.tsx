import Link from "next/link";
import { site, videos } from "@/lib/site";
import SplitText from "@/components/SplitText";
import HeroVideo from "@/components/home/HeroVideo";
import Icon from "@/components/Icon";

/** Full-resolution 16:9 clinic video hero — fills the screen on desktop with zero cropping and zero black bars,
 *  and displays the full uncropped 16:9 film across the top on mobile flowing seamlessly into the deep-wine copy block. */
export default function HeroLuxe() {
  const years = new Date().getFullYear() - site.since;

  return (
    <section className="relative isolate overflow-hidden bg-wine-dark md:flex md:h-[calc(100svh-112px)] md:min-h-[520px] md:max-h-[100svh] md:w-full md:items-center">
      <HeroVideo src={videos.hero.src} poster={videos.hero.poster} title={videos.hero.title} />

      <div className="container-x relative z-10 w-full pb-7 pt-4 sm:pb-9 sm:pt-5 md:py-8 lg:py-10">
        <div className="split-now max-w-[38rem]">
          <h1 className="text-balance font-serif text-[1.95rem] font-semibold leading-[1.09] tracking-[-0.025em] text-white sm:text-[2.75rem] md:text-[3rem] lg:text-[3.5rem] xl:text-[4rem]">
            <SplitText text="Where every *smile* is designed with care." accentClassName="text-[#e9c99a]" />
          </h1>
          <p className="fade-up mt-3.5 max-w-[33rem] text-[15px] leading-[1.65] text-white/85 sm:mt-4 sm:text-[17px] lg:mt-5 lg:text-[17.5px] [animation-delay:.32s]">
            Dental implants, clear aligners, 3D CBCT scans, pediatric dentistry, and skin &amp; laser care — led by Dr. Himanshu Bindra
            (BDS, MS Dental Implantology) and Dr. Sukhmani Bindra, on Ram Bagh Road, Ambala Cantt.
          </p>
          <div className="fade-up mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7 lg:mt-8 [animation-delay:.46s]">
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
        <div className="fade-up mt-7 flex flex-col gap-4 border-t border-white/15 pt-5 sm:mt-9 lg:mt-12 lg:flex-row lg:items-center lg:justify-between [animation-delay:.6s]">
          <dl className="grid max-w-[26rem] grid-cols-3 gap-4 sm:gap-8">
            <div>
              <dd className="num font-serif text-[1.35rem] font-semibold leading-none text-white sm:text-[1.7rem]">
                {site.rating.toFixed(1)}<span className="ml-0.5 text-[#e9c99a]">★</span>
              </dd>
              <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">Google rating</dt>
            </div>
            <div>
              <dd className="num font-serif text-[1.35rem] font-semibold leading-none text-white sm:text-[1.7rem]">
                {site.reviewCount}+
              </dd>
              <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">Reviews</dt>
            </div>
            <div>
              <dd className="num font-serif text-[1.35rem] font-semibold leading-none text-white sm:text-[1.7rem]">
                {years}+
              </dd>
              <dt className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">Years</dt>
            </div>
          </dl>

          <div className="hidden flex-wrap items-center gap-x-6 gap-y-2 rounded-full bg-wine-dark/55 px-5 py-2.5 text-[14px] text-white/90 backdrop-blur-sm lg:flex">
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
