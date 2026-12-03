import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";

const linkClass =
  "font-medium text-forest underline decoration-gold/60 underline-offset-4 transition-colors hover:decoration-forest";

function extractYouTubeId(input?: string): string | null {
  if (!input) return null;
  const srcMatch = input.match(/src=["']([^"']+)["']/);
  const source = srcMatch ? srcMatch[1] : input;
  const idMatch = source.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  if (idMatch) return idMatch[1];
  const trimmed = input.trim();
  return /^[\w-]{11}$/.test(trimmed) ? trimmed : null;
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-6 text-[17px] leading-[1.8] text-ink-soft sm:text-[18px]">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="mb-4 mt-12 font-serif text-[1.6rem] font-semibold leading-[1.2] tracking-[-0.015em] text-forest sm:text-[2rem]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-9 font-serif text-[1.25rem] font-semibold leading-[1.25] text-ink sm:text-[1.45rem]">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mb-2.5 mt-7 font-serif text-[1.1rem] font-semibold text-ink">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 rounded-2xl border border-gold/30 bg-blush/70 px-6 py-5 font-serif text-[1.15rem] leading-relaxed text-forest sm:text-[1.3rem]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-7 list-disc space-y-2.5 pl-6 text-[17px] leading-[1.75] text-ink-soft marker:text-gold sm:text-[18px]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-7 list-decimal space-y-2.5 pl-6 text-[17px] leading-[1.75] text-ink-soft marker:font-semibold marker:text-forest sm:text-[18px]">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => <span className="underline underline-offset-4">{children}</span>,
    code: ({ children }) => (
      <code className="rounded bg-stone px-1.5 py-0.5 font-mono text-[0.9em] text-forest">{children}</code>
    ),
    link: ({ children, value }) => {
      const href = String(value?.href || "");
      if (href.startsWith("/") && !href.startsWith("//")) {
        return (
          <Link href={href} className={linkClass}>
            {children}
          </Link>
        );
      }
      if (/^(https?:|mailto:|tel:)/i.test(href)) {
        const isHttp = /^https?:/i.test(href);
        return (
          <a
            href={href}
            target={isHttp ? "_blank" : undefined}
            rel={isHttp ? "noopener noreferrer" : undefined}
            className={linkClass}
          >
            {children}
          </a>
        );
      }
      return <>{children}</>;
    },
  },
  types: {
    image: ({ value }) => {
      const image = value as { url?: string; alt?: string; caption?: string; width?: number; height?: number };
      if (!image.url) return null;
      return (
        <figure className="my-10">
          <div className="overflow-hidden rounded-2xl bg-sand">
            <Image
              src={image.url}
              alt={image.alt || "Article image"}
              width={image.width || 1200}
              height={image.height || 675}
              sizes="(max-width: 820px) 100vw, 760px"
              className="h-auto w-full object-cover"
            />
          </div>
          {image.caption && <figcaption className="mt-3 text-sm text-muted">{image.caption}</figcaption>}
        </figure>
      );
    },
    horizontalRule: () => <hr className="my-10 border-line" />,
    youtube: ({ value }) => {
      const video = value as { url?: string; caption?: string };
      const id = extractYouTubeId(video.url);
      if (!id) return null;
      return (
        <figure className="my-10">
          <div className="aspect-video overflow-hidden rounded-2xl bg-wine-dark">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}`}
              title={video.caption || "Clinic video"}
              loading="lazy"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
          {video.caption && <figcaption className="mt-3 text-sm text-muted">{video.caption}</figcaption>}
        </figure>
      );
    },
    table: ({ value }) => {
      const rows = (value as { rows?: { _key?: string; cells?: string[] }[] }).rows || [];
      if (!rows.length) return null;
      const [head, ...body] = rows;
      return (
        <div className="my-9 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full border-collapse text-left text-[15px]">
            {head?.cells?.length ? (
              <thead>
                <tr className="border-b border-line bg-blush/60 text-forest">
                  {head.cells.map((cell, j) => (
                    <th key={j} scope="col" className="px-4 py-3 font-semibold">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody className="divide-y divide-line">
              {body.map((row, i) => (
                <tr key={row._key || i} className="hover:bg-stone/50">
                  {row.cells?.map((cell, j) => (
                    <td key={j} className="px-4 py-3 text-ink-soft">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  },
};

export function PortableArticle({ value }: { value: Record<string, unknown>[] }) {
  return (
    <PortableText
      value={value as unknown as Parameters<typeof PortableText>[0]["value"]}
      components={components}
    />
  );
}
