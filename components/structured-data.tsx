import { site, services, locations } from "@/lib/site";

/**
 * LocalBusiness schema — tells Google this is a real 24/7 towing business in the UAE.
 * Rendered site-wide from the root layout.
 */
export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["AutomotiveBusiness", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    description:
      "24/7 car towing, vehicle recovery and roadside assistance for cars, SUVs, vans, bikes and light trucks across the UAE.",
    url: site.url,
    telephone: site.phone.tel,
    email: site.email,
    image: `${site.url}/images/hero-flatbed-dubai.png`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dubai Festival City Mall, Ground Floor, Al Kheeran",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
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
    areaServed: locations.map((l) => ({ "@type": "City", name: l.name })),
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.short },
    })),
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
    areaServed: locations.map((l) => ({ "@type": "City", name: l.name })),
    provider: {
      "@type": "AutomotiveBusiness",
      "@id": `${site.url}/#business`,
      name: site.name,
      telephone: site.phone.tel,
      url: site.url,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** FAQPage schema for the home-page FAQ section (drives rich results). */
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
