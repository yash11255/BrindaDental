import HeroLuxe from "@/components/home/HeroLuxe";
import Marquee from "@/components/sections/Marquee";
import { BookingBand, HomeFaq } from "@/components/home/Sections";
import { DoctorIntro, Promises, ServicesList, SignatureTreatments, TeamBand, TrustedClinic } from "@/components/home/Luxe";
import ClinicSlider from "@/components/home/ClinicSlider";
import GoogleReviews from "@/components/GoogleReviews";
import InstagramReels from "@/components/sections/InstagramReels";

// Boutique layout: hero → founder → promises → clinic photos → signature treatments →
// team band → services list → reels → Google reviews → trusted clinic → FAQs → booking.
// Re-render daily so review dates ("3 months ago") stay current.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <HeroLuxe />
      <InstagramReels />
      <Marquee />
      <DoctorIntro />
      <Promises />
      <ClinicSlider />
      <SignatureTreatments />
      <TeamBand />
      <ServicesList />
      <GoogleReviews />
      <TrustedClinic />
      <HomeFaq />
      <BookingBand />
    </>
  );
}
