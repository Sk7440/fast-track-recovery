---
name: 24-7-local-recovery-websites
description: Use when building, auditing, or improving websites for 24/7 towing, vehicle recovery, roadside assistance, and adjacent local emergency services. Covers emergency-first conversion UX, local/service-area SEO, Next.js architecture, structured data, accessibility, and launch QA. Never promises rankings or invents business facts, service coverage, reviews, or response times.
---

# 24/7 Local Emergency Service Websites

Build fast, trustworthy, mobile-first websites that let a stranded customer reach a real dispatcher immediately. Apply this skill to towing and recovery first, and adapt it to locksmiths, plumbers, roadside mechanics, and similar local emergency businesses only after replacing all business facts and service rules.

## Operating rules

- Treat a working call link as the primary conversion path. Keep call and WhatsApp actions visible without requiring a form, account, app install, or location permission.
- Verify phone, WhatsApp, address, hours, domain, coverage, pricing statements, and claims with the business owner or authoritative project data. Never invent them.
- Do not promise an ETA, guaranteed arrival, price, damage-free outcome, 24/7 availability, or technical capability unless the operator confirms it and can maintain it.
- Never fabricate testimonials, reviews, customer identities, credentials, fleet size, service areas, landmarks, or local expertise. Obtain permission and provenance for testimonials.
- Keep claims consistent across page copy, metadata, structured data, sitemap, `robots.txt`, and `llms.txt`.
- Keep server-rendered pages and data as the default. Add client-side JavaScript only where interaction needs it.
- Separate observed benchmark facts from recommendations. Benchmark citations below describe the supplied Fast Track Recovery project only; they are not facts to copy into another business.

## Emergency conversion architecture

### Priority order

1. **Call now** — `tel:` link with a verified E.164 number; label visibly with the local display number.
2. **WhatsApp** — one canonical URL builder with URL-encoded contextual text and a verified country-code phone number.
3. **Optional dispatch helper** — short, skippable flow for service, vehicle, issue, access constraints, and optional location pin.
4. **Longer contact form** — secondary to direct dispatch and never the only way to get help.

On narrow screens, use a fixed two-action bar with adequate bottom safe-area spacing and enough page padding that it does not cover content. Keep the primary call target visually distinct. Do not put an interstitial between a stranded user and a dispatcher.

### Dispatch helper

- Make it optional; keep direct Call and WhatsApp actions available before and during the flow.
- Collect only dispatch-useful details: service/issue, vehicle, exact location or map pin, destination if relevant, and low-clearance/basement access.
- Request geolocation only after an explicit user action. Explain the purpose, handle denial and timeout, and provide a text-location fallback.
- Build the message with `URL`/`URLSearchParams`, not string concatenation of user input. Do not silently drop fields or fail into a success-looking state.
- Open WhatsApp only from the user's submit gesture, in a new tab with appropriate opener isolation. Never send the message automatically.

### Copy and trust

- Lead with service, coverage, availability, and the next step. Use short phrases that scan under stress.
- Say “we dispatch the nearest available team” rather than guaranteeing a precise arrival time unless that guarantee is operationally supported.
- State that the total quote is agreed before work begins only if it is the actual policy. Explain what affects a quote without advertising an unverified fixed price.
- For roadside safety, advise customers to move to a safe place only when it is safe to do so; do not encourage repairs beside live traffic.
- Use local roads, landmarks, parking constraints, and access instructions only when they are verified operational facts, not SEO decoration.
- Display a review's source and consent in the content workflow. Do not add `Review`/`AggregateRating` markup to unsourced testimonials.

## Data contracts

Keep brand and NAP information in one typed config. Derive link builders, metadata, schema, footer, and `llms.txt` from it. Avoid duplicating an address or phone number in a route component.

