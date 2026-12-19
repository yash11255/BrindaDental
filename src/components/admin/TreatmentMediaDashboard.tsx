"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import type { ResolvedHeroImage, TreatmentGalleryPhoto } from "@/sanity/treatmentMedia";

export type AdminSubTreatmentItem = {
  name: string;
  defaultImage: string | null;
  resolvedImage: string | null;
  hasCustomImage: boolean;
  hidden: boolean;
};

export type AdminTreatmentItem = {
  slug: string;
  name: string;
  category: string;
  href: string;
  performedBy: string;
  defaultImage: { src: string; alt: string };
  resolvedHero: ResolvedHeroImage | null;
  hideDefaultImage: boolean;
  hasCustomHero: boolean;
  gallery: TreatmentGalleryPhoto[];
  subTreatments: AdminSubTreatmentItem[];
  updatedAt: string | null;
};

type ToastState = { kind: "success" | "error"; text: string } | null;

/**
 * Compresses large photos client-side (max 1920px, WebP/JPEG 86% quality) so phone camera shots
 * upload fast and never trip Vercel's 4.5 MB serverless body limit.
 */
async function optimizeImageForUpload(file: File): Promise<File> {
  if (file.size <= 1.8 * 1024 * 1024 && file.type !== "image/png") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const maxDim = 1920;
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const outType = file.type === "image/png" ? "image/webp" : "image/jpeg";
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), outType, 0.86),
    );
    if (!blob || blob.size >= file.size) return file;
    const ext = outType === "image/webp" ? "webp" : "jpg";
    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([blob], `${baseName}.${ext}`, { type: outType });
  } catch {
    return file;
  }
}

