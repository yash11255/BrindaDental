import { NextResponse } from "next/server";
import { images, serviceHref, services } from "@/lib/site";
import {
  getAllTreatmentMedia,
  isSanityWriteConfigured,
  resolveSubTreatmentImage,
  resolveTreatmentHeroImage,
} from "@/sanity/treatmentMedia";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const mediaMap = await getAllTreatmentMedia({ fresh: true });

  const treatments = services.map((s) => {
    const media = mediaMap[s.slug] ?? null;
    const resolvedHero = resolveTreatmentHeroImage(s, media);
    const defaultImg = images[s.image];

    return {
      slug: s.slug,
      name: s.name,
      category: s.category,
      href: serviceHref(s.slug),
      performedBy: s.performedBy,
      defaultImage: { src: defaultImg.src, alt: defaultImg.alt },
      resolvedHero,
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

  return NextResponse.json({
    ok: true,
    writeConfigured: isSanityWriteConfigured(),
    treatments,
  });
}