```ts
export interface SiteConfig {
  name: string;
  tagline: string;
  url: string;
  locale: string;
  phone: {
    display: string;
    e164: string;
    whatsappDigits: string;
  };
  email?: string;
  address?: {
    streetAddress?: string;
    locality: string;
    region: string;
    postalCode?: string;
    countryCode: string;
    latitude?: number;
    longitude?: number;
  };
  hours: Array<{ day: string; opens: string; closes: string }>;
  serviceAreas: LocationItem[];
  services: ServiceItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  summary: string;
  description: string;
  image?: { src: string; alt: string };
  included: string[];
  faqs: FAQItem[];
  metaTitle: string;
  metaDescription: string;
  serviceAreaSlugs: string[];
}

export interface LocationItem {
  slug: string;
  name: string;
  region: string;
  image?: { src: string; alt: string };
  verifiedLandmarks: string[];
  accessNotes: string[];
  localDetails: string[];
  faqs: FAQItem[];
  metaTitle: string;
  metaDescription: string;
  serviceSlugs: string[];
}

export interface TestimonialItem {
  quote: string;
  displayName: string;
  area?: string;
  sourceUrl: string;
  consentRecorded: boolean;
  verifiedAt: string;
}

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image?: { src: string; alt: string };
  body: BlogBlock[];
  metaTitle: string;
  metaDescription: string;
  relatedServices: string[];
  relatedLocations: string[];
}
```

### Canonical contact helpers

Keep the phone in normalized form and use one builder for every visible CTA and contextual request. Validate `whatsappDigits` as digits only; encode the message with `URLSearchParams`.

```ts
export function telHref(config: SiteConfig) {
  return `tel:${config.phone.e164}`;
}

export function whatsappHref(
  config: SiteConfig,
  context: { service?: string; area?: string; vehicle?: string; issue?: string; location?: string },
) {
  const message = [
    `Hi ${config.name}, I need help.`,
    context.service && `Service: ${context.service}`,
    context.vehicle && `Vehicle: ${context.vehicle}`,
    context.issue && `Issue: ${context.issue}`,
    context.area && `Area: ${context.area}`,
    context.location && `Location: ${context.location}`,
  ].filter(Boolean).join("\n");
  const url = new URL("https://api.whatsapp.com/send");
  url.searchParams.set("phone", config.phone.whatsappDigits);
  url.searchParams.set("text", message);
  return url.toString();
}
```

Do not expose optional geolocation until the user asks for it. Avoid analytics that record precise location or message text.

## Design system

### Visual direction

Use an operational, credible roadside identity: real fleet/process photography, clear service labels, restrained hazard accents, and an obvious next action. Avoid generic stock-photo mosaics, fake maps, fabricated review stars, unnecessary card nesting, oversized decoration, or dark surfaces that reduce nighttime legibility.

| Token | Recommended value | Use |
|---|---:|---|
| Rescue red | `#E11924` | Primary call/action surface |
| Rescue dark | `#B3121B` | Hover/pressed and red text on pale surfaces |
| Rescue tint | `#FFF1F1` | Light accent background; use dark red text here |
| Ink | `#0F1115` | Primary text |
| Ink surface | `#191C22` | Footer/dark text surfaces |
| Day background | `#FFFFFF` | Main canvas |
| Night background | `#111820` | Optional night-service section |
| Night surface | `#1C2833` | Optional night cards |
| Night text | `#F6F8FA` | High-contrast night text |
| Night muted text | `#BDCBD7` | Secondary night copy |
| Accessible WhatsApp green | `#167D3D` | White text/icon WhatsApp action; verify contrast in the final theme |
| Safety amber | `#FFC857` | Non-text warning accent; pair with dark text if used as a surface |

These are a starting palette, not a substitute for testing every foreground/background pair. Require WCAG 2.2 AA contrast: at least 4.5:1 for normal text and 3:1 for large text and meaningful graphics. Never place white text on a green or red variant without measuring the exact rendered color.

### Type, spacing, motion

- Use one legible sans family with a system fallback and `font-display: swap`. A restrained type scale should keep the main action and H1 readable on a small phone.
- Use a consistent max-width container, fluid horizontal padding, and a small set of section-spacing steps. Preserve readable line length for local copy.
- Use responsive breakpoints intentionally; test narrow phones, tablet, laptop, and wide desktop instead of assuming framework defaults are the product design.
- Keep a documented z-index order: page content < sticky header < mobile action bar < modal/drawer. Modal overlays must cover the bar and restore normal scrolling on close.
- Add visible `:focus-visible` styles. Use at least 44×44 CSS-pixel targets as an emergency-service usability target for primary touch actions.
- Respect `prefers-reduced-motion` for CSS and utility-class animations, smooth scrolling, parallax, and transitions. Motion must not hide content or delay the initial action.
- Reserve image aspect ratio, supply descriptive `alt`, and choose `sizes` based on actual rendered layout. Give the LCP image priority; lazy-load below-fold media.

