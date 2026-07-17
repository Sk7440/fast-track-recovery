import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { services } from "@/lib/site";
import { Breadcrumb } from "@/components/breadcrumb";
import { ServiceIcon } from "@/components/service-icon";
import { CtaPair } from "@/components/cta-buttons";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = {
  title: "Our Services | Car Towing & Roadside Assistance in the UAE",
  description:
    "Explore Fast Track Recovery's 24/7 services across the UAE: car towing, roadside assistance, battery jump start, flat tyre, fuel delivery, lockout and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Services" }]} />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            One call solves any vehicle problem
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            From full flatbed recovery to a quick jump start, here is everything Fast Track Recovery
            handles, 24/7 across all seven emirates.
          </p>
          <div className="mt-8">
            <CtaPair size="lg" />
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <ServiceIcon name={s.icon} size={26} weight="fill" />
                </span>
                <h2 className="mt-5 text-xl font-bold text-ink">{s.name}</h2>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-zinc-600">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Learn more
                  <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
