import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, Monogram, Photo } from "@/components/ui";
import Icon, { InstagramIcon } from "@/components/Icon";
import { buildDentistProfilePageSchema } from "@/lib/schema";
import { dentistHref, dentists, fullAddress, getDentist, serviceHref, services, site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return dentists.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDentist(slug);
  if (!d) return { title: "Doctor Not Found" };

  const title = `${d.name}, ${d.qualifications} — ${d.role}`;
  const description = `${d.name} (${d.qualifications}, Reg. No. ${d.registrationNumber}, ${d.registrationCouncil}) — ${d.role} at ${site.name}, Ambala Cantt.`;

  return {
    title,
    description,
    alternates: { canonical: dentistHref(d.slug) },
    openGraph: {
      type: "profile",
      url: `${site.url}${dentistHref(d.slug)}`,
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      firstName: d.givenName,
      lastName: d.familyName,
      ...(d.photo ? { images: [{ url: d.photo, alt: `${d.name}, ${d.qualifications}` }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(d.photo ? { images: [d.photo] } : {}),
    },
  };
}

export default async function DentistProfilePage({ params }: Props) {
  const { slug } = await params;
  const d = getDentist(slug);
  if (!d) notFound();

  const schema = buildDentistProfilePageSchema(d);
  const doctorServices = services.filter((s) => d.serviceSlugs.includes(s.slug));
  const otherDoctors = dentists.filter((other) => other.slug !== d.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="border-b border-line bg-blush py-12 md:py-16">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
            <Link href="/" className="link-draw">Home</Link>
            <span aria-hidden className="mx-1.5 text-gold">/</span>
            <Link href="/dentists" className="link-draw">Our Doctors</Link>
            <span aria-hidden className="mx-1.5 text-gold">/</span>
            <span className="text-ink">{d.name}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              {d.photo ? (
                <Photo
                  src={d.photo}
                  label={`${d.name}, ${d.qualifications} — ${d.role}`}
                  priority
                  className="aspect-[4/5] w-full max-w-md shadow-[0_24px_60px_-28px_rgba(61,15,31,0.45)]"
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  position="50% 20%"
                />
              ) : (
                <Monogram name={d.name} className="aspect-[4/5] w-full max-w-md" />
              )}
            </div>

            <div className="lg:col-span-7">
              <p className="eyebrow">{site.name} · Ambala Cantt</p>
              <h1 className="mt-3 font-serif text-[2.2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-forest sm:text-[2.85rem]">
                {d.name}
                <span className="ml-2.5 text-[0.58em] font-medium text-gold">{d.qualifications}</span>
              </h1>
              <p className="mt-2 text-[17px] font-medium text-ink">{d.role}</p>
              <p className="mt-5 max-w-[60ch] text-[16.5px] leading-relaxed text-ink-soft">{d.bio}</p>

              <dl className="mt-7 grid gap-4 rounded-2xl border border-line bg-white p-5 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Qualification</dt>
                  <dd className="mt-1 font-semibold text-ink">{d.qualifications}</dd>
                  <dd className="text-xs text-muted">Bachelor of Dental Surgery</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Registration No.</dt>
                  <dd className="num mt-1 font-semibold text-ink">{d.registrationNumber}</dd>
                  <dd className="text-xs text-muted">{d.registrationCouncil}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Practice</dt>
                  <dd className="mt-1 font-semibold text-ink">{site.name}</dd>
                  <dd className="text-xs text-muted">{site.address.city}, {site.address.region}</dd>
                </div>
              </dl>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Clinical roles and focus areas">
                {d.focus.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-forest/15 bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/book-appointment" className="btn-primary sheen">
                  Book with {d.name}
                </Link>
                <a
                  href={whatsappLink(`Hello, I'd like to book a consultation with ${d.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  WhatsApp Clinic
                </a>
                {d.instagram && (
                  <a
                    href={d.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <InstagramIcon size={16} /> @{d.instagram.handle}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {doctorServices.length > 0 && (
        <section className="section bg-white">
          <div className="container-x">
            <p className="eyebrow">Clinical expertise</p>
            <h2 className="h2 mt-2">Treatments overseen by {d.name}</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {doctorServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={serviceHref(s.slug)}
                    className="lift group flex h-full flex-col justify-between rounded-2xl border border-line bg-stone/50 p-6"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                        {s.category === "Aesthetics" ? "Cosmetology" : s.category}
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-forest group-hover:underline">
                        {s.name}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.tagline}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                      Explore treatment <Icon name="arrow" size={15} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section border-t border-line bg-stone">
        <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">Clinic details</p>
            <h2 className="h2 mt-2">Visit {d.name} in Ambala Cantt</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
              {fullAddress} · {site.hours}
            </p>
            <p className="num mt-2 text-[15px] font-medium text-forest">
              <a href={site.phoneHref} className="hover:underline">{site.phone}</a>
              <span aria-hidden className="mx-2 text-muted">·</span>
              <a href={site.altPhoneHref} className="hover:underline">{site.altPhone}</a>
            </p>
          </div>
          {otherDoctors.length > 0 && (
            <div className="lg:col-span-5">
              <p className="eyebrow">Also at {site.shortName}</p>
              <div className="mt-3 space-y-3">
                {otherDoctors.map((other) => (
                  <Link
                    key={other.slug}
                    href={dentistHref(other.slug)}
                    className="card flex items-center justify-between gap-4 p-4 transition hover:border-forest"
                  >
                    <div>
                      <p className="font-serif text-lg font-semibold text-forest">
                        {other.name}, {other.qualifications}
                      </p>
                      <p className="text-sm text-muted">{other.role}</p>
                      <p className="num mt-0.5 text-xs text-muted">Reg. No. {other.registrationNumber}</p>
                    </div>
                    <Icon name="arrow" size={18} className="shrink-0 text-forest" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
