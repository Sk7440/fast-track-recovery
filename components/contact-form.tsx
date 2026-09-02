"use client";

import { useState } from "react";
import { WhatsappLogo } from "@phosphor-icons/react/ssr";
import { services, site } from "@/lib/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [need, setNeed] = useState(services[0].name);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parts = [
      `Hi ${site.name}, I need help.`,
      name && `Name: ${name}`,
      location && `Location: ${location}`,
      `Service needed: ${need}`,
    ].filter(Boolean);
    const message = encodeURIComponent(parts.join("\n"));
    window.open(`https://api.whatsapp.com/send?phone=${site.phone.whatsapp}&text=${message}`, "_blank", "noopener");
  }

  const field =
    "mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-zinc-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-extrabold tracking-tight text-ink">Request help on WhatsApp</h2>
      <p className="mt-2 text-[15px] text-zinc-600">
        Fill this in and we will open WhatsApp with your details ready to send.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-ink">
            Your name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ahmed"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-semibold text-ink">
            Your location
          </label>
          <input
            id="location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Sheikh Zayed Road, near Mall of the Emirates"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="need" className="block text-sm font-semibold text-ink">
            What do you need?
          </label>
          <select
            id="need"
            value={need}
            onChange={(e) => setNeed(e.target.value)}
            className={field}
          >
            {services.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22b85a] px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-[#1ba04e] hover:shadow-md active:translate-y-px"
        >
          <WhatsappLogo size={20} weight="fill" />
          Continue on WhatsApp
        </button>
        <p className="text-center text-xs text-zinc-500">
          Prefer to talk? Call us any time on {site.phone.display}.
        </p>
      </div>
    </form>
  );
}
