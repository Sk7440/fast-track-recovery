import { Timer, NavigationArrow, HandCoins, Truck, ShieldCheck } from "@phosphor-icons/react/ssr";
import { CallButton } from "@/components/cta-buttons";

const reasons = [
  {
    icon: Timer,
    title: "Rapid response, any hour",
    body: "Broken down at 3am? Our dispatch runs 24/7 and sends the nearest truck to you fast.",
  },
  {
    icon: NavigationArrow,
    title: "Complete Dubai coverage",
    body: "From Downtown and Dubai Marina to Deira, JVC, and Sheikh Zayed Road, we reach you wherever you are stranded in Dubai.",
  },
  {
    icon: Truck,
    title: "Every kind of vehicle",
    body: "Cars, SUVs, vans, motorbikes and light trucks, moved safely on a modern flatbed.",
  },
  {
    icon: HandCoins,
    title: "Fair, upfront pricing",
    body: "You know the price before we start. No surprises, no inflated emergency fees.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="scroll-mt-20 bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1.5 text-sm font-semibold text-brand">
            <ShieldCheck size={16} weight="fill" />
            Why Fast Track Recovery
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            The team Dubai drivers actually rely on
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            When your car lets you down, you need someone dependable, quick and honest. That is
            exactly what we built Fast Track Recovery to be.
          </p>
          <div className="mt-7">
            <CallButton size="lg" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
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
  );
}
