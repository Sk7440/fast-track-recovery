import { MapPin, PhoneCall, Clock, EnvelopeSimple } from "@phosphor-icons/react/ssr";
import { site, mapEmbedSrc, mapLinkHref } from "@/lib/site";
import { CallButton, WhatsappButton } from "@/components/cta-buttons";

export function LocationContact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Contact</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Reach us any time, we are open 24/7
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Details */}
          <div className="flex flex-col gap-6">
            <ul className="space-y-5">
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
            </ul>

            <div className="flex flex-col gap-3 sm:flex-row">
              <CallButton size="lg" />
              <WhatsappButton size="lg" />
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 shadow-sm">
            <iframe
              title={`${site.name} location on Google Maps`}
              src={mapEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
