import { CaretDown } from "@phosphor-icons/react/ssr";
import { FaqJsonLd } from "@/components/structured-data";

export function FaqBlock({
  items,
  heading = "Frequently asked questions",
  bg = "white",
}: {
  items: { q: string; a: string }[];
  heading?: string;
  bg?: "white" | "zinc";
}) {
  return (
    <section className={bg === "zinc" ? "bg-zinc-50 py-16 lg:py-24" : "bg-white py-16 lg:py-24"}>
      <FaqJsonLd items={items} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{heading}</h2>
        <div className="mt-8 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          {items.map((f) => (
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
