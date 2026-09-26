import { CaretDown } from "@phosphor-icons/react/ssr";
import { FaqJsonLd } from "@/components/structured-data";

const faqs = [
  {
    q: "Do you cover Abu Dhabi?",
    a: "Yes. Fast Track Recovery operates 24/7 across all Abu Dhabi areas including the Corniche, Khalifa City, Yas Island, Saadiyat Island, Mussafah, Al Reem Island and Airport Road.",
  },
  {
    q: "What is the phone number for car recovery in Abu Dhabi?",
    a: "Call or WhatsApp Fast Track Recovery on 052 210 4350. We dispatch immediately to any Abu Dhabi location, 24 hours a day.",
  },
  {
    q: "Are you available 24/7?",
    a: "Yes. Fast Track Recovery operates 24 hours a day, 7 days a week, including weekends and public holidays across the UAE.",
  },
  {
    q: "Which areas do you cover?",
    a: "We cover all seven emirates including Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain.",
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
