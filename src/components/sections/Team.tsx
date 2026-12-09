import Link from "next/link";
import { Monogram } from "@/components/ui";
import { dentistHref, dentists } from "@/lib/site";

/** Two editorial portraits, deliberately staggered so the pair reads as people, not a grid. */
export default function Team() {
  return (
    <section className="section" aria-labelledby="team-h">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="team-h" className="h2 md:col-span-7">The people you&apos;ll actually see.</h2>
          <p className="md:col-span-4 md:col-start-9">Small team, same faces each visit. Qualifications and state dental council registrations are published on every profile.</p>
        </div>
        <div data-reveal-stagger className="mt-8 grid gap-10 md:grid-cols-12 md:gap-8">
          {dentists.map((p, i) => (
            <article key={p.slug} className={i === 0 ? "md:col-span-5" : "md:col-span-5 md:col-start-8"}>
              <Monogram name={p.name} className={i === 0 ? "aspect-[16/10]" : "aspect-[16/10] md:mt-10"} />
              <h3 className="mt-6 font-serif text-2xl text-ink">
                <Link href={dentistHref(p.slug)} className="hover:text-forest hover:underline">
                  {p.name}, {p.qualifications}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-muted">{p.role} · Reg. No. {p.registrationNumber}</p>
              <p className="mt-4 max-w-[40ch] leading-relaxed">{p.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.focus.map((f) => <li key={f} className="rounded-full bg-stone px-3 py-1 text-[13px] text-ink-soft">{f}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <Link href="/dentists" className="link mt-8 inline-block">Full profiles &amp; qualifications</Link>
      </div>
    </section>
  );
}
