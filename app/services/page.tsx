import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, ShieldCheck, PhoneCall } from "@phosphor-icons/react/ssr";
import { services, site } from "@/lib/site";
import { Breadcrumb } from "@/components/breadcrumb";
import { ServiceIcon } from "@/components/service-icon";
import { CtaPair } from "@/components/cta-buttons";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = {
  title: "Towing & Roadside Services UAE | Fast Track Recovery",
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
            Complete vehicle recovery &amp; roadside services in the UAE
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            From emergency flatbed towing and highway breakdown recovery to on-site battery jump starts, tyre repairs, fuel delivery, and car lockout assistance, Fast Track Recovery provides 24/7 coverage across all seven emirates.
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
                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    View service details
                    <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content Enrichment */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-brand">
                Professional Roadside Standards
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Why UAE Drivers Rely On Fast Track Recovery
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                A sudden car breakdown or flat tyre in extreme UAE temperatures requires an efficient response. We operate a fleet of modern flatbeds and mobile roadside assistance units dispatched immediately upon call.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Damage-free flatbed loading for high-end sports cars and heavy SUVs",
                  "Upfront pricing with no surprise surcharge or hidden emergency fees",
                  "Coverage across Dubai, Abu Dhabi, Sharjah, Ajman, RAK, Fujairah & UAQ",
                  "Direct transport to your preferred garage, home, or dealership",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-zinc-700">
                    <CheckCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-brand" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-8">
              <h3 className="text-xl font-bold text-ink">Need Immediate Towing Assistance?</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Our support team is live 24/7. Call or message us on WhatsApp with your location coordinates, vehicle model, and destination for an immediate response.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={`tel:${site.phone.tel}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  <PhoneCall size={20} weight="fill" />
                  Call {site.phone.display} Now
                </a>
                <a
                  href={`https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-base font-semibold text-zinc-800 transition-colors hover:bg-zinc-100"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
