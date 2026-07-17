import { Clock, NavigationArrow, Truck, HandCoins } from "@phosphor-icons/react/ssr";

const items = [
  { icon: Clock, title: "24/7 Availability", sub: "Day, night & holidays" },
  { icon: NavigationArrow, title: "All Over the UAE", sub: "All 7 emirates covered" },
  { icon: Truck, title: "Every Vehicle", sub: "Cars to light trucks" },
  { icon: HandCoins, title: "Upfront Pricing", sub: "No hidden charges" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-zinc-200 bg-zinc-50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand">
              <Icon size={22} weight="fill" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">{title}</p>
              <p className="text-xs text-zinc-500">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
