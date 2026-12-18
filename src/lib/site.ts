// Central clinic data. Items marked TODO must be confirmed with the clinic before publishing.

export const site = {
  name: "Dr. Bindra Dental Care Centre",
  shortName: "Bindra Dental",
  tagline: "Centre for Dental Excellence since 2015",
  url: "https://bindradentalandcosmetology.in",
  rating: 4.8,
  reviewCount: 265,
  since: 2015,
  phone: "+91 94667 95979",
  phoneDisplay: "+91 94667 95979",
  phoneHref: "tel:+919466795979",
  altPhone: "+91 74047 95979",
  altPhoneHref: "tel:+917404795979",
  whatsapp: "919466795979",
  email: "info@bindradentalcare.com", // TODO
  address: {
    street: "Parkash Sweets Chowk, Ram Bagh Road, Housing Board Colony, Sadar Bazar",
    city: "Ambala Cantt",
    region: "Haryana",
    postalCode: "133001",
    country: "IN",
  },
  hours: "Mon–Sat, 9 AM – 5 PM", // TODO: confirm
  mapsQuery: "Dr. Bindra Dental Care Centre, Ram Bagh Road, Ambala Cantt",
};

export const whatsappLink = (text = "Hello, I'd like to book an appointment.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;

export const nav = [
  { href: "/services", label: "Treatments" },
  { href: "/cosmetology", label: "Cosmetology" },
  { href: "/dentists", label: "Our Doctors" },
  { href: "/about", label: "Why Bindra" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export * from "./services";
import { services } from "./services";

export type DentistProfile = {
  slug: string;
  name: string;
  givenName: string;
  familyName: string;
  qualifications: string;
  qualificationFull: string;
  degrees?: string[];
  role: string;
  roles: string[];
  registrationNumber: string;
  registrationCouncil: string;
  photo?: string;
  bio: string;
  summary: string;
  focus: string[];
  knowsAbout: string[];
  serviceSlugs: string[];
  instagram?: { handle: string; url: string };
};

export const dentists: DentistProfile[] = [
  {
    slug: "dr-himanshu-bindra",
    name: "Dr. Himanshu Bindra",
    givenName: "Himanshu",
    familyName: "Bindra",
    qualifications: "BDS, MS (Dental Implantology)",
    qualificationFull: "Bachelor of Dental Surgery (BDS), MS in Dental Implantology",
    degrees: ["Bachelor of Dental Surgery (BDS)", "Master of Science (MS) in Dental Implantology"],
    role: "Consultant Implantologist · Cosmetic & Aesthetic Dentist",
    roles: ["Consultant Implantologist", "Cosmetic & Aesthetic Dentist"],
    registrationNumber: "HN007300",
    registrationCouncil: "Haryana State Dental Council",
    photo: "/images/clinic/dr-bindra-portrait.jpg",
    bio: "Founder of Dr. Bindra Dental Care Centre and the Dr. Bindra Institute for Dental Implants & Smile Designing. Holding a BDS and MS in Dental Implantology, Dr. Himanshu Bindra specializes in Dental Implants, Clear Aligners, and 3D CBCT Diagnostic Imaging — personally planning and overseeing every implant and digital alignment case from 3D scan through final restoration.",
    summary: "BDS, MS (Dental Implantology) — Consultant Implantologist specializing in Dental Implants, Clear Aligners, and 3D CBCT diagnostics.",
    focus: ["Dental implants", "Clear aligners", "CBCT 3D dental imaging"],
    knowsAbout: [
      "Dental Implants",
      "Dental Implantology",
      "Clear Aligners",
      "CBCT (Cone Beam Computed Tomography)",
      "3D Dental Imaging & Digital Planning",
      "Full-Arch Implant Rehabilitation",
      "Guided Implant Surgery",
      "Cosmetic & Aesthetic Dentistry",
    ],
    serviceSlugs: [
      "dental-implants",
      "clear-aligners",
      "cbct-3d-scan",
    ],
    instagram: {
      handle: "implantologist_drbindra",
      url: "https://www.instagram.com/implantologist_drbindra",
    },
  },
  {
    slug: "dr-sukhmani-bindra",
    name: "Dr. Sukhmani Bindra",
    givenName: "Sukhmani",
    familyName: "Bindra",
    qualifications: "BDS",
    qualificationFull: "Bachelor of Dental Surgery (BDS)",
    degrees: ["Bachelor of Dental Surgery (BDS)"],
    role: "Consultant Pediatric Dentist and Cosmetologist",
    roles: ["Consultant Pediatric Dentist", "Cosmetologist"],
    registrationNumber: "HN010057",
    registrationCouncil: "Haryana State Dental Council",
    photo: "/images/clinic/dr-sukhmani-portrait.jpg",
    bio: "Consultant Pediatric Dentist and Cosmetologist at Dr. Bindra Dental Care Centre, heading the Centre for Facial Aesthetics & Lasers alongside gentle, child-friendly preventive and pediatric dental care.",
    summary: "Consultant Pediatric Dentist and Cosmetologist leading children's dentistry and medical-grade facial aesthetics & laser treatments.",
    focus: ["Pediatric dentistry", "Clinical cosmetology", "Facial aesthetics & lasers", "Medi-facials & chemical peels"],
    knowsAbout: [
      "Pediatric Dentistry",
      "Children's Dentistry",
      "Clinical Cosmetology",
      "Facial Aesthetics",
      "Laser Hair Reduction",
      "Chemical Peels",
      "HydraFacial & Medi-Facials",
      "Acne & Scar Treatment",
      "Pigmentation & Anti-Ageing Care",
    ],
    serviceSlugs: ["kids-dentistry", "facial-aesthetics"],
    instagram: {
      handle: "dr.cosmetologist_sukhmani",
      url: "https://www.instagram.com/dr.cosmetologist_sukhmani",
    },
  },
];

export const getDentist = (slug: string) => dentists.find((d) => d.slug === slug);
export const dentistHref = (slug: string) => `/dentists/${slug}`;

// Reviews now come live from Google (see lib/googleReviews.ts). Kept empty so no invented reviews are ever shown.
export const testimonials: { name: string; text: string; stars: number }[] = [];

export const generalFaqs = [
  { q: "Where is the clinic located?", a: `We are at ${"Parkash Sweets Chowk, Ram Bagh Road, Sadar Bazar, Ambala Cantt"}.` },
  { q: "Do I need an appointment?", a: "Appointments are recommended so we can keep waiting time short, but walk-ins are welcome when slots are free." },
  { q: "What happens at my first visit?", a: "A check-up, any X-rays needed, and a clear explanation of your options and costs before any treatment begins." },
  { q: "Do you handle dental emergencies?", a: "Please call us directly for urgent pain or injury and we will see you as soon as possible." },
  { q: "Which payment methods do you accept?", a: "Cash, UPI and cards. [confirm]" },
];

// ── Care grouped by patient intent (homepage + /services) ──
// `from` is a starting price in INR. null = "quoted after exam". TODO: fill with clinic-approved figures.
export type CareItem = { name: string; slug?: string; duration: string; visits: string; from: number | null; note: string };
export type CareGroup = { id: string; label: string; lede: string; image?: { src: string; alt: string }; items: CareItem[] };

export const careGroups: CareGroup[] = [
  {
    id: "routine",
    image: { src: "/images/checkup.jpg", alt: "A dentist gently examining a young boy's teeth" },
    label: "Routine & prevention",
    lede: "For when nothing hurts and you'd like to keep it that way.",
    items: [
      { name: "Check-up & cleaning", slug: "checkup-and-cleaning", duration: "40–50 min", visits: "1 visit", from: null, note: "Exam, scaling and polish, with X-rays only if your dentist sees a reason." },
      { name: "Fillings", duration: "30–45 min", visits: "1 visit", from: null, note: "Tooth-coloured composite, matched to the shade around it." },
      { name: "Children's dentistry", slug: "kids-dentistry", duration: "30 min", visits: "1 visit", from: null, note: "Short, unhurried pediatric visits with Dr. Sukhmani Bindra. Parents stay in the room." },
    ],
  },
  {
    id: "smile",
    image: { src: "/images/smile.jpg", alt: "A woman with a natural, confident smile" },
    label: "Smile & alignment",
    lede: "Changes you'll see in the mirror — planned, previewed, never rushed.",
    items: [
      { name: "Smile designing", slug: "smile-designing", duration: "60 min consult", visits: "2–4 visits", from: null, note: "A plan built around your face, previewed with you before anything is changed." },
      { name: "Teeth whitening", slug: "teeth-whitening", duration: "60–75 min", visits: "1 visit", from: null, note: "In-clinic, with your gums protected throughout." },
      { name: "Clear aligners", slug: "clear-aligners", duration: "45 min consult", visits: "Every 6–8 weeks", from: null, note: "Custom removable trays planned digitally by Dr. Himanshu Bindra." },
      { name: "Facial aesthetics & lasers", slug: "facial-aesthetics", duration: "30–60 min", visits: "Varies", from: null, note: "Skin and laser care by Dr. Sukhmani Bindra, in the wing next door." },
    ],
  },
  {
    id: "restore",
    image: { src: "/images/root-canal.jpg", alt: "Dentist pointing to a root canal on a dental X-ray" },
    label: "Restorative & urgent",
    lede: "Pain, a broken tooth, or a gap you've been living with.",
    items: [
      { name: "Same-day pain relief", slug: "emergency-dental-care", duration: "30–45 min", visits: "1 visit", from: null, note: "Call before noon and we'll aim to see you the same day." },
      { name: "Root canal treatment", slug: "root-canal-treatment", duration: "60–90 min", visits: "1–2 visits", from: null, note: "Under local anaesthesia; most patients compare it to a long filling." },
      { name: "Dental implants", slug: "dental-implants", duration: "60 min consult", visits: "3–4 over ~3 months", from: null, note: "Planned with 3D CBCT imaging and placed by Dr. Himanshu Bindra (BDS, MS Dental Implantology)." },
      { name: "CBCT 3D dental scan", slug: "cbct-3d-scan", duration: "15–20 min", visits: "1 visit", from: null, note: "Low-dose 3D Cone Beam CT imaging evaluated by Dr. Himanshu Bindra for implants & aligners." },
    ],
  },
];

export const formatFrom = (n: number | null) =>
  n == null ? "Quoted after exam" : `From ₹${n.toLocaleString("en-IN")}`;

// ── Comfort commitments: each answers one specific fear ──
export const comfort = [
  {
    fear: "“Will it hurt?”",
    answer: "We numb with a topical gel before any injection, and we stop the moment you raise your hand. You'll agree a signal with your dentist before we start.",
  },
  {
    fear: "“Will I be kept waiting?”",
    answer: "Appointments are spaced so one running long doesn't push everyone else. If we're more than 15 minutes behind, reception will message you.",
  },
  {
    fear: "“Am I being sold something I don't need?”",
    answer: "You get a written plan with what's urgent, what can wait, and what's optional — and a price against each line before you decide.",
  },
  {
    fear: "“Are the instruments really clean?”",
    answer: "Instruments are autoclaved and sealed in pouches that are opened in front of you. Ask to see the sterilisation room — we're glad to show it. [confirm process]",
  },
];

// ── What happens in the first visit ──
export const firstVisit = [
  { t: "0–5 min", title: "Arrive & settle", text: "A short form about your health and any worries. Tell us if you're nervous — it changes how we pace things." },
  { t: "5–15 min", title: "Talk first", text: "Your dentist asks what brought you in before looking at anything. No instruments yet." },
  { t: "15–30 min", title: "Examination", text: "A gentle check of teeth and gums, and X-rays only if they're needed to answer a real question." },
  { t: "30–45 min", title: "Your plan, in writing", text: "What we found, the options, and the cost of each. You decide later — nothing is booked on the spot." },
];

// ── Images ──
// Real clinic photography lives in /public/images/clinic. A few explanatory stock images remain
// (implant illustration, X-ray, smile, child check-up) — credits on /image-credits.
const c = (f: string) => `/images/clinic/${f}.jpg`;
export const images = {
  // clinic photos
  building: { src: c("building"), alt: "Dr. Bindra Dental Care Centre building — Centre for Dental Excellence since 2015" },
  building2: { src: c("building-2"), alt: "Clinic building with the cosmetology and implant institute signage" },
  team: { src: c("team"), alt: "Dr. Bindra and the clinic team" },
  teamWide: { src: c("team-3"), alt: "The Dr. Bindra Dental Care Centre team at the clinic entrance" },
  drBindra: { src: c("dr-bindra"), alt: "Dr. Himanshu Bindra in the implant treatment room" },
  clinic: { src: c("operatory"), alt: "Dental treatment room with a modern chair and ring light" },
  chair: { src: c("operatory-wide"), alt: "Treatment room with dental chair, sink and instruments" },
  implantRoom: { src: c("implant-room"), alt: "Implant treatment room at the Dr. Bindra Institute" },
  implantRoom2: { src: c("implant-room-2"), alt: "Implant suite with dental chair and overhead light" },
  implantSign: { src: c("implantologist-sign"), alt: "Implantologist Dr. Bindra sign in the treatment room" },
  facial: { src: c("cosmetology-room"), alt: "Cosmetology treatment room with aesthetic bed and ring light" },
  cosmetologyBed: { src: c("cosmetology-bed"), alt: "Aesthetic treatment bed in the cosmetology wing" },
  cosmetologyTeam: { src: c("cosmetology-team"), alt: "Dr. Sukhmani Bindra and the clinical team in the cosmetology wing" },
  drSukhmaniMediFacial: { src: c("dr-sukhmani-medifacial"), alt: "Dr. Sukhmani Bindra presenting Exoluxe Exosome MediFacial and Etrelume Mesofacial treatments" },
  frontReception: { src: c("front-reception"), alt: "Main reception desk at Dr. Bindra Dental Care Centre with backlit gold logo" },
  reception: { src: c("reception"), alt: "Cosmetology consultation corner with the clinic logo and skincare shelves" },
  consultation: { src: c("consultation"), alt: "Dr. Sukhmani Bindra at the consultation desk" },
  implantModels: { src: c("implant-models"), alt: "3D-printed full-arch dental implant models prepared for treatment planning" },
  // explanatory stock
  checkup: { src: "/images/checkup.jpg", alt: "A dentist gently examining a young boy's teeth" },
  smile: { src: "/images/smile.jpg", alt: "A woman with a natural, confident smile" },
  implant: { src: "/images/implant.jpg", alt: "Illustration of a dental implant and crown seated in the jawbone" },
  rootCanal: { src: "/images/root-canal.jpg", alt: "Dentist pointing to a root canal on a dental X-ray" },
  whitening: { src: "/images/treatments/whitening-shade-guide.jpg", alt: "Dental shade guide used to measure tooth whiteness" },
  aligner: { src: "/images/treatments/clear-aligner.jpg", alt: "A transparent clear aligner tray" },
} as const;

export const videos = {
  hero: { src: "/videos/hero-clinic.mp4", poster: "/videos/hero-clinic-poster.jpg", title: "Tour of Dr. Bindra Dental Care Centre", vertical: false },
  intro: { src: "/videos/brand-intro.mp4", poster: "/videos/brand-intro-poster.jpg", title: "Dr. Bindra Dental Care Centre", vertical: false },
  patient: { src: "/videos/doctor-patient.mp4", poster: "/videos/doctor-patient-poster.jpg", title: "A happy patient after treatment", vertical: true },
  scan3d: { src: "/videos/3d-intraoral-scan.mp4", poster: "/videos/3d-intraoral-scan-poster.jpg", title: "3D digital intraoral scanning", vertical: true },
  implantModels: { src: "/videos/implant-models.mp4", poster: "/videos/implant-models-poster.jpg", title: "3D-printed implant arch models", vertical: false },
} as const;

export const serviceImage: Record<string, keyof typeof images> = Object.fromEntries(services.map((s) => [s.slug, s.image]));

export const imageCredits = [
  { file: "checkup.jpg", author: "Frederick Noronha", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:An_Indian_dentist_at_work.jpg" },
  { file: "smile.jpg", author: "Yosarian", license: "CC BY-SA 2.5", url: "https://commons.wikimedia.org/wiki/File:Indian_woman_smiles.jpg" },
  { file: "implant.jpg", author: "Wikimedia Commons contributor", license: "CC BY-SA", url: "https://commons.wikimedia.org/wiki/File:Dental-implant-illustration.jpg" },
  { file: "treatments/whitening-shade-guide.jpg", author: "Shaimaa Abdellatif", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Shade_guide.jpg" },
  { file: "treatments/clear-aligner.jpg", author: "Smikey Io", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Invisalign_aligner.jpg" },
  { file: "treatments/laser-hair-reduction.jpg", author: "Amaregenmed (Alice Pien, MD)", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Laser-hair-removal-face-ama-regenerative-medicine.jpg" },
  { file: "treatments/acne-scar.jpg", author: "NewAgeAesthetics", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Microdermabrasion_cosmetic_procedure.jpg" },
  { file: "treatments/chemical-peel.jpg", author: "Shixart1985", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Woman_applying_serum_on_her_face_closeup.jpg" },
  { file: "treatments/pigmentation.jpg", author: "Shixart1985", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Woman_applies_skin_cream_at_home_closeup.jpg" },
  { file: "treatments/anti-ageing.jpg", author: "Shixart1985", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Cucumber_slices_placed_beside_a_green_facial_mask_and_a_skincare_applicator_on_a_light_pink_background.jpg" },
  { file: "root-canal.jpg", author: "Dr. Alan Carr (Flickr)", license: "CC BY 2.0", url: "https://www.flickr.com/photo.gne?id=6219931567" },
];

// Clinic photos and videos in /public/images/clinic and /public/videos are the clinic's own.

// ── Booking → WhatsApp ──
export type BookingDetails = { name: string; phone: string; reason?: string; date?: string; window?: string; message?: string };
export const bookingWhatsappLink = (d: BookingDetails) =>
  whatsappLink(
    [
      `Hello ${site.name}, I'd like to book an appointment.`,
      ``,
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      d.reason && `Reason: ${d.reason}`,
      d.date && `Preferred day: ${d.date}`,
      d.window && `Time of day: ${d.window}`,
      d.message && `Note: ${d.message}`,
    ]
      .filter((l) => l !== undefined && l !== "")
      .join("\n"),
  );

// ── Instagram ──
// Verified latest publicly embeddable Reels from both clinic accounts.
// Cover posters are stored locally in /public/images/reels/ (Instagram CDN URLs expire).
export type InstagramReelItem = {
  id: string;
  url: string;
  handle: string;
  profileUrl: string;
  department: "Dental" | "Cosmetology";
  title: string;
  duration: string;
  poster: string;
};

export const cosmetologyInstagram = {
  handle: "dr.cosmetologist_sukhmani",
  url: "https://www.instagram.com/dr.cosmetologist_sukhmani",
};

export const instagramReels: InstagramReelItem[] = [
  {
    id: "Dg0HIwSpfyn",
    url: "https://www.instagram.com/reel/Dg0HIwSpfyn/",
    handle: "dr.cosmetologist_sukhmani",
    profileUrl: cosmetologyInstagram.url,
    department: "Cosmetology",
    title: "HydraFacial Skin Glow Explained",
    duration: "0:45",
    poster: "/images/reels/Dg0HIwSpfyn.jpg",
  },
  {
    id: "DfJQ6zFNqup",
    url: "https://www.instagram.com/reel/DfJQ6zFNqup/",
    handle: "implantologist_drbindra",
    profileUrl: "https://www.instagram.com/implantologist_drbindra",
    department: "Dental",
    title: "3D Digital Implant Planning",
    duration: "0:27",
    poster: "/images/reels/DfJQ6zFNqup.jpg",
  },
  {
    id: "De_IlkbC4-R",
    url: "https://www.instagram.com/reel/De_IlkbC4-R/",
    handle: "dr.cosmetologist_sukhmani",
    profileUrl: cosmetologyInstagram.url,
    department: "Cosmetology",
    title: "Real Skincare Patient Story",
    duration: "0:32",
    poster: "/images/reels/De_IlkbC4-R.jpg",
  },
  {
    id: "DaHX1urNh40",
    url: "https://www.instagram.com/reel/DaHX1urNh40/",
    handle: "implantologist_drbindra",
    profileUrl: "https://www.instagram.com/implantologist_drbindra",
    department: "Dental",
    title: "Digital Scan Implant Lab Work",
    duration: "0:45",
    poster: "/images/reels/DaHX1urNh40.jpg",
  },
  {
    id: "DeYxJmAPWDT",
    url: "https://www.instagram.com/reel/DeYxJmAPWDT/",
    handle: "dr.cosmetologist_sukhmani",
    profileUrl: cosmetologyInstagram.url,
    department: "Cosmetology",
    title: "11 Years & New Clinic Tour",
    duration: "1:24",
    poster: "/images/reels/DeYxJmAPWDT.jpg",
  },
  {
    id: "Det3dpSNTa9",
    url: "https://www.instagram.com/reel/Det3dpSNTa9/",
    handle: "implantologist_drbindra",
    profileUrl: "https://www.instagram.com/implantologist_drbindra",
    department: "Dental",
    title: "Inside Our Clinic & Team",
    duration: "0:21",
    poster: "/images/reels/Det3dpSNTa9.jpg",
  },
];

export const instagram = {
  handle: "implantologist_drbindra",
  url: "https://www.instagram.com/implantologist_drbindra",
  reels: instagramReels.map((r) => r.url),
};

/** Turns any reel/post URL into its embed URL; returns null for anything that isn't an Instagram post. */
export const instagramEmbed = (url: string) => {
  const m = url.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
  if (!m) return null;
  const kind = m[1] === "reels" ? "reel" : m[1];
  return `https://www.instagram.com/${kind}/${m[2]}/embed/`;
};
