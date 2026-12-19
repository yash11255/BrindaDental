import HeroLuxe from "@/components/home/HeroLuxe";
import Marquee from "@/components/sections/Marquee";
import { BookingBand, HomeFaq } from "@/components/home/Sections";
import { DoctorIntro, Promises, ServicesList, SignatureTreatments, TeamBand, TrustedClinic } from "@/components/home/Luxe";
import ClinicSlider from "@/components/home/ClinicSlider";
import InstagramReels from "@/components/sections/InstagramReels";
import { services } from "@/lib/site";
import { getAllTreatmentMedia, resolveTreatmentHeroImage } from "@/sanity/treatmentMedia";

export const revalidate = 60;

// Boutique layout: hero → reels → marquee → founder → promises → clinic photos →
// signature treatments → team band → services list → trusted clinic → FAQs → booking.
export default async function Home() {
  const allMedia = await getAllTreatmentMedia();
  const heroOverrides: Record<string, { src: string; alt: string } | null> = {};
  for (const s of services) {
    const resolved = resolveTreatmentHeroImage(s, allMedia[s.slug] ?? null);
    heroOverrides[s.slug] = resolved ? { src: resolved.src, alt: resolved.alt } : null;
  }

  return (
    <>
      <HeroLuxe />
      <InstagramReels />
      <Marquee />
      <DoctorIntro />
      <Promises />
      <ClinicSlider />
      <SignatureTreatments heroOverrides={heroOverrides} />
      <TeamBand />
      <ServicesList />
      <TrustedClinic />
      <HomeFaq />
      <BookingBand />
    </>
  );
}
