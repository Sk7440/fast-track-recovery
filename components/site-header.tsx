"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { List, X, PhoneCall, CaretDown } from "@phosphor-icons/react/ssr";
import { site, telHref } from "@/lib/site";

type NavChild = { label: string; href: string };
type NavItem = { label: string; href: string; children?: NavChild[] };

const serviceLinks: NavChild[] = [
  { label: "Car Towing & Recovery", href: "/services/car-towing" },
  { label: "Roadside Assistance", href: "/services/roadside-assistance" },
  { label: "Battery Jump Start", href: "/services/battery-jump-start" },
  { label: "Flat Tyre Change", href: "/services/flat-tyre" },
  { label: "Fuel Delivery", href: "/services/fuel-delivery" },
  { label: "Car Lockout Service", href: "/services/car-lockout" },
  { label: "Garage & Workshop", href: "/services/garage-services" },
  { label: "Car Wash", href: "/services/car-wash" },
];

const areaLinks: NavChild[] = [
  { label: "All Dubai Areas", href: "/locations/dubai" },
  { label: "Downtown & Business Bay", href: "/locations/downtown-dubai" },
  { label: "Dubai Marina & JBR", href: "/locations/dubai-marina" },
  { label: "Sheikh Zayed Road (E11)", href: "/locations/sheikh-zayed-road" },
  { label: "Deira & Bur Dubai", href: "/locations/deira-bur-dubai" },
  { label: "Al Barsha & Al Sufouh", href: "/locations/al-barsha" },
  { label: "JVC & Motor City", href: "/locations/jvc-motor-city" },
  { label: "Palm Jumeirah", href: "/locations/palm-jumeirah" },
];

const nav: NavItem[] = [
  { label: "Services", href: "/services", children: serviceLinks },
  { label: "Areas", href: "/locations", children: areaLinks },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/* ---------- Desktop dropdown ---------- */

function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <Link
        href={item.href}
        className="inline-flex items-center gap-1 text-sm font-medium text-zinc-700 transition-colors hover:text-brand"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {item.label}
        <CaretDown
          size={13}
          weight="bold"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </Link>

      <div
        className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${
          open ? "block" : "hidden"
        }`}
      >
        <div className="w-[min(30rem,90vw)] rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl ring-1 ring-zinc-900/5">
          <ul className="grid grid-cols-2 gap-1">
            {item.children!.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-brand-tint hover:text-brand"
                  onClick={() => setOpen(false)}
                >
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------- Mobile drawer accordion ---------- */

function MobileAccordion({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <li className="border-b border-zinc-100">
      <div className="flex items-center justify-between">
        <Link
          href={item.href}
          onClick={onNavigate}
          className="flex-1 py-3.5 text-base font-semibold text-zinc-800 hover:text-brand"
        >
          {item.label}
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center text-zinc-500 hover:text-brand"
          aria-label={`${open ? "Collapse" : "Expand"} ${item.label}`}
          aria-expanded={open}
        >
          <CaretDown
            size={18}
            weight="bold"
            className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      {open && (
        <ul className="pb-2 pl-3">
          {item.children!.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={onNavigate}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 hover:bg-brand-tint hover:text-brand"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/* ---------- Header ---------- */

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const close = () => setOpen(false);

  // Portals need the DOM; only render the drawer after mount.
  useEffect(() => setMounted(true), []);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name} home`}>
          <Image
            src="/images/logo.webp"
            alt={`${site.name}, ${site.tagline}`}
            width={200}
            height={56}
            priority
            className="h-9 w-auto object-contain lg:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <NavDropdown key={item.href} item={item} />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-zinc-700 transition-colors hover:text-brand"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref}
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:inline-flex"
          >
            <PhoneCall size={18} weight="fill" />
            {site.phone.display}
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <List size={26} />
          </button>
        </div>
      </div>

      {/* Mobile drawer — portalled to <body> so the header's backdrop-blur
          (which creates a containing block) can't clip the fixed positioning. */}
      {mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`}
            aria-hidden={!open}
          >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-zinc-900/50 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={close}
        />
        {/* Panel */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-zinc-200 px-4">
            <span className="text-sm font-bold uppercase tracking-wide text-zinc-500">
              Menu
            </span>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink"
              aria-label="Close menu"
            >
              <X size={26} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-2">
            <ul>
              {nav.map((item) =>
                item.children ? (
                  <MobileAccordion key={item.href} item={item} onNavigate={close} />
                ) : (
                  <li key={item.href} className="border-b border-zinc-100">
                    <Link
                      href={item.href}
                      onClick={close}
                      className="block py-3.5 text-base font-semibold text-zinc-800 hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="border-t border-zinc-200 p-4">
            <a
              href={telHref}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-base font-semibold text-white"
            >
              <PhoneCall size={20} weight="fill" />
              Call {site.phone.display}
            </a>
          </div>
        </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
