import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, ShieldCheck, Clock, Truck } from "@phosphor-icons/react/ssr";
import { locations } from "@/lib/site";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaPair } from "@/components/cta-buttons";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = {
  title: "Car Towing Service Areas in Dubai | Fast Track Recovery",
  description:
    "Fast Track Recovery provides 24/7 car towing and recovery exclusively across Dubai — Downtown, Marina, JBR, Deira, Bur Dubai, Al Barsha, JVC, Palm Jumeirah and all city areas. Fast help near you.",
  alternates: { canonical: "/locations" },
};

export default function LocationsIndexPage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Areas" }]} />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            We cover all Dubai areas — exclusively
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            Fast Track Recovery operates exclusively across Dubai. Whether you break down on Sheikh Zayed Road, in a JVC villa, or on the Palm Jumeirah fronds, our fleet at Dubai Festival City dispatches the nearest flatbed to your GPS location. Select your area below for local coverage details and fast dispatch times.
          </p>
          <div className="mt-8">
            <CtaPair size="lg" />
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((l) => (
              <Link
                key={l.slug}
                href={`/locations/${l.slug}`}
                className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={l.image}
                    alt={`Car towing and recovery in ${l.name}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                  <span className="absolute bottom-4 left-4 flex items-center gap-2 text-lg font-bold text-white">
                    <MapPin size={20} weight="fill" />
                    {l.name}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Areas Covered: {l.areas.slice(0, 3).join(", ")} &amp; more
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-zinc-600">24/7 flatbed &amp; roadside</span>
                    <ArrowRight
                      size={18}
                      weight="bold"
                      className="text-brand transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content Enrichment */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 p-8 shadow-xs">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand">
                <Clock size={28} weight="fill" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-ink">Rapid Dispatch Across Highways &amp; Cities</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Breakdowns on Sheikh Zayed Road (E11), Al Khail Road (E44), and Sheikh Mohammed Bin Zayed Road (E311) require fast response. Our dispatch center at Dubai Festival City monitors Dubai traffic corridors 24/7 to send the nearest recovery truck directly to your GPS location.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-8 shadow-xs">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand">
                <Truck size={28} weight="fill" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-ink">Dubai Area Specialist Transport</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Need to move a disabled car from JVC to a dealership in Al Quoz, or recover a luxury vehicle from Palm Jumeirah to a specialist garage in Business Bay? We handle flatbed towing safely across all Dubai areas with damage-free loading straps and hydraulic lifts.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 p-8 shadow-xs">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand">
                <ShieldCheck size={28} weight="fill" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-ink">All Vehicle Types Handled</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Whether you drive a sedan, heavy SUV, sports vehicle with low ground clearance, commercial van, or motorcycle, our fleet is fully equipped to tow your vehicle safely without bumper or undercarriage scratch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
