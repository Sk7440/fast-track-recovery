import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle } from "@phosphor-icons/react/ssr";
import { services, getService } from "@/lib/site";
import { Breadcrumb } from "@/components/breadcrumb";
import { ServiceIcon } from "@/components/service-icon";
import { CtaPair } from "@/components/cta-buttons";
import { FaqBlock } from "@/components/faq-block";
import { OtherServices } from "@/components/other-services";
import { FinalCta } from "@/components/home/final-cta";
import { ServiceJsonLd } from "@/components/structured-data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
      images: [{ url: service.image }],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <ServiceJsonLd
        name={service.name}
        description={service.metaDescription}
        slug={service.slug}
      />

      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: service.name }]} />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-20">
          <div>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-tint text-brand">
              <ServiceIcon name={service.icon} size={30} weight="fill" />
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              {service.name}
            </h1>
            <p className="mt-3 text-lg font-semibold text-brand">24/7 across all of the UAE</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">{service.intro}</p>
            <div className="mt-8">
              <CtaPair size="lg" />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-zinc-900/5">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-zinc-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            What&apos;s included
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-zinc-600">
            Everything you get when you call Fast Track Recovery for {service.name.toLowerCase()}.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {service.included.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-5"
              >
                <CheckCircle size={24} weight="fill" className="mt-0.5 shrink-0 text-brand" />
                <span className="text-[15px] leading-relaxed text-zinc-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqBlock items={service.faqs} bg="white" />
      <OtherServices currentSlug={service.slug} bg="zinc" />
      <FinalCta />
    </>
  );
}
