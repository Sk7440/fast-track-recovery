"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Replays a subtle enter animation on every route change.
 *
 * The inner div is keyed by pathname, so it remounts whenever the route
 * changes and the CSS `.page-transition` animation runs from the start —
 * covering every navigation, including index → detail within one segment
 * (e.g. /services → /services/car-towing) which a `template.tsx` would miss.
 *
 * The first render is left unanimated so the initial paint (and LCP) isn't
 * delayed by a fade-in. Server-rendered children pass straight through, so
 * this thin client boundary adds no meaningful JS to the payload.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const firstRender = useRef(true);

  useEffect(() => {
    firstRender.current = false;
  }, []);

  return (
    <div key={pathname} className={firstRender.current ? undefined : "page-transition"}>
      {children}
    </div>
  );
}
