import { PhoneCall, WhatsappLogo } from "@phosphor-icons/react/ssr";
import { site, telHref, whatsappHref } from "@/lib/site";

type Size = "md" | "lg";

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base",
};

const callVariants = {
  solid: "bg-brand text-white hover:bg-brand-dark",
  invert: "bg-white text-brand hover:bg-zinc-100",
};

/** Primary click-to-call button. `invert` for use on a brand-colored background. */
export function CallButton({
  size = "md",
  full = false,
  label,
  variant = "solid",
  className = "",
}: {
  size?: Size;
  full?: boolean;
  label?: string;
  variant?: keyof typeof callVariants;
  className?: string;
}) {
  return (
    <a
      href={telHref}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold shadow-sm transition-all hover:shadow-md active:translate-y-px ${
        callVariants[variant]
      } ${sizes[size]} ${full ? "w-full" : ""} ${className}`}
    >
      <PhoneCall size={size === "lg" ? 20 : 18} weight="fill" className="shrink-0" />
      <span>{label ?? `Call ${site.phone.display}`}</span>
    </a>
  );
}

/** Secondary WhatsApp button (WhatsApp green, consistent everywhere). */
export function WhatsappButton({
  size = "md",
  full = false,
  label = "WhatsApp Us",
  className = "",
}: {
  size?: Size;
  full?: boolean;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#22b85a] font-semibold text-white shadow-sm transition-all hover:bg-[#1ba04e] hover:shadow-md active:translate-y-px ${
        sizes[size]
      } ${full ? "w-full" : ""} ${className}`}
    >
      <WhatsappLogo size={size === "lg" ? 20 : 18} weight="fill" className="shrink-0" />
      <span>{label}</span>
    </a>
  );
}

/** Both CTAs side by side (stacks on mobile). */
export function CtaPair({ size = "md" }: { size?: Size }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <CallButton size={size} />
      <WhatsappButton size={size} />
    </div>
  );
}
