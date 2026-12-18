import { cosmetologyInstagram, dentistHref, dentists, instagram, site, type DentistProfile, type Service } from "@/lib/site";

const base = site.url.replace(/\/$/, "");

export const CLINIC_ID = `${base}/#clinic`;
export const WEBSITE_ID = `${base}/#website`;
export const dentistSchemaId = (slug: string) => `${base}${dentistHref(slug)}#person`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

/** Full Schema.org Person node for a clinician, including degrees, roles, and dental council registration. */
export function buildDentistPersonSchema(d: DentistProfile) {
  const profileUrl = `${base}${dentistHref(d.slug)}`;
  const degreeList = d.degrees?.length ? d.degrees : [d.qualificationFull];
  return {
    "@type": "Person",
    "@id": dentistSchemaId(d.slug),
    name: d.name,
    givenName: d.givenName,
    familyName: d.familyName,
    honorificPrefix: "Dr.",
    honorificSuffix: d.qualifications,
    jobTitle: d.role,
    description: d.bio,
    url: profileUrl,
    mainEntityOfPage: profileUrl,
    ...(d.photo ? { image: `${base}${d.photo}` } : {}),
    telephone: site.phone,
    address: postalAddress,
    identifier: {
      "@type": "PropertyValue",
      name: "Dental Council Registration Number",
      propertyID: d.registrationCouncil,
      value: d.registrationNumber,
    },
    hasCredential: [
      ...degreeList.map((deg) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: deg,
      })),
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: `Registered Dental Practitioner (${d.registrationNumber})`,
        recognizedBy: {
          "@type": "Organization",
          name: d.registrationCouncil,
        },
      },
    ],
    hasOccupation: d.roles.map((r) => ({
      "@type": "Occupation",
      name: r,
    })),
    knowsAbout: d.knowsAbout,
    worksFor: { "@id": CLINIC_ID },
    affiliation: { "@id": CLINIC_ID },
    ...(d.instagram ? { sameAs: [d.instagram.url] } : {}),
  };
}

/** Root layout @graph linking Dentist (clinic), WebSite, and both verified clinician Person profiles. */
export function buildSiteGraphSchema() {
  const founder = dentists[0];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": CLINIC_ID,
        name: site.name,
        alternateName: ["Smt. Vidya Memorial Dr. Bindra Dental Care Centre", "Dr. Bindra Multispeciality Dental Clinic"],
        url: base,
        image: `${base}/images/clinic/building.jpg`,
        telephone: [site.phone, site.altPhone],
        foundingDate: String(site.since),
        address: postalAddress,
        founder: { "@id": dentistSchemaId(founder.slug) },
        employee: dentists.map((d) => ({ "@id": dentistSchemaId(d.slug) })),
        medicalSpecialty: ["Dentistry", "Pediatric", "Dermatology"],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: site.rating,
          reviewCount: site.reviewCount,
        },
        sameAs: [instagram.url, cosmetologyInstagram.url],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: base,
        name: site.name,
        publisher: { "@id": CLINIC_ID },
        inLanguage: "en-IN",
      },
      ...dentists.map(buildDentistPersonSchema),
    ],
  };
}

/** /dentists directory schema: CollectionPage + ItemList + full Person profiles + BreadcrumbList. */
export function buildDentistsDirectorySchema() {
  const pageUrl = `${base}/dentists`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Our Doctors | ${site.name}`,
        description:
          "Meet Dr. Himanshu Bindra (BDS, MS Dental Implantology, Consultant Implantologist, Cosmetic & Aesthetic Dentist, Reg. No. HN007300) and Dr. Sukhmani Bindra (BDS, Consultant Pediatric Dentist and Cosmetologist, Reg. No. HN010057) at Dr. Bindra Dental Care Centre, Ambala Cantt.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": CLINIC_ID },
        mainEntity: { "@id": `${pageUrl}#list` },
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#list`,
        name: "Doctors at Dr. Bindra Dental Care Centre",
        itemListElement: dentists.map((d, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${base}${dentistHref(d.slug)}`,
          item: { "@id": dentistSchemaId(d.slug) },
        })),
      },
      ...dentists.map(buildDentistPersonSchema),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Our Doctors", item: pageUrl },
        ],
      },
    ],
  };
}

/** Individual doctor /dentists/[slug] Google ProfilePage schema. */
export function buildDentistProfilePageSchema(d: DentistProfile) {
  const pageUrl = `${base}${dentistHref(d.slug)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: `${d.name}, ${d.qualifications} — ${d.role}`,
        description: `${d.name} (${d.qualifications}, Reg. No. ${d.registrationNumber}) — ${d.role} at ${site.name}, Ambala Cantt.`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": dentistSchemaId(d.slug) },
        inLanguage: "en-IN",
      },
      buildDentistPersonSchema(d),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Our Doctors", item: `${base}/dentists` },
          { "@type": "ListItem", position: 3, name: d.name, item: pageUrl },
        ],
      },
    ],
  };
}

/** Treatment / Cosmetology page schema linking procedure, clinic, performing doctor, and FAQs. */
export function buildServicePageSchema(s: Service, canonicalPath: string) {
  const pageUrl = `${base}${canonicalPath}`;
  const doctor = dentists.find((d) => s.performedBy.startsWith(d.name));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalProcedure",
        "@id": `${pageUrl}#procedure`,
        name: s.name,
        description: s.intro,
        url: pageUrl,
        ...(doctor ? { performer: { "@id": dentistSchemaId(doctor.slug) } } : {}),
        provider: { "@id": CLINIC_ID },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: s.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          ...(canonicalPath === "/cosmetology"
            ? [{ "@type": "ListItem", position: 2, name: "Cosmetology", item: pageUrl }]
            : [
                { "@type": "ListItem", position: 2, name: "Treatments", item: `${base}/services` },
                { "@type": "ListItem", position: 3, name: s.name, item: pageUrl },
              ]),
        ],
      },
    ],
  };
}

export function matchDentistByName(name?: string | null): DentistProfile | undefined {
  if (!name) return undefined;
  const n = name.trim().toLowerCase();
  return dentists.find((d) => n === d.name.toLowerCase() || n.includes(d.givenName.toLowerCase()));
}
