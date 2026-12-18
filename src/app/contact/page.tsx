import type { Metadata } from "next";
import { cosmetologyInstagram, fullAddress, images, instagram, mapsEmbedSrc, mapsLink, site, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { InstagramIcon } from "@/components/Icon";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us — Dentist in Ambala Cantt",
  description: `Contact ${site.name}: ${fullAddress}. Call, WhatsApp or send an enquiry.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in *touch*" image={images.frontReception} text="Send an enquiry, call, or WhatsApp us — we'll get back to you quickly." />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <EnquiryForm />
          <iframe title="Clinic location map" src={mapsEmbedSrc} loading="lazy" className="h-80 w-full rounded-xl border border-line lg:h-full" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
      <section className="bg-mint py-10">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div><p className="eyebrow">Address</p><p className="mt-2 text-gray-700">{fullAddress}</p><a href={mapsLink} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-teal hover:underline">Get directions →</a></div>
          <div><p className="eyebrow">Hours</p><p className="mt-2 text-gray-700">{site.hours}</p></div>
          <div>
            <p className="eyebrow">Phone</p>
            <p className="num mt-2 flex flex-col gap-1 text-gray-700">
              <a href={site.phoneHref} className="hover:text-forest">{site.phone}</a>
              <a href={site.altPhoneHref} className="text-sm text-gray-600 hover:text-forest">{site.altPhone} (alt)</a>
            </p>
          </div>
          <div>
            <p className="eyebrow">Instagram</p>
            <ul className="mt-2 flex flex-col gap-2 text-sm text-gray-700">
              <li>
                <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-forest hover:underline">
                  <InstagramIcon size={15} className="shrink-0" />
                  <span>@{instagram.handle}</span>
                </a>
                <span className="block text-xs text-gray-600">Dental Implants, Aligners &amp; CBCT · Dr. Himanshu Bindra (BDS, MS Dental Implantology)</span>
              </li>
              <li>
                <a href={cosmetologyInstagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-forest hover:underline">
                  <InstagramIcon size={15} className="shrink-0" />
                  <span>@{cosmetologyInstagram.handle}</span>
                </a>
                <span className="block text-xs text-gray-600">Pediatric Dentistry &amp; Cosmetology · Dr. Sukhmani Bindra (BDS)</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="container-x mt-8 grid gap-3 sm:grid-cols-2">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:opacity-90">WhatsApp Us</a>
          <a href={site.phoneHref} className="btn bg-teal text-white hover:opacity-90">Call Clinic</a>
        </div>
      </section>
    </>
  );
}
