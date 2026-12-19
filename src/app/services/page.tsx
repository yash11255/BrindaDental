import type { Metadata } from "next";
import { images, services } from "@/lib/site";
import Link from "next/link";
import { PageHero, CtaBand } from "@/components/ui";
import ServiceFilter from "@/components/ServiceFilter";
import CareByIntent from "@/components/sections/CareByIntent";
import { getAllTreatmentMedia, resolveTreatmentHeroImage } from "@/sanity/treatmentMedia";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Dental Services in Ambala Cantt",
  description: "Dental implants, clear aligners, CBCT 3D dental scans, smile designing, root canal, teeth whitening and facial aesthetics at Dr. Bindra Dental Care Centre, Ambala Cantt.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const allMedia = await getAllTreatmentMedia();
  const heroOverrides: Record<string, { src: string; alt: string } | null> = {};
  for (const s of services) {
    const resolved = resolveTreatmentHeroImage(s, allMedia[s.slug] ?? null);
    heroOverrides[s.slug] = resolved ? { src: resolved.src, alt: resolved.alt } : null;
  }

  return (
    <>
      <PageHero eyebrow="Our services" title="Dental & aesthetic *treatments*" image={images.implantRoom} text="Find the treatment you need — each explained in plain language, with what to expect at every step." />
      <section className="section">
        <div className="container-x">
          <ServiceFilter heroOverrides={heroOverrides} />
          <div className="mt-12 text-center">
            <Link href="/book-appointment" className="btn-primary">Not sure which treatment? Book a consultation</Link>
          </div>
        </div>
      </section>
      <CareByIntent />
      <CtaBand />
    </>
  );
}
