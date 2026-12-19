import type { Metadata } from "next";
import CosmetologyPage from "@/components/cosmetology/CosmetologyPage";
import { getTreatmentMedia, resolveTreatmentHeroImage } from "@/sanity/treatmentMedia";
import { getService } from "@/lib/site";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const s = getService("facial-aesthetics")!;
  const media = await getTreatmentMedia("facial-aesthetics");
  const hero = resolveTreatmentHeroImage(s, media);
  return {
    title: "Cosmetology, Skin & Laser Treatments in Ambala Cantt",
    description:
      "Laser hair reduction, chemical peels, HydraFacial, acne, pigmentation and anti-ageing care by Dr. Sukhmani Bindra (BDS, Consultant Pediatric Dentist and Cosmetologist, Reg. No. HN010057) at the Centre for Facial Aesthetics & Lasers, Ambala Cantt.",
    alternates: { canonical: "/cosmetology" },
    openGraph: { images: [hero?.src || "/images/clinic/cosmetology-room.jpg"] },
  };
}

export default async function Page() {
  const media = await getTreatmentMedia("facial-aesthetics");
  return <CosmetologyPage media={media} />;
}
