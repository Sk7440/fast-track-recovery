import { PhoneCall, WhatsappLogo } from "@phosphor-icons/react/ssr";
import { site, telHref, whatsappHref } from "@/lib/site";

/** Fixed bottom action bar on mobile so a stranded driver can always call in one tap. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-zinc-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)] lg:hidden">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-[#22b85a] py-3.5 font-semibold text-white active:bg-[#1ba04e]"
      >
        <WhatsappLogo size={20} weight="fill" />
        WhatsApp
      </a>
            <a
        href={telHref}
        className="flex items-center justify-center gap-2 bg-brand py-3.5 font-semibold text-white active:bg-brand-dark"
      >
        <PhoneCall size={20} weight="fill" />
        Call Now
      </a>
      <span className="sr-only">Call {site.phone.display}</span>
    </div>
  );
}
