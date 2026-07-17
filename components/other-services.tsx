import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { services } from "@/lib/site";
import { ServiceIcon } from "@/components/service-icon";

export function OtherServices({
  currentSlug,
  heading = "Explore our other services",
  bg = "white",
}: {
  currentSlug?: string;
  heading?: string;
  bg?: "white" | "zinc";
}) {
  const list = services.filter((s) => s.slug !== currentSlug);

  return (
    <section className={bg === "zinc" ? "bg-zinc-50 py-16 lg:py-24" : "bg-white py-16 lg:py-24"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{heading}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand">
                <ServiceIcon name={s.icon} size={24} weight="fill" />
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">{s.name}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-zinc-600">{s.short}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Learn more
                <ArrowRight size={15} weight="bold" className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
