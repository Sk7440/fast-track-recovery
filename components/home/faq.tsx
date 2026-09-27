import { CaretDown } from "@phosphor-icons/react/ssr";
import { FaqJsonLd } from "@/components/structured-data";

const faqs = [
  {
    q: "Where do you provide your car recovery services?",
    a: "We provide 24/7 car towing, recovery, and roadside assistance exclusively across Dubai. Dispatched from our central hub at Dubai Festival City, we cover every district and highway in the emirate.",
  },
  {
    q: "Do you provide services in other emirates like Abu Dhabi or Sharjah?",
    a: "No. Our recovery fleet and roadside teams operate exclusively within Dubai to guarantee the fastest response times and dedicated local coverage.",
  },
  {
    q: "What is the phone number for car recovery in Dubai?",
    a: "Call or WhatsApp Fast Track Recovery on 052 210 4350. We dispatch immediately to any Dubai location, 24 hours a day.",
  },
  {
    q: "Are you available 24/7?",
    a: "Yes. Fast Track Recovery operates 24 hours a day, 7 days a week, including weekends and public holidays across Dubai.",
  },
  {
    q: "Which Dubai areas do you cover?",
    a: "We cover all of Dubai including Downtown, Business Bay, Dubai Marina, JBR, JLT, Deira, Bur Dubai, Al Barsha, JVC, Palm Jumeirah, Dubai South, and all highways like Sheikh Zayed Road (E11), Al Khail Road (E44), and MBZ Road (E311).",
  },
  {
    q: "What types of vehicles can you tow?",
    a: "We recover cars, SUVs, vans, motorbikes and light trucks using a modern flatbed truck that keeps your vehicle safe.",
  },
  {
    q: "How quickly can you reach me?",
    a: "We dispatch the nearest available truck as soon as you call, so help reaches you as fast as possible day or night.",
  },
  {
    q: "What if I just need a battery, tyre or fuel?",
    a: "We also handle battery jump starts, flat tyre changes, fuel delivery and car lockouts, not only full towing jobs.",
  },
  {
    q: "How do I request help?",
    a: "Simply call or WhatsApp us on 052 210 4350, share your location, and our team takes care of the rest.",
  },
];

export function Faq() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <FaqJsonLd items={faqs} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Everything you need to know before you call.
          </p>
        </div>

        <div className="mt-10 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-lg font-semibold text-ink">
                {f.q}
                <CaretDown
                  size={20}
                  weight="bold"
                  className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-zinc-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
