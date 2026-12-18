import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { fullAddress, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found at Dr. Bindra Dental Care Centre, Ambala Cantt.",
  robots: { index: false, follow: true },
};

const pathways = [
  {
    href: "/services/dental-implants",
    eyebrow: "Implantology",
    title: "Dental Implants",
    note: "Single-tooth & full-arch implants by Dr. Himanshu Bindra (BDS, MS).",
    icon: "implant",
  },
  {
    href: "/services/clear-aligners",
    eyebrow: "Digital Orthodontics",
    title: "Clear Aligners",
    note: "Nearly invisible, removable trays planned from a 3D digital scan.",
    icon: "aligner",
  },
  {
    href: "/services/cbct-3d-scan",
    eyebrow: "3D Diagnostics",
    title: "CBCT 3D Dental Scan",
    note: "Low-dose 3D bone, nerve & root imaging for precision planning.",
    icon: "scan",
  },
  {
    href: "/cosmetology",
    eyebrow: "Aesthetics Wing",
    title: "Facial Aesthetics & Lasers",
    note: "Clinical skin & laser care led by Dr. Sukhmani Bindra (BDS).",
    icon: "face",
  },
  {
    href: "/dentists",
    eyebrow: "Clinical Team",
    title: "Meet Our Doctors",
    note: "Verified credentials & Haryana State Dental Council registrations.",
    icon: "award",
  },
  {
    href: "/services",
    eyebrow: "Complete Care",
    title: "All Dental Treatments",
    note: "Explore root canals, kids dentistry, check-ups & urgent care.",
    icon: "tooth",
  },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-blush py-16 md:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-20 hidden h-[480px] w-[380px] rounded-b-full border border-gold/25 md:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 hidden h-[360px] w-[360px] rounded-full border border-forest/10 md:block"
      />

      <div className="container-x relative">
        {/* Wine & Gold editorial hero card */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.26em] text-gold">
            Error 404 · {site.shortName}
          </p>
          <p
            aria-hidden
            className="num mt-3 font-serif text-[5.25rem] font-semibold leading-none tracking-[-0.04em] text-forest/15 sm:text-[7rem]"
          >
            404
          </p>
          <h1 className="-mt-4 font-serif text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-forest sm:text-[2.9rem]">
            We couldn&apos;t find that page.
          </h1>
          <div aria-hidden className="mx-auto mt-5 flex items-center justify-center gap-2.5">
            <span className="h-px w-12 bg-gold/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px w-12 bg-gold/60" />
          </div>
          <p className="mx-auto mt-5 max-w-[54ch] text-[16.5px] leading-relaxed text-ink-soft">
            The link may have changed or been mistyped. Explore our treatments below or reach our Ambala Cantt clinic desk directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="btn-primary sheen">
              Return to Homepage <Icon name="arrow" size={16} />
            </Link>
            <Link href="/book-appointment" className="btn-outline">
              Book an Appointment
            </Link>
          </div>
        </div>

        {/* Boutique treatment & clinic pathways */}
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pathways.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="lift group flex h-full flex-col justify-between rounded-[22px] border border-line bg-white p-6 shadow-[0_14px_36px_-24px_rgba(123,30,58,0.4)] transition hover:border-forest/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                      {item.eyebrow}
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush text-forest transition-colors group-hover:bg-forest group-hover:text-white">
                      <Icon name={item.icon} size={19} />
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif text-xl font-semibold text-forest group-hover:underline">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{item.note}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                  Explore <Icon name="arrow" size={15} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Deep Wine clinic assistance strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-wine-dark px-6 py-7 text-white sm:px-9 md:flex-row md:items-center">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#e9c99a]">
              Need immediate help?
            </p>
            <p className="mt-1.5 font-serif text-xl font-semibold text-white">
              {site.name} · {site.hours}
            </p>
            <p className="mt-1 text-sm text-white/70">{fullAddress}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.phoneHref} className="btn bg-white text-forest hover:bg-blush">
              <Icon name="phone" size={16} /> {site.phone}
            </a>
            <a
              href={whatsappLink("Hello, I need help finding a treatment page on your website.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-white/40 text-white hover:bg-white/10"
            >
              WhatsApp Clinic
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
