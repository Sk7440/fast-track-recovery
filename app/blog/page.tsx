import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "@phosphor-icons/react/ssr";
import { posts, formatDate } from "@/lib/blog";
import { Breadcrumb } from "@/components/breadcrumb";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = {
  title: "Blog | Car Recovery Tips & Advice for UAE Drivers",
  description:
    "Practical advice for UAE drivers from Fast Track Recovery: what to do in a breakdown, towing costs, battery care in the heat and more.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const sorted = [...posts].sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Blog" }]} />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Tips & advice for UAE drivers
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            Practical guides to help you stay safe on the road and know exactly what to do when
            something goes wrong.
          </p>
        </div>
      </section>

      <section className="bg-zinc-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sorted.map((p) => (
              <article key={p.slug} className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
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
                  <h2 className="mt-3 text-lg font-bold leading-snug text-ink">
                    <Link href={`/blog/${p.slug}`} className="hover:text-brand">
                      {p.title}
                    </Link>
                  </h2>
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

      <FinalCta />
    </>
  );
}