export default function TreatmentMediaDashboard({
  initialTreatments,
  username,
  writeConfigured,
}: {
  initialTreatments: AdminTreatmentItem[];
  username: string;
  writeConfigured: boolean;
}) {
  const router = useRouter();
  const [treatments, setTreatments] = useState<AdminTreatmentItem[]>(initialTreatments);
  const [activeSlug, setActiveSlug] = useState<string>(initialTreatments[0]?.slug ?? "dental-implants");
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [captionDraft, setCaptionDraft] = useState("");
  const [editingCaptions, setEditingCaptions] = useState<Record<string, string>>({});
  const [draggingOver, setDraggingOver] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const heroInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const subInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const active = treatments.find((t) => t.slug === activeSlug) ?? treatments[0];

  const notify = useCallback((kind: "success" | "error", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  }, []);

  const refreshTreatments = useCallback(async () => {
    const res = await fetch("/api/admin/treatments", { cache: "no-store" });
    if (res.status === 401) {
      router.replace("/admin/login");
      return;
    }
    const data = await res.json();
    if (res.ok && Array.isArray(data.treatments)) {
      setTreatments(data.treatments);
    }
  }, [router]);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  async function uploadSingleFile(
    slug: string,
    rawFile: File,
    target: "hero" | "gallery" | "subTreatment",
    extra?: { caption?: string; alt?: string; subTreatmentName?: string },
  ) {
    const optimized = await optimizeImageForUpload(rawFile);
    const fd = new FormData();
    fd.append("file", optimized);
    fd.append("target", target);
    if (extra?.caption) fd.append("caption", extra.caption);
    if (extra?.alt) fd.append("alt", extra.alt);
    if (extra?.subTreatmentName) fd.append("subTreatmentName", extra.subTreatmentName);

    const res = await fetch(`/api/admin/treatments/${slug}/upload`, {
      method: "POST",
      body: fd,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || "Image upload failed.");
    }
    return data;
  }

  async function handleHeroUpload(files: FileList | null) {
    if (!files?.length || !active) return;
    setBusyKey("hero-upload");
    try {
      await uploadSingleFile(active.slug, files[0], "hero", {
        alt: `${active.name} at Dr. Bindra Dental Care Centre`,
      });
      await refreshTreatments();
      notify("success", `Updated main cover photo for ${active.name} — live on ${active.href}`);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Could not upload cover photo.");
    } finally {
      setBusyKey(null);
      if (heroInputRef.current) heroInputRef.current.value = "";
    }
  }

  async function handleGalleryUpload(files: FileList | File[] | null) {
    if (!files || !active) return;
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (!list.length) {
      notify("error", "Please pick image files (JPG, PNG, WebP, or AVIF).");
      return;
    }
    setBusyKey("gallery-upload");
    let uploaded = 0;
    try {
      for (let i = 0; i < list.length; i++) {
        setUploadProgress(`Uploading ${i + 1} of ${list.length}…`);
        await uploadSingleFile(active.slug, list[i], "gallery", {
          caption: captionDraft.trim(),
          alt: captionDraft.trim() || `${active.name} treatment photo`,
        });
        uploaded += 1;
      }
      setCaptionDraft("");
      await refreshTreatments();
      notify(
        "success",
        `Uploaded ${uploaded} photo${uploaded === 1 ? "" : "s"} to ${active.name} — live now!`,
      );
    } catch (err) {
      await refreshTreatments();
      notify("error", err instanceof Error ? err.message : "Some photos could not be uploaded.");
    } finally {
      setBusyKey(null);
      setUploadProgress(null);
      if (galleryInputRef.current) galleryInputRef.current.value = "";
    }
  }

  async function handleSubTreatmentUpload(subName: string, files: FileList | null) {
    if (!files?.length || !active) return;
    setBusyKey(`sub-${subName}`);
    try {
      await uploadSingleFile(active.slug, files[0], "subTreatment", {
        subTreatmentName: subName,
        alt: subName,
      });
      await refreshTreatments();
      notify("success", `Updated "${subName}" photo — live on ${active.href}`);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Could not upload sub-treatment photo.");
    } finally {
      setBusyKey(null);
      const input = subInputRefs.current[subName];
      if (input) input.value = "";
    }
  }

  async function patchMedia(
    slug: string,
    payload: Record<string, unknown>,
    busyLabel: string,
    successMessage: string,
  ) {
    setBusyKey(busyLabel);
    try {
      const res = await fetch(`/api/admin/treatments/${slug}/media`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Update failed.");
      await refreshTreatments();
      notify("success", successMessage);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Could not save change.");
    } finally {
      setBusyKey(null);
    }
  }

  async function moveGalleryItem(index: number, delta: -1 | 1) {
    if (!active) return;
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= active.gallery.length) return;
    const keys = active.gallery.map((g) => g.key);
    [keys[index], keys[nextIdx]] = [keys[nextIdx], keys[index]];
    await patchMedia(
      active.slug,
      { action: "reorder-gallery", keys },
      `move-${keys[nextIdx]}`,
      "Updated gallery photo order.",
    );
  }

  const totalUploadedGallery = treatments.reduce((sum, t) => sum + t.gallery.length, 0);
  const totalCustomCovers = treatments.filter((t) => t.hasCustomHero).length;

  return (
    <div className="min-h-screen bg-[#faf7f4] text-ink">
      {/* Top sticky header */}
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="shrink-0">
              <Logo />
            </Link>
            <span className="hidden h-6 w-px bg-line sm:block" aria-hidden />
            <div className="hidden sm:block">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                Treatment Media Manager
              </p>
              <p className="text-[12px] text-muted">
                Signed in as <span className="font-medium text-ink">{username}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href={active?.href || "/services"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-4 py-2 text-xs font-semibold text-ink transition hover:border-forest hover:text-forest"
            >
              View Live Page ↗
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white transition hover:bg-wine-dark"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Live toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md">
          <div
            role="status"
            className={`rounded-2xl border px-4 py-3 text-sm font-medium shadow-xl ${
              toast.kind === "success"
                ? "border-emerald-200 bg-emerald-950 text-white"
                : "border-red-300 bg-red-900 text-white"
            }`}
          >
            {toast.text}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1380px] px-4 py-6 sm:px-6 lg:py-8">
        {!writeConfigured && (
          <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <strong>Server upload token missing:</strong> Add{" "}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 text-xs">SANITY_API_WRITE_TOKEN</code>{" "}
            to your environment variables to enable image uploads and removals.
          </div>
        )}

        {/* Quick stats strip */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-white px-5 py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Treatment Pages</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-forest">{treatments.length}</p>
          </div>
          <div className="rounded-2xl border border-line bg-white px-5 py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Custom Covers Set</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-forest">{totalCustomCovers}</p>
          </div>
          <div className="col-span-2 rounded-2xl border border-line bg-white px-5 py-3.5 sm:col-span-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Uploaded Gallery Photos</p>
            <p className="mt-1 font-serif text-2xl font-semibold text-forest">{totalUploadedGallery}</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Treatment selector sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="rounded-2xl border border-line bg-white p-3">
              <p className="px-2.5 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                Select a Treatment Page
              </p>
              <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                {treatments.map((t) => {
                  const selected = t.slug === active?.slug;
                  return (
                    <li key={t.slug} className="shrink-0 lg:shrink">
                      <button
                        type="button"
                        onClick={() => setActiveSlug(t.slug)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                          selected
                            ? "bg-forest text-white shadow-sm"
                            : "text-ink hover:bg-blush"
                        }`}
                      >
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-stone">
                          {t.resolvedHero?.src ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={t.resolvedHero.src}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="grid h-full w-full place-items-center text-[10px] font-semibold text-muted">
                              None
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[14px] font-semibold leading-tight">
                            {t.name}
                          </p>
                          <p
                            className={`mt-0.5 truncate text-[11px] ${
                              selected ? "text-white/75" : "text-muted"
                            }`}
                          >
                            {t.category} · {t.gallery.length} gallery
                          </p>
                        </div>
                        {(t.hasCustomHero || t.gallery.length > 0 || t.hideDefaultImage) && (
                          <span
                            title="Customized"
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              selected ? "bg-[#f0d8ae]" : "bg-gold"
                            }`}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Active treatment workspace */}
          {active && (
            <main className="space-y-6 lg:col-span-8 xl:col-span-9">
              {/* Active treatment header card */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white p-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    {active.category} · {active.performedBy}
                  </p>
                  <h1 className="mt-1 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                    {active.name}
                  </h1>
                  <p className="mt-1 text-sm text-muted">
                    Images updated here publish automatically to{" "}
                    <Link
                      href={active.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-forest underline underline-offset-4"
                    >
                      {active.href}
                    </Link>
                    {active.slug !== "facial-aesthetics" && " and the treatments catalog"}.
                  </p>
                </div>
                <Link
                  href={active.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline !rounded-xl !px-4 !py-2.5 text-sm"
                >
                  Open Live Treatment Page ↗
                </Link>
              </div>

              {/* Section 1: Primary Hero / Cover Image */}
              <section className="rounded-2xl border border-line bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-ink">
                      1. Main Cover Photo
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      Shown at the top of <strong>{active.name}</strong> and on the homepage &amp; services cards.
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      active.hasCustomHero
                        ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                        : active.hideDefaultImage
                          ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
                          : "bg-blush text-forest ring-1 ring-line"
                    }`}
                  >
                    {active.hasCustomHero
                      ? "Custom Uploaded Photo"
                      : active.hideDefaultImage
                        ? "Existing Photo Removed"
                        : "Built-in Clinic Photo"}
                  </span>
                </div>

                <div className="mt-5 grid items-center gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-stone">
                      {active.resolvedHero?.src ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={active.resolvedHero.src}
                          alt={active.resolvedHero.alt}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                          <p className="text-sm font-semibold text-ink">No cover photo shown</p>
                          <p className="mt-1 text-xs text-muted">
                            Upload a new photo or restore the built-in default.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 sm:col-span-7">
                    <input
                      ref={heroInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="hidden"
                      onChange={(e) => handleHeroUpload(e.target.files)}
                    />
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        disabled={Boolean(busyKey)}
                        onClick={() => heroInputRef.current?.click()}
                        className="btn-primary !rounded-xl !px-5 !py-2.5 text-sm disabled:opacity-50"
                      >
                        {busyKey === "hero-upload"
                          ? "Uploading Cover…"
                          : active.resolvedHero
                            ? "Upload New Cover Photo"
                            : "Upload Cover Photo"}
                      </button>

                      {active.resolvedHero && (
                        <button
                          type="button"
                          disabled={Boolean(busyKey)}
                          onClick={() =>
                            patchMedia(
                              active.slug,
                              { action: "remove-hero" },
                              "remove-hero",
                              `Removed cover photo from ${active.name}.`,
                            )
                          }
                          className="inline-flex items-center rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                        >
                          {busyKey === "remove-hero" ? "Removing…" : "Remove Existing Photo"}
                        </button>
                      )}

                      {(active.hasCustomHero || active.hideDefaultImage) && (
                        <button
                          type="button"
                          disabled={Boolean(busyKey)}
                          onClick={() =>
                            patchMedia(
                              active.slug,
                              { action: "restore-default-hero" },
                              "restore-hero",
                              `Restored built-in default photo for ${active.name}.`,
                            )
                          }
                          className="inline-flex items-center rounded-xl border border-line bg-paper px-4 py-2.5 text-sm font-medium text-ink transition hover:border-forest hover:text-forest disabled:opacity-50"
                        >
                          Restore Default
                        </button>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed text-muted">
                      Supports JPG, PNG, WebP, or AVIF. High-resolution camera photos are automatically optimized for fast loading.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 2: Treatment Gallery Photos */}
              <section className="rounded-2xl border border-line bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-ink">
                      2. Treatment Gallery Photos ({active.gallery.length})
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      Upload multiple case photos, clinic suite images, or equipment photos — they appear automatically in a photo gallery on{" "}
                      <strong>{active.href}</strong>.
                    </p>
                  </div>
                </div>

                {/* Upload Dropzone */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDraggingOver(true);
                  }}
                  onDragLeave={() => setDraggingOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDraggingOver(false);
                    handleGalleryUpload(e.dataTransfer.files);
                  }}
                  className={`mt-5 rounded-2xl border-2 border-dashed p-6 text-center transition ${
                    draggingOver
                      ? "border-forest bg-blush"
                      : "border-line bg-[#fcfaf8] hover:border-forest/50"
                  }`}
                >
                  <input
                    ref={galleryInputRef}
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    className="hidden"
                    onChange={(e) => handleGalleryUpload(e.target.files)}
                  />
                  <div className="mx-auto max-w-md space-y-3">
                    <input
                      type="text"
                      value={captionDraft}
                      onChange={(e) => setCaptionDraft(e.target.value)}
                      placeholder="Optional caption for uploaded photo(s), e.g. Full-arch implant suite"
                      className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-forest"
                    />
                    <button
                      type="button"
                      disabled={Boolean(busyKey)}
                      onClick={() => galleryInputRef.current?.click()}
                      className="btn-primary !rounded-xl !px-6 !py-2.5 text-sm disabled:opacity-50"
                    >
                      {uploadProgress || "Choose Photos to Upload (Single or Multiple)"}
                    </button>
                    <p className="text-xs text-muted">
                      Or drag &amp; drop photos directly into this box
                    </p>
                  </div>
                </div>

                {/* Gallery Grid */}
                {active.gallery.length === 0 ? (
                  <div className="mt-5 rounded-xl border border-line/70 bg-paper px-5 py-8 text-center text-sm text-muted">
                    No gallery photos uploaded for <strong>{active.name}</strong> yet. Upload one above and it will appear automatically on the live page.
                  </div>
                ) : (
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {active.gallery.map((photo, idx) => {
                      const captionValue = editingCaptions[photo.key] ?? photo.caption ?? "";
                      const captionDirty =
                        editingCaptions[photo.key] !== undefined &&
                        editingCaptions[photo.key] !== (photo.caption ?? "");

                      return (
                        <li
                          key={photo.key}
                          className="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper"
                        >
                          <div className="relative aspect-[4/3] bg-stone">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={photo.url}
                              alt={photo.alt || photo.caption || active.name}
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute left-2.5 top-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                              #{idx + 1}
                            </span>
                            <div className="absolute right-2.5 top-2.5 flex gap-1">
                              <button
                                type="button"
                                disabled={idx === 0 || Boolean(busyKey)}
                                onClick={() => moveGalleryItem(idx, -1)}
                                title="Move left"
                                className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-xs font-bold text-ink shadow disabled:opacity-35"
                              >
                                ←
                              </button>
                              <button
                                type="button"
                                disabled={idx === active.gallery.length - 1 || Boolean(busyKey)}
                                onClick={() => moveGalleryItem(idx, 1)}
                                title="Move right"
                                className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-xs font-bold text-ink shadow disabled:opacity-35"
                              >
                                →
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col gap-3 p-3.5">
                            <div className="flex gap-1.5">
                              <input
                                type="text"
                                value={captionValue}
                                onChange={(e) =>
                                  setEditingCaptions((prev) => ({
                                    ...prev,
                                    [photo.key]: e.target.value,
                                  }))
                                }
                                placeholder="Add caption..."
                                className="min-w-0 flex-1 rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs text-ink outline-none focus:border-forest"
                              />
                              {captionDirty && (
                                <button
                                  type="button"
                                  disabled={Boolean(busyKey)}
                                  onClick={() =>
                                    patchMedia(
                                      active.slug,
                                      {
                                        action: "update-gallery-item",
                                        key: photo.key,
                                        caption: captionValue,
                                        alt: captionValue || photo.alt || active.name,
                                      },
                                      `cap-${photo.key}`,
                                      "Saved caption.",
                                    )
                                  }
                                  className="rounded-lg bg-forest px-2.5 py-1.5 text-xs font-semibold text-white"
                                >
                                  Save
                                </button>
                              )}
                            </div>

                            <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                              <button
                                type="button"
                                disabled={Boolean(busyKey)}
                                onClick={() =>
                                  patchMedia(
                                    active.slug,
                                    { action: "promote-to-hero", key: photo.key },
                                    `hero-${photo.key}`,
                                    `Set photo #${idx + 1} as the main cover for ${active.name}.`,
                                  )
                                }
                                className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs font-semibold text-forest transition hover:border-forest disabled:opacity-50"
                              >
                                Set as Main Cover
                              </button>
                              <button
                                type="button"
                                disabled={Boolean(busyKey)}
                                onClick={() =>
                                  patchMedia(
                                    active.slug,
                                    { action: "delete-gallery-item", key: photo.key },
                                    `del-${photo.key}`,
                                    `Removed photo from ${active.name}.`,
                                  )
                                }
                                className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                              >
                                {busyKey === `del-${photo.key}` ? "Removing…" : "Remove"}
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>

              {/* Section 3: Cosmetology Sub-Treatment Cards (when Cosmetology is selected) */}
              {active.subTreatments.length > 0 && (
                <section className="rounded-2xl border border-line bg-white p-6">
                  <h2 className="font-serif text-xl font-semibold text-ink">
                    3. Individual Skin &amp; Laser Treatment Cards
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Replace or remove the card photo for each individual treatment displayed on <strong>/cosmetology</strong>.
                  </p>
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {active.subTreatments.map((sub) => (
                      <li
                        key={sub.name}
                        className="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper"
                      >
                        <div className="relative aspect-[16/10] bg-stone">
                          {sub.resolvedImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={sub.resolvedImage}
                              alt={sub.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="grid h-full place-items-center p-4 text-center text-xs text-muted">
                              Image removed
                            </div>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col gap-3 p-4">
                          <p className="font-serif text-base font-semibold text-forest">{sub.name}</p>
                          <input
                            ref={(el) => {
                              subInputRefs.current[sub.name] = el;
                            }}
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/avif"
                            className="hidden"
                            onChange={(e) => handleSubTreatmentUpload(sub.name, e.target.files)}
                          />
                          <div className="mt-auto flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              disabled={Boolean(busyKey)}
                              onClick={() => subInputRefs.current[sub.name]?.click()}
                              className="rounded-lg bg-forest px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-wine-dark disabled:opacity-50"
                            >
                              {busyKey === `sub-${sub.name}` ? "Uploading…" : "Upload"}
                            </button>
                            {sub.resolvedImage && (
                              <button
                                type="button"
                                disabled={Boolean(busyKey)}
                                onClick={() =>
                                  patchMedia(
                                    active.slug,
                                    { action: "remove-sub-treatment", name: sub.name },
                                    `rmsub-${sub.name}`,
                                    `Removed "${sub.name}" card photo.`,
                                  )
                                }
                                className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                              >
                                Remove
                              </button>
                            )}
                            {(sub.hasCustomImage || sub.hidden) && (
                              <button
                                type="button"
                                disabled={Boolean(busyKey)}
                                onClick={() =>
                                  patchMedia(
                                    active.slug,
                                    { action: "restore-sub-treatment", name: sub.name },
                                    `rssub-${sub.name}`,
                                    `Restored default photo for "${sub.name}".`,
                                  )
                                }
                                className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs font-medium text-ink"
                              >
                                Default
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </main>
          )}
        </div>
      </div>
    </div>
  );
}
