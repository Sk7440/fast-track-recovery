import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "@phosphor-icons/react/ssr";
import { locations } from "@/lib/site";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaPair } from "@/components/cta-buttons";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = {
  title: "Areas We Cover | Car Towing Across the UAE",
  description:
    "Fast Track Recovery covers all seven emirates: Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain. 24/7 towing near you.",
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
            We cover all seven emirates
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            Wherever you break down in the UAE, help is close by. Choose your emirate to see towing
            and recovery near you.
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
                <div className="flex items-center justify-between p-5">
                  <span className="text-sm text-zinc-600">24/7 towing &amp; recovery</span>
                  <ArrowRight
                    size={18}
                    weight="bold"
                    className="text-brand transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
