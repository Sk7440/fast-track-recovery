// Central business data for Fast Track Recovery.
// Single source of truth reused across every page, the header/footer, and JSON-LD.

export const site = {
  name: "Fast Track Recovery",
  tagline: "Car Towing & Roadside Assistance",
  slogan: "One Call, Complete Vehicle Solution",
  // Must match the domain the site is actually served from: this one value
  // drives every canonical, og:url, sitemap entry and JSON-LD url. The old
  // value (recoveryfasttrack.ae) does not resolve, so it was telling Google the
  // canonical version of all 25 pages lived on a dead host.
  url: "https://www.fasttrackrecovery.ae",
  email: "aliraza752575@gmail.com",

  phone: {
    display: "052 210 4350",
    tel: "+971522104350",
    whatsapp: "971522104350",
  },

  whatsappMessage: "Hi Fast Track Recovery, I need vehicle recovery assistance.",

  address: {
    full: "Dubai Festival City Mall, Ground Floor (near HSBC & M&S), Al Kheeran, Dubai Festival City, Dubai, UAE",
    short: "Dubai Festival City, Dubai, UAE",
    locality: "Dubai",
    region: "Dubai",
    country: "AE",
    geo: { lat: 25.21849, lng: 55.36386 },
  },

  hours: "Open 24 hours, 7 days a week",
} as const;

/** tel: link for click-to-call. */
export const telHref = `tel:${site.phone.tel}`;

/** Direct WhatsApp API link with a pre-filled message (prevents 429 redirects). */
export const whatsappHref = `https://api.whatsapp.com/send?phone=${site.phone.whatsapp}&text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

/** Free Google Maps embed (no API key) pinned to the business location. */
export const mapEmbedSrc = `https://www.google.com/maps?q=${site.address.geo.lat},${site.address.geo.lng}&z=16&hl=en&output=embed`;

/** Direct link to open the location in Google Maps. */
export const mapLinkHref = `https://www.google.com/maps/search/?api=1&query=${site.address.geo.lat},${site.address.geo.lng}`;

// Service and location content live in their own files; re-exported here so
// existing imports from "@/lib/site" keep working.
export { services, getService, type Service, type ServiceIcon } from "./services";
export { locations, getLocation, type Emirate } from "./locations";