### Sticky bar and map facade contracts

- **Mobile action bar:** exactly one Call and one WhatsApp action; visible label, verified destinations, safe-area inset, sufficient page bottom padding, keyboard focus, and no content occlusion.
- **Map facade:** render address and a clear external directions link without loading a third-party map by default. Load an embedded map only after explicit user action or when justified by the page; include an informative iframe title and lazy loading.

## Page blueprints

All pages have one `<main>` landmark supplied by the app shell, one descriptive `<h1>`, logical heading order, a breadcrumb on interior pages, and no heading level used only for styling.

### Homepage

Recommended order:

1. Header with service/area navigation and visible call action.
2. Emergency hero: service + real service area + concise promise + call/WhatsApp + relevant real image.
3. Verifiable trust strip (availability, actual service coverage, vehicle types, quote policy).
4. Core service links.
5. “Why us” proof points with no unsupported superlatives.
6. Coverage summary and verified area links.
7. Simple dispatch process.
8. Authentic, consented review proof.
9. Contact/address and deferred map.
10. Short visible FAQ with matching FAQ schema.
11. Useful recent driver guides.
12. Final call/WhatsApp CTA and footer.

### Services hub and individual service

- **Hub:** H1 and direct CTA → service directory cards → useful cross-service selection help → truthful service-area statement → contact CTA.
- **Detail:** breadcrumb → service-specific hero and CTA → exact included work/limits → vehicle/access constraints → relevant local service-area links → page-specific FAQs → related services → final CTA.
- Keep slug, visible name, title, description, canonical, image, and JSON-LD synchronized from `ServiceItem`. Do not reuse generic body copy with only the service name replaced.

### Locations hub and district page

- **Hub:** H1 clarifying actual coverage → district directory → dispatch/access notes grounded in operations → call/WhatsApp.
- **District:** breadcrumb → unique district heading and CTA → verified neighborhoods/roads → local access/parking notes → actual service links → local FAQs → neighboring districts → final CTA.
- A district page must contain original, verified detail that helps a driver; otherwise consolidate it into a hub instead of publishing a thin doorway page.
- If coverage excludes other regions, say so consistently. Never generate a page or schema claiming service in an excluded region.

### Blog hub and driver guide

- **Hub:** useful editorial heading → dated article cards with descriptive image alt → categories or internal links when editorial volume justifies them.
- **Article:** breadcrumb → one H1 → publication/modification date and accountable author → readable body with proper H2s/lists → relevant service/area links → unobtrusive CTA.
- Do not mark marketing copy as independent editorial advice. Safety instructions must be conservative and reviewed.

### About and contact

- **About:** breadcrumb → verifiable mission and capabilities → real operating details → authentic team/fleet proof → values → services and contact.
- **Contact:** direct Call/WhatsApp first → optional short request form → verified NAP and hours → directions/map with a useful text alternative.
- Keep phone, WhatsApp, address, and email consistent with the canonical config and actual business records.

## SEO, local schema, and GEO

### Metadata, crawl, and internal links

- Generate unique, accurate title and description per indexable route; define `metadataBase`, canonical, Open Graph, and Twitter metadata from the canonical site config.
- Use `generateStaticParams` for finite local/service/article datasets when the framework supports static generation. Return a real 404 for unknown slugs.
- Generate sitemap URLs from the same route data. Set `lastModified` to actual content modification dates; do not reset every URL to build time.
- Keep `robots.txt` permissive for public content and point it to the canonical sitemap. Do not disallow required CSS/JS or index private pages.
- Link hubs to every spoke, spokes to relevant services and nearby areas, articles to related services/areas, and breadcrumbs to real parent pages. Test all destinations.
- Keep redirects only for intentional retired URLs; document why a destination is appropriate and test its final URL/status.

