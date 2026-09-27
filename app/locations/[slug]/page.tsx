import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle } from "@phosphor-icons/react/ssr";
import { locations, getLocation, site } from "@/lib/site";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaPair } from "@/components/cta-buttons";
import { FaqBlock } from "@/components/faq-block";
import { OtherServices } from "@/components/other-services";
import { FinalCta } from "@/components/home/final-cta";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: { canonical: `/locations/${loc.slug}` },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url: `/locations/${loc.slug}`,
      images: [{ url: loc.image }],
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  const others = locations.filter((l) => l.slug !== loc.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Car Towing & Recovery in ${loc.name}`,
    description: loc.metaDescription,
    serviceType: "Car Towing & Recovery",
    url: `${site.url}/locations/${loc.slug}`,
    areaServed: { "@type": "AdministrativeArea", name: loc.name },
    provider: {
      "@type": "AutoRepair",
      "@id": `${site.url}/#business`,
      name: site.name,
      telephone: site.phone.tel,
      url: site.url,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Dubai Festival City Mall, Ground Floor, Al Kheeran",
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
        postalCode: "00000",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Areas", href: "/locations" }, { label: loc.name }]} />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1.5 text-sm font-semibold text-brand">
              <MapPin size={16} weight="fill" />
              Serving {loc.name}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Car Towing &amp; Recovery in <span className="text-brand">{loc.name}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">{loc.intro}</p>
            <div className="mt-8">
              <CtaPair size="lg" />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-zinc-900/5">
            <Image
              src={loc.image}
              alt={`Fast Track Recovery serving ${loc.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Areas covered */}
      <section className="bg-zinc-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Areas we cover in {loc.name}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-zinc-600">
            We reach drivers right across {loc.name}, including these areas and everywhere in between.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {loc.areas.map((a) => (
              <li
                key={a}
                className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4"
              >
                <CheckCircle size={22} weight="fill" className="shrink-0 text-brand" />
                <span className="text-[15px] font-medium text-zinc-700">{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Local recovery guide details */}
      {loc.details && loc.details.length > 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <span className="text-sm font-bold uppercase tracking-wider text-brand">
              Localized Recovery Guide
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              24/7 Car Towing &amp; Breakdown Service in {loc.name}
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-zinc-700">
              {loc.details.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <OtherServices heading={`Our services in ${loc.name}`} bg="zinc" />

      <FaqBlock items={loc.faqs} bg="zinc" />

      {/* Other locations */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            We cover other Dubai areas too
          </h2>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {others.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/locations/${l.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-brand hover:bg-brand-tint hover:text-brand"
                >
                  <MapPin size={16} weight="fill" className="text-brand" />
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
