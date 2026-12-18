import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableArticle } from "@/components/blog/PortableArticle";
import BlogLeadPopup from "@/components/blog/BlogLeadPopup";
import { CtaBand, Faq } from "@/components/ui";
import { site } from "@/lib/site";
import { CLINIC_ID, dentistSchemaId, matchDentistByName } from "@/lib/schema";
import { urlFor } from "@/sanity/image";
import { formatBlogDate, getBlogPost, getRelatedBlogPosts } from "@/sanity/queries";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const title = post.seo?.metaTitle || post.title;
  const description = post.seo?.metaDescription || post.excerpt || post.title;
  const image = post.seo?.ogImage || post.coverImage?.url;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    robots: post.seo?.noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      title,
      description,
      url: `${site.url}/blog/${slug}`,
      siteName: site.name,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author?.name || site.name],
      ...(image ? { images: [{ url: image, alt: post.coverImage?.alt || post.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const related = await getRelatedBlogPosts(slug, post.category?.slug, 3);
  const url = `${site.url}/blog/${slug}`;
  const authorName = post.author?.name || site.name;
  const description = post.seo?.metaDescription || post.excerpt || post.title;
  const publishedDate = formatBlogDate(post.publishedAt);
  const coverUrl = post.coverImage?.asset
    ? urlFor(post.coverImage).width(1400).height(788).fit("crop").url()
    : post.coverImage?.url;

  const matchedDoctor = matchDentistByName(post.author?.name);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: post.title,
        description,
        mainEntity: { "@id": `${url}#article` },
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        url,
        headline: post.title,
        description,
        inLanguage: "en-IN",
        isAccessibleForFree: true,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        author: matchedDoctor
          ? { "@id": dentistSchemaId(matchedDoctor.slug) }
          : { "@type": "Person", name: authorName },
        publisher: { "@id": CLINIC_ID },
        ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
        ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
        ...(post.readingTime ? { timeRequired: `PT${post.readingTime}M` } : {}),
        ...(coverUrl
          ? { image: { "@type": "ImageObject", url: coverUrl, caption: post.coverImage?.alt || post.title } }
          : {}),
        ...(post.references?.length
          ? { citation: post.references.map((r) => r.url).filter(Boolean) }
          : {}),
      },
      ...(post.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: post.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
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

      <header className="border-b border-line bg-blush py-12 md:py-16">
        <div className="container-x">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
              <Link href="/" className="link-draw">Home</Link>
              <span aria-hidden className="mx-1.5 text-gold">/</span>
              <Link href="/blog" className="link-draw">Blog</Link>
              {post.category?.title && (
                <>
                  <span aria-hidden className="mx-1.5 text-gold">/</span>
                  <span>{post.category.title}</span>
                </>
              )}
            </nav>

            <h1 className="mt-5 text-balance font-serif text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] text-forest sm:text-[2.75rem] lg:text-[3.15rem]">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.7] text-ink-soft sm:text-[18.5px]">
                {post.excerpt}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] text-ink-soft">
              <span className="font-semibold text-ink">By {authorName}</span>
              {post.author?.role && <span className="text-muted">({post.author.role})</span>}
              {publishedDate && (
                <>
                  <span aria-hidden className="text-gold">·</span>
                  <time dateTime={post.publishedAt}>{publishedDate}</time>
                </>
              )}
              {post.readingTime && (
                <>
                  <span aria-hidden className="text-gold">·</span>
                  <span className="num">{post.readingTime} min read</span>
                </>
              )}
            </div>

            {coverUrl && (
              <div className="relative mt-9 aspect-[16/9] overflow-hidden rounded-2xl bg-sand shadow-[0_24px_60px_-28px_rgba(61,15,31,0.4)]">
                <Image
                  src={coverUrl}
                  alt={post.coverImage?.alt || post.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </header>

      <article className="section bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-[740px]">
            {post.body?.length ? (
              <PortableArticle value={post.body} />
            ) : (
              <p className="text-muted">Article content is being prepared.</p>
            )}

            {post.faqs?.length ? (
              <section className="mt-14 border-t border-line pt-12">
                <h2 className="mb-6 font-serif text-[1.6rem] font-semibold text-forest sm:text-[2rem]">
                  Frequently asked questions
                </h2>
                <Faq items={post.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
              </section>
            ) : null}

            {post.references?.length ? (
              <section className="mt-14 border-t border-line pt-10">
                <h2 className="font-serif text-[1.35rem] font-semibold text-forest">
                  Clinical references
                </h2>
                <ol className="mt-4 list-decimal space-y-2.5 pl-6 text-[15px] leading-relaxed text-ink-soft">
                  {post.references.map((ref) => (
                    <li key={ref.url}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link font-medium"
                      >
                        {ref.title}
                      </a>
                      {ref.publisher ? <span className="text-muted"> — {ref.publisher}</span> : null}
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {post.author && (post.author.bio || post.author.credentials?.length) ? (
              <aside className="mt-14 flex flex-col gap-4 rounded-2xl border border-line bg-stone/60 p-6 sm:flex-row sm:items-start">
                {post.author.image?.url && (
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-gold/50">
                    <Image
                      src={post.author.image.url}
                      alt={post.author.image.alt || post.author.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="font-serif text-lg font-semibold text-forest">{post.author.name}</p>
                  {post.author.role && <p className="text-sm text-muted">{post.author.role}</p>}
                  {post.author.bio && (
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">{post.author.bio}</p>
                  )}
                  {post.author.credentials?.length ? (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {post.author.credentials.map((cred) => (
                        <li
                          key={cred}
                          className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink ring-1 ring-line"
                        >
                          {cred}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </aside>
            ) : null}

            <div className="mt-12 border-t border-line pt-8">
              <Link href="/blog" className="link-draw text-[15px] font-semibold text-forest">
                ← Back to all articles
              </Link>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section border-t border-line bg-stone">
          <div className="container-x">
            <h2 className="h2">More from the blog</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => {
                const thumbUrl = item.coverImage?.asset
                  ? urlFor(item.coverImage).width(640).height(400).fit("crop").url()
                  : item.coverImage?.url;
                return (
                  <Link
                    key={item._id}
                    href={`/blog/${item.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-24px_rgba(61,15,31,0.3)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-blush">
                      {thumbUrl ? (
                        <Image
                          src={thumbUrl}
                          alt={item.coverImage?.alt || item.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="grid h-full w-full place-items-center font-serif text-2xl text-forest/35">
                          Dr. Bindra
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-serif text-lg font-semibold leading-snug text-ink group-hover:text-forest">
                        {item.title}
                      </h3>
                      {item.excerpt && (
                        <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-soft">{item.excerpt}</p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
      <BlogLeadPopup postTitle={post.title} />
    </>
  );
}
