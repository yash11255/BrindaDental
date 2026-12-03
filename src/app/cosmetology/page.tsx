import type { Metadata } from "next";
import CosmetologyPage from "@/components/cosmetology/CosmetologyPage";

export const metadata: Metadata = {
  title: "Cosmetology, Skin & Laser Treatments in Ambala Cantt",
  description:
    "Laser hair reduction, chemical peels, HydraFacial, acne, pigmentation and anti-ageing care by Dr. Sukhmani at the Centre for Facial Aesthetics & Lasers, Ambala Cantt.",
  alternates: { canonical: "/cosmetology" },
  openGraph: { images: ["/images/clinic/cosmetology-room.jpg"] },
};

export default function Page() {
  return <CosmetologyPage />;
}
