import Image from "next/image";
import { CallButton, WhatsappButton } from "@/components/cta-buttons";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-16">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1.5 text-sm font-semibold text-brand">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            24/7 Emergency Recovery
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            24/7 Car Towing &amp; Recovery —{" "}
            <span className="text-brand">Dubai, UAE</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">
            Fast, safe car recovery and roadside assistance across all Dubai areas.
            Cars, SUVs, vans and bikes — one call and our nearest flatbed is on the way.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallButton size="lg" />
            <WhatsappButton size="lg" />
          </div>
        </div>

        {/* Visual */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-zinc-900/5 lg:aspect-[5/4]">
            <Image
              src="/images/hero-flatbed-dubai.webp"
              alt="Fast Track Recovery flatbed tow truck loading a car in Dubai"
              fill
              priority
              quality={80}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
