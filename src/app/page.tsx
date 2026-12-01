import HeroLuxe from "@/components/home/HeroLuxe";
import Marquee from "@/components/sections/Marquee";
import { BookingBand, HomeFaq } from "@/components/home/Sections";
import { DoctorIntro, Promises, ServicesList, SignatureTreatments, TeamBand, TrustedClinic } from "@/components/home/Luxe";
import ClinicSlider from "@/components/home/ClinicSlider";
import InstagramReels from "@/components/sections/InstagramReels";

// Boutique layout: hero → reels → marquee → founder → promises → clinic photos →
// signature treatments → team band → services list → trusted clinic → FAQs → booking.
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
      <TrustedClinic />
      <HomeFaq />
      <BookingBand />
    </>
  );
}
