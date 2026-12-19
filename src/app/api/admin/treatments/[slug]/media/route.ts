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
} from "@/sanity/treatmentMedia";

export const runtime = "nodejs";

type PatchBody =
  | { action: "remove-hero" }
  | { action: "restore-default-hero" }
  | { action: "delete-gallery-item"; key: string }
  | { action: "promote-to-hero"; key: string }
  | { action: "update-gallery-item"; key: string; alt?: string; caption?: string }
  | { action: "reorder-gallery"; keys: string[] }
  | { action: "remove-sub-treatment"; name: string }
  | { action: "restore-sub-treatment"; name: string };

export async function PATCH(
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

  let body: PatchBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  try {
    const docId = await ensureTreatmentMediaDoc(slug);
    const current = await getTreatmentMedia(slug, { fresh: true });
    const client = getSanityWriteClient();
    const now = new Date().toISOString();

    if (body.action === "remove-hero") {
      const oldAssetId = current?.heroImage?.assetId;
      await client
        .patch(docId)
        .unset(["heroImage"])
        .set({ hideDefaultImage: true, updatedAt: now })
        .commit();

      if (oldAssetId) {
        const usedInGallery = (current?.gallery ?? []).some((g) => g.assetId === oldAssetId);
        if (!usedInGallery) await tryDeleteSanityAsset(oldAssetId);
      }
    } else if (body.action === "restore-default-hero") {
      const oldAssetId = current?.heroImage?.assetId;
      await client
        .patch(docId)
        .unset(["heroImage"])
        .set({ hideDefaultImage: false, updatedAt: now })
        .commit();

      if (oldAssetId) {
        const usedInGallery = (current?.gallery ?? []).some((g) => g.assetId === oldAssetId);
        if (!usedInGallery) await tryDeleteSanityAsset(oldAssetId);
      }
    } else if (body.action === "delete-gallery-item") {
      const target = (current?.gallery ?? []).find((g) => g.key === body.key);
      if (!target) {
        return NextResponse.json({ error: "Gallery photo not found." }, { status: 404 });
      }
      await client
        .patch(docId)
        .unset([`gallery[_key=="${body.key}"]`])
        .set({ updatedAt: now })
        .commit();

      if (target.assetId && current?.heroImage?.assetId !== target.assetId) {
        await tryDeleteSanityAsset(target.assetId);
      }
    } else if (body.action === "promote-to-hero") {
      const target = (current?.gallery ?? []).find((g) => g.key === body.key);
      if (!target) {
        return NextResponse.json({ error: "Gallery photo not found." }, { status: 404 });
      }
      const oldHeroAsset = current?.heroImage?.assetId;
      await client
        .patch(docId)
        .set({
          heroImage: {
            _type: "image",
            asset: { _type: "reference", _ref: target.assetId },
            alt: target.alt || target.caption || `${getService(slug)?.name || slug} photo`,
          },
          hideDefaultImage: false,
          updatedAt: now,
        })
        .commit();

      if (oldHeroAsset && oldHeroAsset !== target.assetId) {
        const stillInGallery = (current?.gallery ?? []).some((g) => g.assetId === oldHeroAsset);
        if (!stillInGallery) await tryDeleteSanityAsset(oldHeroAsset);
      }
    } else if (body.action === "update-gallery-item") {
      const target = (current?.gallery ?? []).find((g) => g.key === body.key);
      if (!target) {
        return NextResponse.json({ error: "Gallery photo not found." }, { status: 404 });
      }
      const nextGallery = (current?.gallery ?? []).map((g) => ({
        _key: g.key,
        _type: "treatmentGalleryItem",
        image: { _type: "image", asset: { _type: "reference", _ref: g.assetId } },
        alt: g.key === body.key ? String(body.alt ?? g.alt).trim().slice(0, 180) : g.alt,
        caption: g.key === body.key ? String(body.caption ?? g.caption).trim().slice(0, 220) : g.caption,
        uploadedAt: g.uploadedAt || now,
      }));
      await client.patch(docId).set({ gallery: nextGallery, updatedAt: now }).commit();
    } else if (body.action === "reorder-gallery") {
      const currentGallery = current?.gallery ?? [];
      const byKey = new Map(currentGallery.map((g) => [g.key, g]));
      const ordered = body.keys
        .map((k) => byKey.get(k))
        .filter((x): x is NonNullable<typeof x> => Boolean(x));
      // Append any remaining items defensively
      for (const item of currentGallery) {
        if (!body.keys.includes(item.key)) ordered.push(item);
      }
      await client
        .patch(docId)
        .set({
          gallery: ordered.map((g) => ({
            _key: g.key,
            _type: "treatmentGalleryItem",
            image: { _type: "image", asset: { _type: "reference", _ref: g.assetId } },
            alt: g.alt,
            caption: g.caption,
            uploadedAt: g.uploadedAt || now,
          })),
          updatedAt: now,
        })
        .commit();
    } else if (body.action === "remove-sub-treatment" || body.action === "restore-sub-treatment") {
      const service = getService(slug)!;
      const validSub = (service.subTreatments ?? []).some((x) => x.name === body.name);
      if (!validSub) {
        return NextResponse.json({ error: "Unknown sub-treatment name." }, { status: 400 });
      }
      const existingSubs = current?.subTreatmentImages ?? [];
      const prevSub = existingSubs.find((x) => x.name === body.name);
      const others = existingSubs
        .filter((x) => x.name !== body.name)
        .map((x) => ({
          _key: x.key,
          _type: "subTreatmentMediaItem",
          name: x.name,
          hidden: Boolean(x.hidden),
          ...(x.assetId
            ? { image: { _type: "image", asset: { _type: "reference", _ref: x.assetId } } }
            : {}),
        }));

      const nextSubs =
        body.action === "remove-sub-treatment"
          ? [
              ...others,
              {
                _key: prevSub?.key || crypto.randomBytes(6).toString("hex"),
                _type: "subTreatmentMediaItem",
                name: body.name,
                hidden: true,
              },
            ]
          : others;

      await client
        .patch(docId)
        .set({ subTreatmentImages: nextSubs, updatedAt: now })
        .commit();

      if (prevSub?.assetId) {
        await tryDeleteSanityAsset(prevSub.assetId);
      }
    } else {
      return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
    }

    revalidateTreatmentRoutes(slug);
    const updated = await getTreatmentMedia(slug, { fresh: true });
    return NextResponse.json({ ok: true, media: updated });
  } catch (err) {
    console.error("Treatment media patch error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed." },
      { status: 500 },
    );
  }
}
