import { CallButton, WhatsappButton } from "@/components/cta-buttons";
import { site } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="bg-brand">
      <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:py-20 lg:px-8">
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Need a tow right now?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
          Do not wait on the roadside. Call or WhatsApp Fast Track Recovery and we will be on our way.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <CallButton size="lg" variant="invert" />
          <WhatsappButton size="lg" />
        </div>
        <p className="mt-6 text-sm font-medium text-white/80">{site.slogan}.</p>
      </div>
    </section>
  );
}
