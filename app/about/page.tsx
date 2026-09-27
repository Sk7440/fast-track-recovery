import type { Metadata } from "next";
import Image from "next/image";
import { Clock, NavigationArrow, Truck, HandCoins } from "@phosphor-icons/react/ssr";
import { site } from "@/lib/site";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaPair } from "@/components/cta-buttons";
import { OtherServices } from "@/components/other-services";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = {
  title: "About Fast Track Recovery | 24/7 UAE Car Towing",
  description:
    "Fast Track Recovery is a Dubai-based car towing and roadside assistance company. Learn about our 24/7 team, our coverage across Dubai and why drivers trust us.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Clock, title: "Always available", body: "We answer and dispatch 24 hours a day, every day of the year." },
  { icon: NavigationArrow, title: "Dubai-wide reach", body: "Every Dubai area covered, from city roads and highways to villa communities and Palm Jumeirah." },
  { icon: Truck, title: "Every vehicle", body: "Cars, SUVs, vans, bikes and light trucks handled with care." },
  { icon: HandCoins, title: "Honest pricing", body: "Clear prices agreed upfront, with no emergency mark-ups." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "About" }]} />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-20">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Your trusted vehicle partner in the UAE
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">
              Fast Track Recovery is a UAE-based car towing and roadside assistance company. We help
              drivers get back on the road quickly and safely, with professional service and fair
              pricing, day or night.
            </p>
            <div className="mt-8">
              <CtaPair size="lg" />
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-zinc-900/5">
            <Image
              src="/images/hero-flatbed-dubai.webp"
              alt="Fast Track Recovery flatbed tow truck in Dubai"
              fill
              priority
              quality={80}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-bottom"
            />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-zinc-50 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Built for drivers who need help now
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-zinc-600">
            <p>
              A breakdown is stressful, and waiting hours for help makes it worse. We built Fast
              Track Recovery to be the team you can count on the moment something goes wrong, from a
              dead battery in a car park to a full recovery on a busy motorway.
            </p>
            <p>
              We provide fast and reliable 24/7 recovery for cars, SUVs, vans and light trucks.
              Alongside towing, we offer battery jump start, tyre change, fuel delivery, lockout
              help and complete garage services through our trusted network.
            </p>
            <p className="font-semibold text-ink">{site.slogan}.</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            What we stand for
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-zinc-200 bg-white p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <Icon size={26} weight="fill" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OtherServices heading="What we do" bg="zinc" />
      <FinalCta />
    </>
  );
}
