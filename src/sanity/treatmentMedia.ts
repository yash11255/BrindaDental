import "server-only";
import { createClient } from "@sanity/client";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  BINDRA_SITE_ID,
  SANITY_API_VERSION,
  SANITY_DATASET,
  SANITY_PROJECT_ID,
  sanityClient,
} from "./client";
import { images, services, type Service } from "@/lib/site";

export const TREATMENT_MEDIA_TAG = "treatment-media";

export type TreatmentHeroImage = {
  url: string;
  assetId: string;
  alt: string;
  width?: number;
  height?: number;
};

export type TreatmentGalleryPhoto = {
  key: string;
  url: string;
  assetId: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  uploadedAt?: string;
};

export type SubTreatmentMediaOverride = {
  key: string;
  name: string;
  url?: string;
  assetId?: string;
  hidden?: boolean;
};

export type TreatmentMediaRecord = {
  slug: string;
  heroImage: TreatmentHeroImage | null;
  hideDefaultImage: boolean;
  gallery: TreatmentGalleryPhoto[];
  subTreatmentImages: SubTreatmentMediaOverride[];
  updatedAt?: string;
};

export type ResolvedHeroImage = {
  src: string;
  alt: string;
  isCustom: boolean;
  assetId?: string;
};

const VALID_SLUGS = new Set(services.map((s) => s.slug));

export function isValidTreatmentSlug(slug: string): boolean {
  return VALID_SLUGS.has(slug);
}

export function treatmentMediaDocId(slug: string): string {
  return `treatment-media-${slug}`;
}

export function isSanityWriteConfigured(): boolean {
  return Boolean(process.env.SANITY_API_WRITE_TOKEN?.trim());
}

export function getSanityWriteClient() {
  const token = process.env.SANITY_API_WRITE_TOKEN?.trim();
  if (!token) {
    throw new Error("SANITY_API_WRITE_TOKEN is not configured on the server.");
  }
  return createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    token,
    useCdn: false,
  });
}

const PROJECTION = `{
  "slug": slug,
  "hideDefaultImage": coalesce(hideDefaultImage, false),
  "heroImage": select(
    defined(heroImage.asset->url) => {
      "url": heroImage.asset->url,
      "assetId": heroImage.asset->_id,
      "alt": coalesce(heroImage.alt, ""),
      "width": heroImage.asset->metadata.dimensions.width,
      "height": heroImage.asset->metadata.dimensions.height
    },
    null
  ),
  "gallery": coalesce(gallery[defined(image.asset->url)]{
    "key": _key,
    "url": image.asset->url,
    "assetId": image.asset->_id,
    "alt": coalesce(alt, ""),
    "caption": coalesce(caption, ""),
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height,
    uploadedAt
  }, []),
  "subTreatmentImages": coalesce(subTreatmentImages[]{
    "key": _key,
    name,
    "url": image.asset->url,
    "assetId": image.asset->_id,
    "hidden": coalesce(hidden, false)
  }, []),
  "updatedAt": coalesce(updatedAt, _updatedAt)
}`;

export async function getAllTreatmentMedia(opts?: {
  fresh?: boolean;
}): Promise<Record<string, TreatmentMediaRecord>> {
  try {
    const client = opts?.fresh && isSanityWriteConfigured() ? getSanityWriteClient() : sanityClient;
    const rows = await client.fetch<TreatmentMediaRecord[]>(
      `*[_type == "treatmentMedia" && coalesce(siteId, $siteId) == $siteId]${PROJECTION}`,
      { siteId: BINDRA_SITE_ID },
      opts?.fresh
        ? { cache: "no-store" }
        : { next: { revalidate: 60, tags: [TREATMENT_MEDIA_TAG] } },
    );
    const map: Record<string, TreatmentMediaRecord> = {};
    for (const r of rows ?? []) {
      if (r?.slug) map[r.slug] = r;
    }
    return map;
  } catch (err) {
    console.error("Failed to fetch treatment media:", err);
    return {};
  }
}

export async function getTreatmentMedia(
  slug: string,
  opts?: { fresh?: boolean },
): Promise<TreatmentMediaRecord | null> {
  if (!isValidTreatmentSlug(slug)) return null;
  try {
    const client = opts?.fresh && isSanityWriteConfigured() ? getSanityWriteClient() : sanityClient;
    return await client.fetch<TreatmentMediaRecord | null>(
      `*[_type == "treatmentMedia" && _id == $id][0]${PROJECTION}`,
      { id: treatmentMediaDocId(slug) },
      opts?.fresh
        ? { cache: "no-store" }
        : { next: { revalidate: 60, tags: [TREATMENT_MEDIA_TAG] } },
    );
  } catch (err) {
    console.error(`Failed to fetch treatment media for ${slug}:`, err);
    return null;
  }
}

/** Resolves the effective primary/hero image for a treatment (returns null if default was removed and no replacement uploaded). */
export function resolveTreatmentHeroImage(
  service: Service,
  media?: TreatmentMediaRecord | null,
): ResolvedHeroImage | null {
  if (media?.heroImage?.url) {
    return {
      src: media.heroImage.url,
      alt: media.heroImage.alt?.trim() || `${service.name} at Dr. Bindra Dental Care Centre`,
      isCustom: true,
      assetId: media.heroImage.assetId,
    };
  }
  if (media?.hideDefaultImage) {
    return null;
  }
  const fallback = images[service.image];
  return {
    src: fallback.src,
    alt: fallback.alt,
    isCustom: false,
  };
}

/** Resolves the image for a Cosmetology sub-treatment card (supports replace or remove). */
export function resolveSubTreatmentImage(
  sub: { name: string; image?: string },
  media?: TreatmentMediaRecord | null,
): string | null {
  const override = media?.subTreatmentImages?.find((x) => x.name === sub.name);
  if (override?.url) return override.url;
  if (override?.hidden) return null;
  return sub.image ?? null;
}

export async function ensureTreatmentMediaDoc(slug: string) {
  const client = getSanityWriteClient();
  const id = treatmentMediaDocId(slug);
  await client.createIfNotExists({
    _id: id,
    _type: "treatmentMedia",
    siteId: BINDRA_SITE_ID,
    slug,
    hideDefaultImage: false,
    gallery: [],
    subTreatmentImages: [],
    updatedAt: new Date().toISOString(),
  });
  return id;
}

export async function uploadTreatmentAsset(
  buffer: Buffer,
  filename: string,
  contentType: string,
): Promise<{ _id: string; url: string }> {
  const client = getSanityWriteClient();
  const asset = await client.assets.upload("image", buffer, {
    filename,
    contentType,
  });
  return { _id: asset._id, url: asset.url };
}

export async function tryDeleteSanityAsset(assetId?: string | null) {
  if (!assetId) return;
  try {
    const client = getSanityWriteClient();
    await client.delete(assetId);
  } catch {
    // Asset may still be referenced elsewhere; safe to ignore.
  }
}

export function revalidateTreatmentRoutes(slug?: string) {
  revalidateTag(TREATMENT_MEDIA_TAG);
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/cosmetology");
  if (slug && slug !== "facial-aesthetics") {
    revalidatePath(`/services/${slug}`);
  }
}
