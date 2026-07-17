import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { services } from "@/lib/site";
import { ServiceIcon } from "@/components/service-icon";

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Our Services</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            One call solves any vehicle problem
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            From a full flatbed recovery to a quick jump start, our team handles it all across the UAE.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const featured = i === 0;
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className={`group flex flex-col rounded-2xl p-6 transition-all ${
                  featured
                    ? "bg-brand text-white shadow-lg shadow-brand/20 hover:bg-brand-dark"
                    : "border border-zinc-200 bg-white hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
                }`}
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    featured ? "bg-white/15 text-white" : "bg-brand-tint text-brand"
                  }`}
                >
                  <ServiceIcon name={s.icon} size={26} weight="fill" />
                </span>
                <h3 className={`mt-5 text-lg font-bold ${featured ? "text-white" : "text-ink"}`}>
                  {s.name}
                </h3>
                <p className={`mt-2 flex-1 text-sm leading-relaxed ${featured ? "text-white/85" : "text-zinc-600"}`}>
                  {s.short}
                </p>
                <span
                  className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${
                    featured ? "text-white" : "text-brand"
                  }`}
                >
                  Learn more
                  <ArrowRight
                    size={16}
                    weight="bold"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
