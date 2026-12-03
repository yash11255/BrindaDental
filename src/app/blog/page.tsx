import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { images, site } from "@/lib/site";
import { formatBlogDate, getBlogCategories, getBlogPosts } from "@/sanity/queries";
import { urlFor } from "@/sanity/image";

const pageTitle = "Dental & Skin Care Guides";
const pageDescription = `Practical, doctor-reviewed guides on dental implants, root canals, smile designing, oral hygiene, and skin & laser care from ${site.name} in Ambala Cantt.`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    title: `${pageTitle} | ${site.name}`,
    description: pageDescription,
    url: `${site.url}/blog`,
  },
};

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCategory = category?.trim() || undefined;
  const [posts, categories] = await Promise.all([
    getBlogPosts(activeCategory),
    getBlogCategories(),
  ]);

  const url = `${site.url}/blog`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: `${pageTitle} | ${site.name}`,
        description: pageDescription,
      },
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: `${site.name} Blog`,
        description: pageDescription,
        blogPost: posts.map((post) => ({ "@id": `${url}/${post.slug}#article` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="Blog & Guides"
        title="Dental & aesthetic *care* explained clearly."
        text="Straightforward answers on implants, root canals, smile design and skin & laser treatments — written for patients in Ambala Cantt."
        image={images.consultation}
      />

      <section className="section bg-white">
        <div className="container-x">
          {categories.length > 0 && (
            <nav aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
              <Link
                href="/blog"
                className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                  !activeCategory
                    ? "bg-forest text-white"
                    : "border border-line bg-white text-ink hover:border-forest/40 hover:text-forest"
                }`}
              >
                All articles
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/blog?category=${encodeURIComponent(cat.slug)}`}
                  className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                    activeCategory === cat.slug
                      ? "bg-forest text-white"
                      : "border border-line bg-white text-ink hover:border-forest/40 hover:text-forest"
                  }`}
                >
                  {cat.title}
                </Link>
              ))}
            </nav>
          )}

          {posts.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const coverUrl = post.coverImage?.asset
                  ? urlFor(post.coverImage).width(800).height(500).fit("crop").url()
                  : post.coverImage?.url;
                const date = formatBlogDate(post.publishedAt);
                return (
                  <article key={post._id}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(61,15,31,0.35)]"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-blush">
                        {coverUrl ? (
                          <Image
                            src={coverUrl}
                            alt={post.coverImage?.alt || post.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="grid h-full w-full place-items-center bg-blush font-serif text-3xl text-forest/35">
                            Dr. Bindra
                          </div>
                        )}
                        {post.category?.title && (
                          <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">
                            {post.category.title}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-muted">
                          {date && <time dateTime={post.publishedAt}>{date}</time>}
                          {date && post.readingTime && <span aria-hidden>·</span>}
                          {post.readingTime && <span className="num">{post.readingTime} min read</span>}
                        </div>
                        <h2 className="mt-2.5 font-serif text-[1.25rem] font-semibold leading-snug text-ink transition-colors group-hover:text-forest">
                          {post.title}
                        </h2>
                        {post.excerpt && (
                          <p className="mt-2.5 line-clamp-3 flex-1 text-[15px] leading-relaxed text-ink-soft">
                            {post.excerpt}
                          </p>
                        )}
                        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-[14.5px] font-semibold text-forest">
                          Read article <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-stone/60 px-8 py-14 text-center">
              <p className="eyebrow">Coming soon</p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                Patient guides are on the way.
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                Articles published in Sanity Studio will appear here automatically. In the meantime, explore our
                treatment guides or message us with any question.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/services" className="btn-primary">Explore treatments</Link>
                <Link href="/book-appointment" className="btn-outline">Book a consultation</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
