import { PhoneCall, NavigationArrow, SealCheck } from "@phosphor-icons/react/ssr";

const steps = [
  {
    icon: PhoneCall,
    title: "Call or WhatsApp us",
    body: "Tell us your location and what happened. We pick up 24/7.",
  },
  {
    icon: NavigationArrow,
    title: "We dispatch the nearest truck",
    body: "The closest driver heads straight to you with the right equipment.",
  },
  {
    icon: SealCheck,
    title: "Back on the road",
    body: "We recover your vehicle safely and get you moving again.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-zinc-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Help in three simple steps
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            No apps, no waiting on hold. Just one call and we take it from there.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm"
            >
              <span className="absolute -right-2 top-2 text-7xl font-black text-brand/10">
                {i + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white">
                <Icon size={26} weight="fill" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
