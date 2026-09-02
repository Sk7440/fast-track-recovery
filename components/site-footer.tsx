import Link from "next/link";
import {
  PhoneCall,
  WhatsappLogo,
  MapPin,
  Clock,
  EnvelopeSimple,
  BookOpen,
} from "@phosphor-icons/react/ssr";
import {
  site,
  services,
  locations,
  telHref,
  whatsappHref,
  mapLinkHref,
} from "@/lib/site";
import { posts } from "@/lib/blog";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand + contact */}
          <div className="lg:col-span-1">
            <p className="text-xl font-extrabold tracking-tight text-white">
              FAST TRACK<span className="text-brand"> RECOVERY</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
              24/7 car towing, recovery and roadside assistance across all seven emirates of the UAE.
            </p>
            <div className="mt-5 space-y-3 text-sm">
              <a href={telHref} className="flex items-center gap-2.5 hover:text-white">
                <PhoneCall size={18} weight="fill" className="text-brand" />
                {site.phone.display}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white"
              >
                <WhatsappLogo size={18} weight="fill" className="text-[#22b85a]" />
                WhatsApp
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 hover:text-white">
                <EnvelopeSimple size={18} className="text-zinc-500" />
                {site.email}
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-zinc-400 hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Areas We Cover</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link href={`/locations/${l.slug}`} className="text-zinc-400 hover:text-white">
                    Towing in {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Driver Guides */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Driver Guides</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="text-zinc-400 hover:text-white">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit / hours */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Find Us</h3>
            <a
              href={mapLinkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start gap-2.5 text-sm text-zinc-400 hover:text-white"
            >
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand" />
              <span>{site.address.full}</span>
            </a>
            <p className="mt-4 flex items-start gap-2.5 text-sm text-zinc-400">
              <Clock size={18} className="mt-0.5 shrink-0 text-brand" />
              <span>{site.hours}</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <nav className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/services" className="hover:text-white">Services</Link>
            <Link href="/locations" className="hover:text-white">Areas</Link>
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <a href="/llms.txt" target="_blank" className="hover:text-white">LLMS Info</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
