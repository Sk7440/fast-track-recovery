import { Star, Quotes } from "@phosphor-icons/react/ssr";

const reviews = [
  {
    quote:
      "Flat tyre on Sheikh Zayed Road at night. They arrived quickly and had me moving in no time. Very professional.",
    name: "Omar A.",
    area: "Dubai Marina",
  },
  {
    quote:
      "My SUV wouldn't start outside the office. Quick jump start, fair price, and the driver was really polite.",
    name: "Priya R.",
    area: "Business Bay",
  },
  {
    quote:
      "Called after an accident and they recovered my car safely to the garage. Honest people, would call again.",
    name: "Khalid M.",
    area: "Deira",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-1 text-brand">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} weight="fill" />
            ))}
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Drivers across the UAE trust us
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm"
            >
              <Quotes size={30} weight="fill" className="text-brand/25" />
              <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-zinc-700">
                {r.quote}
              </blockquote>
              <figcaption className="mt-5 border-t border-zinc-100 pt-4">
                <span className="block font-bold text-ink">{r.name}</span>
                <span className="text-sm text-zinc-500">{r.area}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
