import type { Metadata } from "next";
import { MapPin, PhoneCall, Clock, EnvelopeSimple } from "@phosphor-icons/react/ssr";
import { site, mapEmbedSrc, mapLinkHref } from "@/lib/site";
import { Breadcrumb } from "@/components/breadcrumb";
import { ContactForm } from "@/components/contact-form";
import { CallButton, WhatsappButton } from "@/components/cta-buttons";

export const metadata: Metadata = {
  title: "Contact Fast Track Recovery | 24/7 Towing UAE",
  description:
    "Contact Fast Track Recovery any time. Call or WhatsApp 052 210 4350 for 24/7 car towing and roadside assistance across Dubai, UAE, or find us at Dubai Festival City.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Contact" }]} />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Reach us any time, we are open 24/7
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            Stuck on the road? The fastest way to reach us is a call or WhatsApp. We answer around
            the clock, every day of the year.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallButton size="lg" />
            <WhatsappButton size="lg" />
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ContactForm />

          <div className="flex flex-col gap-6">
            <ul className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <PhoneCall size={22} weight="fill" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-500">Call or WhatsApp</p>
                  <a href={`tel:${site.phone.tel}`} className="text-lg font-bold text-ink hover:text-brand">
                    {site.phone.display}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <EnvelopeSimple size={22} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-500">Email</p>
                  <a href={`mailto:${site.email}`} className="text-[15px] text-ink hover:text-brand">
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <MapPin size={22} weight="fill" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-500">Location</p>
                  <a
                    href={mapLinkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] leading-relaxed text-ink hover:text-brand"
                  >
                    {site.address.full}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <Clock size={22} weight="fill" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-500">Working hours</p>
                  <p className="text-[15px] text-ink">{site.hours}</p>
                </div>
              </li>
            </ul>

            <div className="overflow-hidden rounded-2xl border border-zinc-200 shadow-sm">
              <iframe
                title={`${site.name} location on Google Maps`}
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[300px] w-full"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
