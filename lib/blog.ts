// Blog content. Real, useful articles for SEO long-tail traffic.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  readMins: number;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  body: Block[];
}

export const posts: BlogPost[] = [
  {
    slug: "car-breakdown-sheikh-zayed-road",
    title: "What to do when your car breaks down on Sheikh Zayed Road",
    excerpt:
      "A breakdown on a fast, busy highway is dangerous. Here is a calm, step-by-step guide to staying safe and getting help quickly.",
    date: "2026-07-10",
    readMins: 4,
    image: "/images/flatbed-roadside.webp",
    imageAlt: "Car being recovered on a busy UAE highway",
    metaTitle: "Breakdown on Sheikh Zayed Road? Steps & Towing",
    metaDescription:
      "Broken down on Sheikh Zayed Road or another UAE highway? Follow these safety steps and know exactly who to call for fast recovery.",
    body: [
      {
        type: "p",
        text: "Sheikh Zayed Road is one of the busiest and fastest highways in the UAE, which makes a breakdown there genuinely dangerous. Staying calm and following a clear plan keeps you safe until help arrives.",
      },
      { type: "h2", text: "1. Get off the road if you can" },
      {
        type: "p",
        text: "If your car is still moving, signal early and move to the hard shoulder or the nearest exit. Getting out of live lanes is the single most important thing you can do.",
      },
      { type: "h2", text: "2. Make yourself visible" },
      {
        type: "ul",
        items: [
          "Switch on your hazard lights immediately",
          "Place a warning triangle behind the car if you have one and it is safe",
          "Stay well away from moving traffic, ideally behind the barrier",
        ],
      },
      { type: "h2", text: "3. Do not attempt roadside repairs in traffic" },
      {
        type: "p",
        text: "Changing a tyre or checking the engine next to fast-moving cars is high risk. It is safer to wait for a recovery team who can move your vehicle to a safe spot first.",
      },
      { type: "h2", text: "4. Call for recovery" },
      {
        type: "p",
        text: "Call a 24/7 recovery service and give your exact location, the direction you are travelling, and the nearest landmark or exit. Fast Track Recovery dispatches the nearest truck straight away, any time of day or night.",
      },
      {
        type: "p",
        text: "Whether it is a flat tyre, a dead battery or a full breakdown, one call gets professional help on the way so you never have to risk fixing your car in traffic.",
      },
    ],
  },
  {
    slug: "car-towing-cost-dubai-guide",
    title: "How much does car towing cost in Dubai? A simple guide",
    excerpt:
      "Towing prices can feel like a mystery. Here is what actually affects the cost and how to avoid surprise charges.",
    date: "2026-06-28",
    readMins: 5,
    image: "/images/hero-flatbed-dubai.webp",
    imageAlt: "Flatbed tow truck with a car in Dubai",
    metaTitle: "Car Towing Cost in Dubai Guide | Fast Track Recovery",
    metaDescription:
      "Wondering what car towing costs in Dubai and the UAE? Learn the main factors that affect the price and how to avoid hidden charges.",
    body: [
      {
        type: "p",
        text: "One of the first questions drivers ask after a breakdown is what the recovery will cost. The honest answer is that it depends on a few clear factors. Understanding them helps you avoid surprises.",
      },
      { type: "h2", text: "What affects the price" },
      {
        type: "ul",
        items: [
          "Distance: how far your vehicle needs to be transported",
          "Vehicle type: a small car is simpler to move than a large SUV or van",
          "Situation: a straightforward tow costs less than a complex recovery",
          "Time and location: remote spots and difficult access can add to the job",
        ],
      },
      { type: "h2", text: "Why upfront pricing matters" },
      {
        type: "p",
        text: "A trustworthy recovery company tells you the price before any work starts. Be cautious of anyone who avoids giving a clear figure, then adds charges at the end when you are already stranded.",
      },
      { type: "h2", text: "How to avoid overpaying" },
      {
        type: "ul",
        items: [
          "Ask for the total price before agreeing to the job",
          "Give an accurate location so the quote is realistic",
          "Choose a company that covers your whole route without hidden extras",
        ],
      },
      { type: "h2", text: "The Fast Track Recovery approach" },
      {
        type: "p",
        text: "We agree a fair price with you upfront, with no emergency mark-ups just because you are in a difficult spot. Call or WhatsApp us with your location and vehicle and we will tell you the cost before we start.",
      },
    ],
  },
  {
    slug: "dead-car-battery-uae-summer",
    title: "Dead car battery in UAE summer: causes and what to do",
    excerpt:
      "Summer heat is the number one killer of car batteries in the UAE. Here is why it happens and how to handle it.",
    date: "2026-06-15",
    readMins: 4,
    image: "/images/motorcycle-recovery-night.webp",
    imageAlt: "Roadside recovery in the UAE at night",
    metaTitle: "Dead Car Battery in UAE Summer: Fixes & Jump Start",
    metaDescription:
      "Car battery dead in the UAE heat? Learn why summer kills batteries, warning signs to watch for, and what to do when your car will not start.",
    body: [
      {
        type: "p",
        text: "If your car refuses to start on a hot UAE day, the battery is the most likely culprit. Extreme heat is far harder on batteries than cold, and it can end a battery's life with very little warning.",
      },
      { type: "h2", text: "Why heat kills batteries" },
      {
        type: "p",
        text: "High temperatures speed up the chemical wear inside a battery and cause fluid to evaporate. Combined with the heavy load of running air conditioning, this shortens battery life significantly during the summer months.",
      },
      { type: "h2", text: "Warning signs to watch for" },
      {
        type: "ul",
        items: [
          "The engine cranks slowly when you start it",
          "Dashboard lights look dim or flicker",
          "Electronics reset or behave strangely",
          "The car has needed a jump start recently",
        ],
      },
      { type: "h2", text: "What to do when it happens" },
      {
        type: "p",
        text: "If your car will not start, avoid repeatedly turning the key, which can drain the battery further. Call a mobile recovery team who can test the battery, jump start the car, and replace the battery on the spot if needed.",
      },
      { type: "h2", text: "Prevention tips" },
      {
        type: "ul",
        items: [
          "Have the battery tested before the peak summer heat",
          "Park in shade or covered parking where possible",
          "Do not leave lights or electronics on when the engine is off",
        ],
      },
      {
        type: "p",
        text: "If you are already stuck, Fast Track Recovery offers 24/7 jump start and battery replacement across the UAE. One call and we come to you.",
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
