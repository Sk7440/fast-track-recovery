"use client";

import { useState } from "react";
import { MapPin, NavigationArrow, ArrowSquareOut } from "@phosphor-icons/react/ssr";
import { site, mapEmbedSrc, mapLinkHref } from "@/lib/site";

export function MapFacade() {
  const [loadInteractive, setLoadInteractive] = useState(false);

  if (loadInteractive) {
    return (
      <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-sm">
        <iframe
          title={`${site.name} location on Google Maps`}
          src={mapEmbedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-[340px] w-full"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 p-6 shadow-sm">
      {/* Subtle map grid graphic background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(225, 25, 36, 0.08) 0%, transparent 70%),
            linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 32px 32px, 32px 32px",
        }}
      />

      {/* Top Header Badge */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          HQ &amp; Dispatch Centre
        </div>
        <a
          href={mapLinkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-brand shadow-sm backdrop-blur hover:bg-brand hover:text-white transition-colors"
        >
          Google Maps
          <ArrowSquareOut size={13} weight="bold" />
        </a>
      </div>

      {/* Center Pin & Info */}
      <div className="relative z-10 my-auto py-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/30">
          <MapPin size={28} weight="fill" />
        </div>
        <h3 className="mt-3 text-base font-bold text-ink">{site.name}</h3>
        <p className="mt-1 text-xs text-zinc-500 max-w-xs mx-auto">
          {site.address.short}
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="relative z-10 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => setLoadInteractive(true)}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-zinc-800 shadow-sm"
        >
          <NavigationArrow size={14} weight="fill" />
          Load Interactive Map
        </button>
        <a
          href={mapLinkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 transition-all hover:border-brand hover:text-brand shadow-sm"
        >
          Open App
        </a>
      </div>
    </div>
  );
}
