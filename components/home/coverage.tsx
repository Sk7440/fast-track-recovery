import Image from "next/image";
import Link from "next/link";
import { MapPin } from "@phosphor-icons/react/ssr";
import { locations } from "@/lib/site";

export function Coverage() {
  return (
    <section id="coverage" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className="relative order-last aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-zinc-900/5 lg:order-first">
          <Image
            src="/images/flatbed-roadside.webp"
            alt="Fast Track Recovery flatbed truck loading a car on a Dubai road"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            We cover all areas across Dubai
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Wherever you break down in Dubai, help is close by. With our central dispatch at Dubai Festival City, we reach every neighborhood and highway quickly. Tap an area to see towing and recovery near you.
          </p>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {locations.map((l) => (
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
      </div>
    </section>
  );
}