### JSON-LD templates

Only emit facts visible on the page and confirmed by the business. Use a single `@id` for the business entity and reuse it as the provider. Use the most specific truthful Schema.org type supported for the organization; do not add `EmergencyService` merely as a keyword. Escape `<` as `\u003c` before inserting serialized JSON into a script element.

```json
{
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": "https://example.com/#business",
  "name": "VERIFIED BUSINESS NAME",
  "url": "https://example.com/",
  "telephone": "+10000000000",
  "image": "https://example.com/images/real-fleet.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "VERIFIED STREET ADDRESS",
    "addressLocality": "VERIFIED CITY",
    "addressRegion": "VERIFIED REGION",
    "postalCode": "VERIFIED POSTAL CODE",
    "addressCountry": "AE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 0,
    "longitude": 0
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "00:00",
    "closes": "23:59"
  }],
  "areaServed": [{ "@type": "AdministrativeArea", "name": "VERIFIED SERVICE AREA" }]
}
```

Per-service JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "VERIFIED SERVICE NAME",
  "serviceType": "VERIFIED SERVICE TYPE",
  "description": "A concise description matching the page.",
  "url": "https://example.com/services/verified-slug",
  "areaServed": { "@type": "AdministrativeArea", "name": "VERIFIED AREA" },
  "provider": { "@id": "https://example.com/#business" }
}
```

Use `FAQPage` only for visible questions and answers, `BreadcrumbList` only for the visible breadcrumb, and `BlogPosting`/`Article` only with real author and publication data. Use `Review`/`AggregateRating` only when the review is genuine, public, accurately attributed, and eligible under current search guidelines. Validate markup with Schema.org and the relevant search-engine testing tools before launch.

### `llms.txt` and AI-search readiness

- Serve a concise, stable, plain-text document from `/llms.txt` with verified business name, canonical URL, contact channels, actual hours, service area, services, key pages, and explicit exclusions.
- Generate it from the same config/data where practical. Do not let a hand-maintained file drift from the website.
- Write clear factual paragraphs and real page links. No ranking claims, unsupported “premier” language, fake reviews, or duplicate keyword lists.
- Ensure that structured data, visible content, sitemap, and `llms.txt` agree on NAP and coverage.

## Launch QA checklist

### Functional and content

- [ ] Test every call and WhatsApp href on desktop and a real mobile device; verify number, message encoding, and no lost context.
- [ ] Test every nav, footer, breadcrumb, service, area, article, map, and email link; confirm valid route, status, and final redirect.
- [ ] Confirm one H1 per route and a sensible H2/H3 outline; inspect rendered HTML, not only component source.
- [ ] Confirm every CTA remains usable with JavaScript disabled where feasible; avoid hydration-dependent primary contact paths.
- [ ] Verify map permission/loading behavior and form validation/failure states.
- [ ] Reconcile all service areas, hours, address, phone, email, pricing policy, and claims across config, pages, metadata, schema, sitemap, and `llms.txt`.
- [ ] Confirm each testimonial's source and consent; omit unsupported review schema.

### Accessibility and mobile

- [ ] Keyboard-test menus, accordions, forms, and dialogs. A modal drawer must receive focus, trap it, close on Escape, and restore focus.
- [ ] Add `aria-controls`/expanded-state relationships where disclosure controls require them; hidden drawers must not remain tabbable.
- [ ] Check focus-visible styling, label/name of every control, landmarks, heading order, and iframe title.
- [ ] Measure text, icons, focus indicators, and states for WCAG 2.2 AA contrast. Check text over images and all hover/focus/disabled states.
- [ ] Verify primary touch targets, sticky-bar safe area, no overlap with page content, and no horizontal overflow at 320 CSS px.
- [ ] Test reduced-motion settings, zoom, keyboard-only use, and screen-reader output.

### Performance, security, and release

- [ ] Run the production build and the project's lint/type checks; resolve errors and review warnings before launch.
- [ ] Inspect image dimensions, formats, compression, `sizes`, alt text, layout stability, and the actual LCP image.
- [ ] Check Core Web Vitals in a production-like deployment: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile.
- [ ] Inventory third-party scripts and measure their effect. Verify monitoring scripts on the actual hosting platform.
- [ ] Check external `_blank` links for `rel="noopener noreferrer"`; avoid unescaped user data in `dangerouslySetInnerHTML`; do not commit credentials.
- [ ] Review response security/cache headers at the deployed host, not just framework config.
- [ ] Validate sitemap/robots, metadata/canonicals, redirects, structured data, and one representative URL from every template after deployment.

## Supplied benchmark: observed implementation

These facts describe the supplied project and are evidence for the upgrade requirements above:

- **Stack/rendering:** Next.js 16.2.10 App Router, React 19.2.4, TypeScript strict mode, Tailwind CSS 4/PostCSS, Phosphor icons, and Vercel Speed Insights. Package scripts are dev/build/start/lint; no test script is defined. See [`package.json`](./package.json#L1-L28), [`tsconfig.json`](./tsconfig.json#L1-L34), and [`postcss.config.mjs`](./postcss.config.mjs#L1-L6).
- **Deployment config:** compression, AVIF/WebP optimization, 1-year immutable cache for `/images/*`, dev LAN origins, and seven permanent legacy-emirate redirects to `/locations`; no project `vercel.json`, `netlify.toml`, middleware, rewrite, or security-header configuration was present in the inventory. See [`next.config.ts`](./next.config.ts#L14-L78).
- **Rendering verified:** static routes and finite service/location/blog slugs build as prerendered pages; `/llms.txt` is dynamic. The build generated 33 pages. The 25 public content routes tested returned HTTP 200 and exactly one H1; `/locations/abu-dhabi` redirected to `/locations`.
- **Global shell:** Geist via `next/font/google`, shared header/footer, main landmark, mobile bar, page-transition wrapper, LocalBusiness JSON-LD, and Speed Insights. Metadata includes canonical, Open Graph, Twitter, robots, and a Google verification token. See [`app/layout.tsx`](./app/layout.tsx#L1-L78).
- **Observed colors/type/motion:** white-only theme; brand `#E11924`, dark red `#B3121B`, tint `#FFF1F1`, ink `#0F1115`, secondary ink `#191C22`; Geist/system fallback; 2px focus ring; smooth scrolling; reveal/page-transition animations under `prefers-reduced-motion: no-preference`. See [`app/globals.css`](./app/globals.css#L7-L67). The code also uses Tailwind `animate-ping` in the hero and map facade outside that media query ([`components/home/hero.tsx`](./components/home/hero.tsx#L8-L15), [`components/map-facade.tsx`](./components/map-facade.tsx#L39-L47)).
- **Routes/data:** homepage order is Hero → TrustStrip → ServicesSection → WhyUs → Coverage → HowItWorks → Testimonials → LocationContact → FAQ → BlogPreview → FinalCta ([`app/page.tsx`](./app/page.tsx#L17-L28)). There are eight services, eight Dubai-area pages, and three blog posts in [`lib/services.ts`](./lib/services.ts#L1-L301), [`lib/locations.ts`](./lib/locations.ts#L1-L287), and [`lib/blog.ts`](./lib/blog.ts#L1-L176). Shared contact/business data and URL helpers live in [`lib/site.ts`](./lib/site.ts#L1-L42).
- **Interactive boundaries:** client components are the header/drawer, map facade, contact-to-WhatsApp form, and pathname transition. The header uses a portal and body scroll lock; service/area disclosures use state; FAQs use native `<details>`. The drawer has `aria-modal` and `aria-hidden`, but no focus trap/restoration or `aria-controls`; browser keyboard testing moved focus out of the open drawer ([`components/site-header.tsx`](./components/site-header.tsx#L178-L271)). The desktop dropdown opens on pointer hover, not keyboard focus ([`components/site-header.tsx`](./components/site-header.tsx#L42-L115)).
- **Schema/SEO:** site-wide `AutoRepair`/`EmergencyService`/`LocalBusiness`, service and FAQ schema, breadcrumbs, `Service` schema on area pages, and `BlogPosting`. All serialized with `dangerouslySetInnerHTML`; escape `<` before script insertion and validate the claimed types. Address schema duplicates hard-coded postal code `00000`; `sameAs` is a WhatsApp send link rather than a verified profile ([`components/structured-data.tsx`](./components/structured-data.tsx#L4-L136), [`app/locations/[slug]/page.tsx`](./app/locations/[slug]/page.tsx#L46-L79)).
- **Crawl support:** `robots.ts` allows all and references the sitemap; sitemap data includes static, service, area, and blog routes. Non-blog `lastModified` values use `new Date()` for every build, so they do not represent actual content changes ([`app/robots.ts`](./app/robots.ts#L1-L9), [`app/sitemap.ts`](./app/sitemap.ts#L1-L37)). `/llms.txt` reads the existing `public/llms.txt` synchronously at request time and sends one-day cache headers ([`app/llms.txt/route.ts`](./app/llms.txt/route.ts#L1-L15)).
- **Contact/conversion:** central `whatsappHref` and `telHref` are used broadly, but the form separately constructs an `api.whatsapp.com` URL ([`lib/site.ts`](./lib/site.ts#L24-L35), [`components/contact-form.tsx`](./components/contact-form.tsx#L11-L23)). There is no GA4/GTM/Meta click-event implementation found; Speed Insights is the only analytics/measurement integration in the app shell.
- **Coverage/copy drift:** the business FAQ and `llms.txt` say Dubai only, while several service titles, FAQs, and descriptions say UAE-wide or “anywhere in the UAE.” Resolve this against the real operating area before publishing ([`components/home/faq.tsx`](./components/home/faq.tsx#L5-L13), [`public/llms.txt`](./public/llms.txt#L1-L33), [`lib/services.ts`](./lib/services.ts#L45-L55), [`lib/services.ts`](./lib/services.ts#L136-L142), [`lib/services.ts`](./lib/services.ts#L170-L180)).
- **Accessibility/contrast findings:** measured white on `#22B85A` is 2.60:1, below 4.5:1 for normal text; that pairing is used on WhatsApp buttons and the fixed bar ([`components/cta-buttons.tsx`](./components/cta-buttons.tsx#L52-L67), [`components/mobile-call-bar.tsx`](./components/mobile-call-bar.tsx#L5-L21), [`components/contact-form.tsx`](./components/contact-form.tsx#L75-L88)). Header open/close buttons are 40px square, below the recommended 44px emergency touch target ([`components/site-header.tsx`](./components/site-header.tsx#L238-L248), [`components/site-header.tsx`](./components/site-header.tsx#L265-L276)). Smooth scrolling and the ping animations are not disabled for reduced-motion users.
- **Build/lint QA:** `npm run build` passed and confirmed static prerendering. `npm run lint` failed on reading a ref during render in `components/page-transition.tsx:27` and synchronous state-setting in an effect in `components/site-header.tsx:180`; it also reported unused `ShieldCheck` and `BookOpen` imports in the services hub and footer. A standalone `next start` browser pass returned 404 for `/_vercel/speed-insights/script.js`; verify that integration on the actual hosting platform before release.
- **Image audit:** all 15 literal `/images/...` references resolved to files. The 1023×1537 `hero-flatbed-dubai.png` is declared as a 1200×630 Open Graph image in [`app/layout.tsx`](./app/layout.tsx#L42-L54), so replace it with a real landscape share image or correct the metadata. Numerous JPEG originals and legacy emirate images appear unused; confirm no external/manual use before removing them.
- **Business-data provenance:** the current app config and `llms.txt` use `https://www.fasttrackrecovery.ae`, while the supplied brand brief lists `recoveryfasttrack.ae` and a differently typed email. Treat [`lib/site.ts`](./lib/site.ts#L4-L23) as the current implementation, but verify the canonical domain and email against the owner before deployment; never copy stale brief data blindly.

## Recommended modular references for a larger implementation

- `references/site-config.example.ts` — validated configuration and contact builders.
- `references/schema-templates.json` — organization, service, FAQ, breadcrumb, and article examples.
- `references/qa-checklist.md` — reusable accessibility, route, performance, and launch test cases.
- `references/local-content-model.md` — source/provenance rules for district-level content and reviews.
