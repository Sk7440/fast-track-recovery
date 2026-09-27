import { site, services, locations } from "@/lib/site";

const businessAddress = {
  "@type": "PostalAddress",
  streetAddress: "Dubai Festival City Mall, Ground Floor, Al Kheeran",
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  addressCountry: site.address.country,
  postalCode: "00000",
};

/**
 * LocalBusiness schema — tells Google this is a real 24/7 towing business in the UAE.
 * Uses AutoRepair + EmergencyService + LocalBusiness for maximum Google schema compliance.
 * Rendered site-wide from the root layout.
 */
export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "EmergencyService", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    description:
      "24/7 car towing, vehicle recovery and roadside assistance for cars, SUVs, vans, bikes and light trucks across Dubai, UAE.",
    url: site.url,
    telephone: site.phone.tel,
    email: site.email,
    image: `${site.url}/images/hero-flatbed-dubai.png`,
    priceRange: "$$",
    // TODO: Replace with your actual Google Business Profile URL once verified
    // e.g. "https://g.page/r/YOUR_GBP_SHORT_URL" or Google Maps link
    sameAs: [
      `https://api.whatsapp.com/send?phone=${site.phone.whatsapp}`,
    ],
    address: businessAddress,
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.address.geo.lat,
      longitude: site.address.geo.lng,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: locations.map((l) => ({
      "@type": "AdministrativeArea",
      name: l.name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Vehicle Towing & Roadside Services",
      itemListElement: services.map((s, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.short,
          url: `${site.url}/services/${s.slug}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Service schema for individual service pages. */
export function ServiceJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${site.url}/services/${slug}`,
    areaServed: locations.map((l) => ({
      "@type": "AdministrativeArea",
      name: l.name,
    })),
    provider: {
      "@type": "AutoRepair",
      "@id": `${site.url}/#business`,
      name: site.name,
      telephone: site.phone.tel,
      url: site.url,
      address: businessAddress,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** FAQPage schema for FAQ blocks (drives Google Rich Snippets). */
export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
