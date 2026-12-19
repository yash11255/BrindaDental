import crypto from "crypto";
import { NextResponse } from "next/server";
import { getService } from "@/lib/site";
import {
  ensureTreatmentMediaDoc,
  getSanityWriteClient,
  getTreatmentMedia,
  isSanityWriteConfigured,
  isValidTreatmentSlug,
  revalidateTreatmentRoutes,
  tryDeleteSanityAsset,
  uploadTreatmentAsset,
} from "@/sanity/treatmentMedia";

export const runtime = "nodejs";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp", "image/avif"]);
const MAX_BYTES = 10 * 1024 * 1024; // 10 MB safety ceiling (client compresses large images before upload)

export async function POST(
  req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!isValidTreatmentSlug(slug)) {
    return NextResponse.json({ error: "Unknown treatment slug." }, { status: 404 });
  }
  if (!isSanityWriteConfigured()) {
    return NextResponse.json(
      { error: "SANITY_API_WRITE_TOKEN is not configured on the server." },
      { status: 503 },
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid multipart form upload." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image file provided." }, { status: 400 });
  }

  const mime = (file.type || "").toLowerCase();
  if (!ALLOWED_TYPES.has(mime)) {
    return NextResponse.json(
      { error: "Unsupported image type. Please upload JPG, PNG, WebP, or AVIF." },
      { status: 400 },
    );
  }
  if (file.size === 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Image must be between 1 byte and 10 MB." },
      { status: 400 },
    );
  }

  const target = String(form.get("target") || "gallery");
  const service = getService(slug)!;
  const alt = String(form.get("alt") || "").trim().slice(0, 180) || `${service.name} at Dr. Bindra Dental Care Centre`;
  const caption = String(form.get("caption") || "").trim().slice(0, 220);
  const subTreatmentName = String(form.get("subTreatmentName") || "").trim();

  if (target !== "hero" && target !== "gallery" && target !== "subTreatment") {
    return NextResponse.json({ error: "Invalid upload target." }, { status: 400 });
  }

  if (target === "subTreatment") {
    const validSub = (service.subTreatments ?? []).some((x) => x.name === subTreatmentName);
    if (!validSub) {
      return NextResponse.json({ error: "Unknown sub-treatment name." }, { status: 400 });
    }
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const safeName = (file.name || `${slug}.webp`).replace(/[^a-zA-Z0-9._-]/g, "-");
    const asset = await uploadTreatmentAsset(buffer, safeName, mime);
    const docId = await ensureTreatmentMediaDoc(slug);
    const current = await getTreatmentMedia(slug, { fresh: true });
    const client = getSanityWriteClient();
    const now = new Date().toISOString();

    if (target === "hero") {
      const previousAssetId = current?.heroImage?.assetId;
      await client
        .patch(docId)
        .set({
          heroImage: {
            _type: "image",
            asset: { _type: "reference", _ref: asset._id },
            alt,
          },
          hideDefaultImage: false,
          updatedAt: now,
        })
        .commit();

      if (previousAssetId && previousAssetId !== asset._id) {
        const stillInGallery = (current?.gallery ?? []).some((g) => g.assetId === previousAssetId);
        if (!stillInGallery) await tryDeleteSanityAsset(previousAssetId);
      }
    } else if (target === "gallery") {
      const itemKey = crypto.randomBytes(6).toString("hex");
      await client
        .patch(docId)
        .setIfMissing({ gallery: [] })
        .append("gallery", [
          {
            _key: itemKey,
            _type: "treatmentGalleryItem",
            image: {
              _type: "image",
              asset: { _type: "reference", _ref: asset._id },
            },
            alt,
            caption,
            uploadedAt: now,
          },
        ])
        .set({ updatedAt: now })
        .commit();
    } else if (target === "subTreatment") {
      const existingSubs = current?.subTreatmentImages ?? [];
      const prevSub = existingSubs.find((x) => x.name === subTreatmentName);
      const nextSubs = [
        ...existingSubs
          .filter((x) => x.name !== subTreatmentName)
          .map((x) => ({
            _key: x.key,
            _type: "subTreatmentMediaItem",
            name: x.name,
            hidden: Boolean(x.hidden),
            ...(x.assetId
              ? { image: { _type: "image", asset: { _type: "reference", _ref: x.assetId } } }
              : {}),
          })),
        {
          _key: prevSub?.key || crypto.randomBytes(6).toString("hex"),
          _type: "subTreatmentMediaItem",
          name: subTreatmentName,
          hidden: false,
          image: {
            _type: "image",
            asset: { _type: "reference", _ref: asset._id },
          },
        },
      ];

      await client
        .patch(docId)
        .set({ subTreatmentImages: nextSubs, updatedAt: now })
        .commit();

      if (prevSub?.assetId && prevSub.assetId !== asset._id) {
        await tryDeleteSanityAsset(prevSub.assetId);
      }
    }

    revalidateTreatmentRoutes(slug);
    const updated = await getTreatmentMedia(slug, { fresh: true });
    return NextResponse.json({ ok: true, media: updated });
  } catch (err) {
    console.error("Treatment image upload error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed." },
      { status: 500 },
    );
  }
}
