import type { MetadataRoute } from "next";
import { dentistHref, dentists, serviceHref, services, site } from "@/lib/site";
import { getSitemapBlogPosts } from "@/sanity/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    "",
    "/about",
    "/dentists",
    ...dentists.map((d) => dentistHref(d.slug)),
    "/services",
    "/blog",
    "/gallery",
    "/faqs",
    "/contact",
    "/book-appointment",
    "/cosmetology",
    "/privacy-policy",
    "/terms",
    "/medical-disclaimer",
    "/cookie-policy",
    "/appointment-policy",
    "/accessibility",
  ];

  const blogPosts = await getSitemapBlogPosts();

  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() })),
    ...services
      .filter((s) => s.slug !== "facial-aesthetics")
      .map((s) => ({ url: `${site.url}${serviceHref(s.slug)}`, lastModified: new Date() })),
    ...blogPosts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.updatedAt ? new Date(post.updatedAt) : new Date(),
    })),
  ];
}
