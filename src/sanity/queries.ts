import { cache } from "react";
import { BINDRA_SITE_ID, sanityClient } from "./client";

export type SanityImageField = {
  url?: string;
  alt?: string;
  caption?: string;
  lqip?: string;
  width?: number;
  height?: number;
  asset?: { _ref?: string; _id?: string; url?: string };
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

export type BlogAuthor = {
  name: string;
  role?: string;
  bio?: string;
  credentials?: string[];
  image?: SanityImageField;
};

export type BlogCategory = {
  title: string;
  slug: string;
  description?: string;
  count?: number;
};

export type BlogPost = {
  _id: string;
  slug: string;
  title: string;
  excerpt?: string;
  coverImage?: SanityImageField;
  author?: BlogAuthor;
  category?: BlogCategory;
  publishedAt?: string;
  updatedAt?: string;
  readingTime?: number;
  featured?: boolean;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: string;
    noIndex?: boolean;
  };
  body?: Record<string, unknown>[];
  faqs?: { question: string; answer: string }[];
  references?: { title: string; publisher?: string; url: string }[];
};

const PUBLISHED_FILTER = `_type == "article" && coalesce(siteId, $siteId) == $siteId && status == "published" && defined(slug.current) && (!defined(publishedAt) || publishedAt <= now())`;

const SUMMARY_PROJECTION = `{
  _id,
  "slug": slug.current,
  title,
  excerpt,
  "coverImage": coverImage {
    "url": asset->url,
    "alt": coalesce(alt, ""),
    "lqip": asset->metadata.lqip,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height,
    asset,
    hotspot,
    crop
  },
  "author": author->{
    name,
    role,
    "image": image { "url": asset->url, "alt": coalesce(alt, "") }
  },
  "category": category->{
    title,
    "slug": slug.current,
    description
  },
  publishedAt,
  "updatedAt": coalesce(updatedAt, _updatedAt),
  readingTime,
  featured
}`;

const DETAIL_PROJECTION = `{
  _id,
  "slug": slug.current,
  title,
  excerpt,
  "coverImage": coverImage {
    "url": asset->url,
    "alt": coalesce(alt, ""),
    "lqip": asset->metadata.lqip,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height,
    asset,
    hotspot,
    crop
  },
  "author": author->{
    name,
    role,
    bio,
    credentials,
    "image": image { "url": asset->url, "alt": coalesce(alt, "") }
  },
  "category": category->{
    title,
    "slug": slug.current,
    description
  },
  publishedAt,
  "updatedAt": coalesce(updatedAt, _updatedAt),
  readingTime,
  featured,
  seo {
    metaTitle,
    metaDescription,
    "ogImage": ogImage.asset->url,
    noIndex
  },
  body[] {
    ...,
    "url": coalesce(url, asset->url),
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  },
  faqs[] { question, answer },
  references[] { title, publisher, url }
}`;

export async function getBlogPosts(categorySlug?: string): Promise<BlogPost[]> {
  try {
    const query = categorySlug
      ? `*[${PUBLISHED_FILTER} && category->slug.current == $categorySlug] | order(coalesce(publishedAt, _createdAt) desc)${SUMMARY_PROJECTION}`
      : `*[${PUBLISHED_FILTER}] | order(coalesce(publishedAt, _createdAt) desc)${SUMMARY_PROJECTION}`;

    return await sanityClient.fetch<BlogPost[]>(
      query,
      categorySlug ? { siteId: BINDRA_SITE_ID, categorySlug } : { siteId: BINDRA_SITE_ID },
      { next: { revalidate: 60 } },
    );
  } catch (error) {
    console.error("Failed to fetch Sanity blog posts:", error);
    return [];
  }
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  try {
    const categories = await sanityClient.fetch<BlogCategory[]>(
      `*[_type == "category" && defined(slug.current)] | order(title asc){
        title,
        "slug": slug.current,
        description,
        "count": count(*[${PUBLISHED_FILTER} && category._ref == ^._id])
      }`,
      { siteId: BINDRA_SITE_ID },
      { next: { revalidate: 60 } },
    );
    return categories.filter((c) => (c.count ?? 0) > 0);
  } catch (error) {
    console.error("Failed to fetch Sanity blog categories:", error);
    return [];
  }
}

export const getBlogPost = cache(async (slug: string): Promise<BlogPost | null> => {
  try {
    return await sanityClient.fetch<BlogPost | null>(
      `*[${PUBLISHED_FILTER} && slug.current == $slug][0]${DETAIL_PROJECTION}`,
      { siteId: BINDRA_SITE_ID, slug },
      { next: { revalidate: 60 } },
    );
  } catch (error) {
    console.error("Failed to fetch Sanity blog post:", error);
    return null;
  }
});

export async function getRelatedBlogPosts(slug: string, categorySlug?: string, limit = 3): Promise<BlogPost[]> {
  try {
    const query = categorySlug
      ? `*[${PUBLISHED_FILTER} && slug.current != $slug && category->slug.current == $categorySlug] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit]${SUMMARY_PROJECTION}`
      : `*[${PUBLISHED_FILTER} && slug.current != $slug] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit]${SUMMARY_PROJECTION}`;

    const posts = await sanityClient.fetch<BlogPost[]>(
      query,
      categorySlug
        ? { siteId: BINDRA_SITE_ID, slug, categorySlug, limit }
        : { siteId: BINDRA_SITE_ID, slug, limit },
      { next: { revalidate: 60 } },
    );

    if (posts.length > 0 || !categorySlug) return posts;

    return await sanityClient.fetch<BlogPost[]>(
      `*[${PUBLISHED_FILTER} && slug.current != $slug] | order(coalesce(publishedAt, _createdAt) desc)[0...$limit]${SUMMARY_PROJECTION}`,
      { siteId: BINDRA_SITE_ID, slug, limit },
      { next: { revalidate: 60 } },
    );
  } catch {
    return [];
  }
}

export async function getSitemapBlogPosts(): Promise<{ slug: string; updatedAt?: string }[]> {
  try {
    return await sanityClient.fetch<{ slug: string; updatedAt?: string }[]>(
      `*[${PUBLISHED_FILTER} && seo.noIndex != true] | order(coalesce(publishedAt, _createdAt) desc){
        "slug": slug.current,
        "updatedAt": coalesce(updatedAt, publishedAt, _updatedAt)
      }`,
      { siteId: BINDRA_SITE_ID },
      { next: { revalidate: 3600 } },
    );
  } catch {
    return [];
  }
}

export function formatBlogDate(value?: string): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}
