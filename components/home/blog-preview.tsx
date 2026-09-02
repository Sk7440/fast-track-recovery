import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "@phosphor-icons/react/ssr";
import { posts, formatDate } from "@/lib/blog";

export function BlogPreview() {
  return (
    <section className="bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-brand">
              UAE Driver Guides
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Roadside Advice &amp; Breakdown Tips
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            View all articles
            <ArrowRight size={16} weight="bold" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <article
              key={p.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Link href={`/blog/${p.slug}`} className="relative block aspect-[16/9] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-zinc-500">
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                  <span className="flex items-center gap-1">
                    <Clock size={13} weight="fill" /> {p.readMins} min read
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-ink">
                  <Link href={`/blog/${p.slug}`} className="hover:text-brand">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{p.excerpt}</p>
                <Link
                  href={`/blog/${p.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
                >
                  Read article
                  <ArrowRight size={16} weight="bold" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
