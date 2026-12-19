import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/adminSession";
import { images, serviceHref, services } from "@/lib/site";
import {
  getAllTreatmentMedia,
  isSanityWriteConfigured,
  resolveSubTreatmentImage,
  resolveTreatmentHeroImage,
} from "@/sanity/treatmentMedia";
import TreatmentMediaDashboard, {
  type AdminTreatmentItem,
} from "@/components/admin/TreatmentMediaDashboard";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const session = await verifyAdminSessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
  if (!session) redirect("/admin/login");

  const mediaMap = await getAllTreatmentMedia({ fresh: true });
  const initialTreatments: AdminTreatmentItem[] = services.map((s) => {
    const media = mediaMap[s.slug] ?? null;
    const defaultImg = images[s.image];
    return {
      slug: s.slug,
      name: s.name,
      category: s.category,
      href: serviceHref(s.slug),
      performedBy: s.performedBy,
      defaultImage: { src: defaultImg.src, alt: defaultImg.alt },
      resolvedHero: resolveTreatmentHeroImage(s, media),
      hideDefaultImage: Boolean(media?.hideDefaultImage),
      hasCustomHero: Boolean(media?.heroImage?.url),
      gallery: media?.gallery ?? [],
      subTreatments: (s.subTreatments ?? []).map((sub) => {
        const override = media?.subTreatmentImages?.find((x) => x.name === sub.name);
        return {
          name: sub.name,
          defaultImage: sub.image ?? null,
          resolvedImage: resolveSubTreatmentImage(sub, media),
          hasCustomImage: Boolean(override?.url),
          hidden: Boolean(override?.hidden),
        };
      }),
      updatedAt: media?.updatedAt ?? null,
    };
  });

  return (
    <TreatmentMediaDashboard
      initialTreatments={initialTreatments}
      username={session.username}
      writeConfigured={isSanityWriteConfigured()}
    />
  );
}
