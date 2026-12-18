import type { Metadata } from "next";
import Link from "next/link";
import { dentistHref, dentists, images } from "@/lib/site";
import { buildDentistsDirectorySchema } from "@/lib/schema";
import { CtaBand, Monogram, PageHero, Photo } from "@/components/ui";
import Icon, { InstagramIcon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Our Doctors — Dentists & Cosmetologist in Ambala Cantt",
  description:
    "Meet Dr. Himanshu Bindra (BDS, MS Dental Implantology, Consultant Implantologist, Cosmetic & Aesthetic Dentist, Reg. No. HN007300) and Dr. Sukhmani Bindra (BDS, Consultant Pediatric Dentist and Cosmetologist, Reg. No. HN010057) at Dr. Bindra Dental Care Centre, Ambala Cantt.",
  alternates: { canonical: "/dentists" },
};

export default function Dentists() {
  const schema = buildDentistsDirectorySchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero eyebrow="Our doctors" title="The people behind your *care*" image={images.drBindra} text="Experienced clinicians who personally oversee every treatment plan." />
      <section className="section">
        <div className="container-x space-y-8">
          <Photo src={images.team.src} label={images.team.alt} priority className="aspect-[16/9] md:aspect-[21/9]" sizes="100vw" position="50% 35%" />
          {dentists.map((d) => (
            <article key={d.slug} className="card grid overflow-hidden md:grid-cols-[320px_1fr]">
              {d.photo ? <Photo src={d.photo} label={`${d.name}, ${d.qualifications}`} className="aspect-square rounded-none md:aspect-auto md:h-full" sizes="320px" /> : <Monogram name={d.name} className="aspect-square rounded-none md:aspect-auto md:h-full" />}
              <div className="p-6 md:p-8">
                <h2 className="text-2xl font-extrabold text-navy">
                  <Link href={dentistHref(d.slug)} className="hover:text-forest hover:underline">
                    {d.name}
                  </Link>
                  <span className="ml-2 text-base font-semibold text-gold">{d.qualifications}</span>
                </h2>
                <p className="mt-1 font-medium text-teal">{d.role}</p>
                <p className="mt-4 text-gray-600">{d.bio}</p>
                <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-navy">Qualification</dt>
                    <dd className="text-gray-600">{d.qualificationFull}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-navy">Registration</dt>
                    <dd className="num text-gray-600">Reg. No. {d.registrationNumber} · {d.registrationCouncil}</dd>
                  </div>
                </dl>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={dentistHref(d.slug)} className="btn-primary !min-h-10 !px-5 text-[14px]">
                    View full profile <Icon name="arrow" size={15} />
                  </Link>
                  {d.instagram && (
                    <a
                      href={d.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline !min-h-10 !px-5 text-[14px]"
                    >
                      <InstagramIcon size={16} /> @{d.instagram.handle}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
