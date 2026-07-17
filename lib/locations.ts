// Rich, unique content per emirate. Drives /locations and /locations/[slug].
// Local landmarks and areas make each page genuinely useful and rank-worthy.

export interface Emirate {
  slug: string;
  name: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  areas: string[];
  faqs: { q: string; a: string }[];
}

export const locations: Emirate[] = [
  {
    slug: "dubai",
    name: "Dubai",
    image: "/images/hero-flatbed-dubai.png",
    metaTitle: "Car Towing & Recovery in Dubai | 24/7 Near You",
    metaDescription:
      "24/7 car towing and recovery in Dubai. Fast help on Sheikh Zayed Road, Downtown, Marina, Deira and across the city. Call Fast Track Recovery now.",
    intro:
      "From Sheikh Zayed Road to Downtown, Dubai Marina, Deira and Business Bay, breakdowns happen everywhere in Dubai. Based at Dubai Festival City, our team reaches you fast anywhere in the emirate for towing, recovery and roadside help, 24 hours a day.",
    areas: [
      "Sheikh Zayed Road",
      "Downtown Dubai",
      "Dubai Marina & JLT",
      "Deira & Bur Dubai",
      "Business Bay",
      "Dubai Festival City",
    ],
    faqs: [
      {
        q: "Do you cover all of Dubai?",
        a: "Yes. From Sheikh Zayed Road and Downtown to the Marina, Deira and the outer communities, we cover the whole of Dubai around the clock.",
      },
      {
        q: "How quickly can you reach me in Dubai?",
        a: "We dispatch the nearest truck immediately. With our Dubai Festival City base, arrival times across the city are fast, day or night.",
      },
    ],
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    image: "/images/flatbed-roadside.jpg",
    metaTitle: "Car Towing & Recovery in Abu Dhabi | 24/7 Near You",
    metaDescription:
      "24/7 car towing and recovery in Abu Dhabi. Fast roadside help on the Corniche, Khalifa City, Yas Island and Mussafah. Call Fast Track Recovery now.",
    intro:
      "Whether you break down on the Corniche, in Khalifa City, on Yas Island or out in Mussafah, our team provides fast towing and roadside assistance across Abu Dhabi. Cars, SUVs, vans and bikes recovered safely, any time of day or night.",
    areas: [
      "Abu Dhabi Corniche",
      "Khalifa City",
      "Yas Island & Saadiyat",
      "Mussafah",
      "Al Reem Island",
      "Airport Road",
    ],
    faqs: [
      {
        q: "Do you operate across Abu Dhabi?",
        a: "Yes. We cover Abu Dhabi city and surrounding areas including Khalifa City, Yas Island, Mussafah and the Corniche, 24/7.",
      },
      {
        q: "Can you recover my car to a garage in Abu Dhabi?",
        a: "Yes. We recover your vehicle to your home, a workshop of your choice, or a trusted garage anywhere in Abu Dhabi.",
      },
    ],
  },
  {
    slug: "sharjah",
    name: "Sharjah",
    image: "/images/hero-flatbed-dubai.png",
    metaTitle: "Car Towing & Recovery in Sharjah | 24/7 Near You",
    metaDescription:
      "24/7 car towing and recovery in Sharjah. Fast help in Al Nahda, Al Majaz, Muwaileh and the Industrial Area. Call Fast Track Recovery now.",
    intro:
      "Sharjah traffic and busy industrial roads mean breakdowns are common. From Al Nahda and Al Majaz to Muwaileh and the Industrial Area, our team reaches you quickly for towing, battery, tyre and fuel help across the emirate.",
    areas: [
      "Al Nahda",
      "Al Majaz",
      "Muwaileh",
      "Industrial Area",
      "University City",
      "Al Khan",
    ],
    faqs: [
      {
        q: "Do you cover Sharjah Industrial Area?",
        a: "Yes. We regularly assist in the Industrial Area, Muwaileh and across Sharjah for breakdowns, towing and roadside help.",
      },
      {
        q: "Can you help during Sharjah rush hour?",
        a: "Yes. We operate 24/7 and are used to reaching stranded drivers safely even in Sharjah's heaviest traffic.",
      },
    ],
  },
  {
    slug: "ajman",
    name: "Ajman",
    image: "/images/flatbed-roadside.jpg",
    metaTitle: "Car Towing & Recovery in Ajman | 24/7 Near You",
    metaDescription:
      "24/7 car towing and recovery in Ajman. Fast roadside help in Al Nuaimiya, Al Jurf and along the Corniche. Call Fast Track Recovery now.",
    intro:
      "Our team provides fast, reliable towing and roadside assistance throughout Ajman, from Al Nuaimiya and Al Jurf to the Corniche and Emirates City. Whatever the problem, one call gets help on the way, day or night.",
    areas: [
      "Al Nuaimiya",
      "Al Jurf",
      "Ajman Corniche",
      "Emirates City",
      "Al Rashidiya",
      "Al Zahra",
    ],
    faqs: [
      {
        q: "Do you cover all of Ajman?",
        a: "Yes. From Al Nuaimiya and Al Jurf to the Corniche and Emirates City, we cover the whole emirate around the clock.",
      },
      {
        q: "Can you tow between Ajman and other emirates?",
        a: "Yes. We recover your vehicle within Ajman or to a destination in any other emirate you choose.",
      },
    ],
  },
  {
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    image: "/images/hero-flatbed-dubai.png",
    metaTitle: "Car Towing & Recovery in Ras Al Khaimah | 24/7 Near You",
    metaDescription:
      "24/7 car towing and recovery in Ras Al Khaimah. Fast help in Al Nakheel, Al Hamra and Al Marjan Island. Call Fast Track Recovery now.",
    intro:
      "From RAK city and Al Nakheel to Al Hamra and Al Marjan Island, our team delivers dependable towing and roadside assistance across Ras Al Khaimah. Cars, SUVs, vans and bikes recovered safely, whenever you need us.",
    areas: [
      "RAK City",
      "Al Nakheel",
      "Al Hamra",
      "Al Marjan Island",
      "Al Dhait",
      "Julphar",
    ],
    faqs: [
      {
        q: "Do you cover Ras Al Khaimah tourist areas?",
        a: "Yes. We assist across RAK including Al Hamra and Al Marjan Island, as well as the city and residential areas.",
      },
      {
        q: "Is help available at night in RAK?",
        a: "Yes. We operate 24/7 across Ras Al Khaimah, including late nights and public holidays.",
      },
    ],
  },
  {
    slug: "fujairah",
    name: "Fujairah",
    image: "/images/flatbed-roadside.jpg",
    metaTitle: "Car Towing & Recovery in Fujairah | 24/7 Near You",
    metaDescription:
      "24/7 car towing and recovery in Fujairah. Fast roadside help in Fujairah City, Dibba and along the mountain roads. Call Fast Track Recovery now.",
    intro:
      "Fujairah's mountain roads and coastal routes can be tough on vehicles. From Fujairah City to Dibba and Al Faseel, our team provides safe towing and roadside recovery across the emirate, day and night.",
    areas: [
      "Fujairah City",
      "Dibba",
      "Al Faseel",
      "Sakamkam",
      "Al Gurfah",
      "Mountain roads",
    ],
    faqs: [
      {
        q: "Can you recover a car on Fujairah's mountain roads?",
        a: "Yes. Our team is experienced with Fujairah's mountain and coastal routes and recovers vehicles safely from difficult spots.",
      },
      {
        q: "Do you cover Dibba and the coast?",
        a: "Yes. We assist across Fujairah including Dibba, Al Faseel and the coastal areas, 24 hours a day.",
      },
    ],
  },
  {
    slug: "umm-al-quwain",
    name: "Umm Al Quwain",
    image: "/images/hero-flatbed-dubai.png",
    metaTitle: "Car Towing & Recovery in Umm Al Quwain | 24/7 Near You",
    metaDescription:
      "24/7 car towing and recovery in Umm Al Quwain. Fast help in UAQ city, Al Salamah and Falaj Al Mualla. Call Fast Track Recovery now.",
    intro:
      "Across Umm Al Quwain, from the city and Al Salamah to Falaj Al Mualla, our team is ready with fast towing and roadside assistance. Whatever leaves you stranded, one call brings reliable help to your location.",
    areas: [
      "UAQ City",
      "Al Salamah",
      "Falaj Al Mualla",
      "Al Raas",
      "King Faisal Road",
      "Emirates Road",
    ],
    faqs: [
      {
        q: "Do you cover Umm Al Quwain fully?",
        a: "Yes. We cover UAQ city, Al Salamah, Falaj Al Mualla and the surrounding roads around the clock.",
      },
      {
        q: "Can you help on Emirates Road near UAQ?",
        a: "Yes. We regularly assist on Emirates Road and the main routes through Umm Al Quwain.",
      },
    ],
  },
  {
    slug: "al-ain",
    name: "Al Ain",
    image: "/images/flatbed-roadside.jpg",
    metaTitle: "Car Towing & Recovery in Al Ain | 24/7 Near You",
    metaDescription:
      "24/7 car towing and recovery in Al Ain. Fast roadside help in Al Jimi, Al Muwaiji, Al Towayya and Hili. Call Fast Track Recovery now.",
    intro:
      "In Al Ain, from Al Jimi and Al Muwaiji to Al Towayya and Hili, our team provides dependable towing and roadside recovery. Cars, SUVs, vans and bikes handled safely across the Garden City, any hour of the day.",
    areas: [
      "Al Jimi",
      "Al Muwaiji",
      "Al Towayya",
      "Hili",
      "Al Mutawaa",
      "Al Ain city centre",
    ],
    faqs: [
      {
        q: "Do you cover all of Al Ain?",
        a: "Yes. From Al Jimi and Hili to Al Towayya and the city centre, we cover the whole of Al Ain, 24/7.",
      },
      {
        q: "Can you tow from Al Ain to Abu Dhabi or Dubai?",
        a: "Yes. We recover your vehicle within Al Ain or to a destination in any other emirate you need.",
      },
    ],
  },
];

export function getLocation(slug: string): Emirate | undefined {
  return locations.find((l) => l.slug === slug);
}
