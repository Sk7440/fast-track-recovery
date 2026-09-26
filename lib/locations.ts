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
  details: string[];
  faqs: { q: string; a: string }[];
}

export const locations: Emirate[] = [
  {
    slug: "dubai",
    name: "Dubai",
    image: "/images/loc-dubai.webp",
    metaTitle: "Car Towing & Recovery in Dubai | Fast Track Recovery",
    metaDescription:
      "24/7 car towing and recovery in Dubai. Fast help on Sheikh Zayed Road, Downtown, Marina, Deira and across the city. Call Fast Track Recovery now.",
    intro:
      "From Sheikh Zayed Road to Downtown, Dubai Marina, Deira and Business Bay, breakdowns happen everywhere in Dubai. Based at Dubai Festival City, our team reaches you fast anywhere in the emirate for towing, recovery and roadside help, 24 hours a day.",
    areas: [
      "Sheikh Zayed Road (E11)",
      "Downtown Dubai & Business Bay",
      "Dubai Marina, JLT & JBR",
      "Deira, Bur Dubai & Al Rigga",
      "Dubai Festival City & Al Kheeran",
      "Al Barsha, JVC & Motor City",
    ],
    details: [
      "Navigating a car breakdown in Dubai demands immediate response, particularly on major thoroughfares like Sheikh Zayed Road (E11), Al Khail Road (E44), and Sheikh Mohammed Bin Zayed Road (E311). High-speed multi-lane traffic requires safe vehicle positioning and prompt arrival. Operating out of our primary dispatch hub at Dubai Festival City Mall, Fast Track Recovery guarantees rapid response times across all key Dubai sectors.",
      "Our flatbed tow trucks are engineered for damage-free transport of all vehicle classes—including sports cars with low ground clearance, luxury sedans, heavy 4x4 SUVs, electric vehicles, and commercial light trucks. Whether your engine has overheated in summer heat, your battery died in an underground parking garage in Dubai Marina, or you suffered a puncture near Downtown Dubai, our certified recovery operators handle your car with extreme care.",
      "In addition to emergency towing, we offer full roadside assistance in Dubai including mobile battery jump starts, on-site replacement, flat tyre changing, fuel top-ups, and non-destructive car lockout services. We can deliver your vehicle directly to your home residence, authorized dealership service centers, or trusted repair workshops anywhere across Dubai and neighboring emirates.",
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
    image: "/images/loc-abu-dhabi.webp",
    metaTitle: "Car Towing & Recovery Abu Dhabi | Fast Track Recovery",
    metaDescription:
      "24/7 car towing and recovery in Abu Dhabi. Fast roadside help on the Corniche, Khalifa City, Yas Island and Mussafah. Call Fast Track Recovery now.",
    intro:
      "Whether you break down on the Corniche, in Khalifa City, on Yas Island or out in Mussafah, our team provides fast towing and roadside assistance across Abu Dhabi. Cars, SUVs, vans and bikes recovered safely, any time of day or night.",
    areas: [
      "Abu Dhabi Corniche & Al Khalidiyah",
      "Khalifa City & Masdar City",
      "Yas Island & Saadiyat Island",
      "Mussafah Industrial Area",
      "Al Reem Island & Al Maryah",
      "Airport Road & Sheikh Zayed Grand Mosque Area",
    ],
    details: [
      "Abu Dhabi spans vast highway distances linking urban hubs like the Corniche and Yas Island to industrial districts like Mussafah and residential sectors in Khalifa City. A vehicular breakdown on Abu Dhabi-Dubai Highway (E11) or Sheikh Khalifa Bin Zayed Highway (E12) requires quick coordination to ensure driver safety and avoid heavy traffic fines.",
      "Fast Track Recovery maintains active recovery fleets servicing Abu Dhabi 24 hours a day, 7 days a week. Our operators are familiar with all major landmarks, residential complexes, and commercial districts. We specialize in flatbed towing, inter-emirate vehicle transport, emergency jump-starts, battery replacements, and flat tyre repairs tailored for Abu Dhabi motorists.",
      "Whether you need your vehicle towed to an agency garage in Mussafah or safely transported back to Dubai or Sharjah, our transparent pricing and prompt dispatch ensure you receive stress-free service regardless of your location in the capital.",
    ],
    faqs: [
      {
        q: "What is the phone number for car recovery in Abu Dhabi?",
        a: "Call Fast Track Recovery on 052 210 4350 or WhatsApp the same number for immediate car towing and recovery anywhere in Abu Dhabi, 24/7.",
      },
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
    image: "/images/loc-sharjah.webp",
    metaTitle: "Car Towing & Recovery Sharjah | Fast Track Recovery",
    metaDescription:
      "24/7 car towing and recovery in Sharjah. Fast help in Al Nahda, Al Majaz, Muwaileh and the Industrial Area. Call Fast Track Recovery now.",
    intro:
      "Sharjah traffic and busy industrial roads mean breakdowns are common. From Al Nahda and Al Majaz to Muwaileh and the Industrial Area, our team reaches you quickly for towing, battery, tyre and fuel help across the emirate.",
    areas: [
      "Al Nahda & Al Taawun",
      "Al Majaz & Corniche Street",
      "Muwaileh & University City",
      "Sharjah Industrial Areas 1-17",
      "Al Khan & Al Qasimia",
      "Al Dhaid Road & Sheikh Mohammed Bin Zayed Road",
    ],
    details: [
      "Sharjah features some of the highest traffic density corridors in the Northern Emirates, connecting residential sectors like Al Nahda and Al Majaz with major commercial zones and University City. A vehicle breakdown during peak rush hours or on busy industrial routes demands swift, professional towing intervention.",
      "Our Sharjah breakdown recovery units are strategically stationed near main traffic arteries to provide fast arrival times. We handle flatbed recovery for accident-damaged vehicles, mechanical breakdowns, transmission locks, and dead batteries across Sharjah Industrial Areas 1 to 17.",
      "From simple roadside tyre changes on Al Taawun Street to full vehicle transport between Sharjah and Dubai, Fast Track Recovery offers 24/7 assistance backed by upfront pricing and polite customer service.",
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
    image: "/images/loc-ajman.webp",
    metaTitle: "Car Towing & Recovery Ajman | Fast Track Recovery",
    metaDescription:
      "24/7 car towing and recovery in Ajman. Fast roadside help in Al Nuaimiya, Al Jurf and along the Corniche. Call Fast Track Recovery now.",
    intro:
      "Our team provides fast, reliable towing and roadside assistance throughout Ajman, from Al Nuaimiya and Al Jurf to the Corniche and Emirates City. Whatever the problem, one call gets help on the way, day or night.",
    areas: [
      "Al Nuaimiya 1, 2 & 3",
      "Al Jurf Industrial Area",
      "Ajman Corniche Road",
      "Emirates City & Sheikh Maktoum Bin Rashid Street",
      "Al Rashidiya & Al Bustan",
      "Al Zahra & Hamriyah Border",
    ],
    details: [
      "Ajman's coastal and urban layout means drivers frequently travel between Al Nuaimiya, Al Jurf, and neighboring emirates. Vehicle issues like overheated radiators, flat tyres, or dead starter batteries can occur unexpectedly along Ajman Corniche or main arterial routes.",
      "Fast Track Recovery provides complete 24-hour car towing and recovery coverage in Ajman. Our modern flatbed fleet ensures your vehicle is loaded without any bumper contact or wheel rim damage, transporting it to your designated home address or local workshop.",
      "We also provide rapid roadside jump-starts, battery replacements, emergency petrol delivery, and lockout help throughout Ajman. Drivers count on our transparent rates and immediate WhatsApp location response.",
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
    image: "/images/loc-ras-al-khaimah.webp",
    metaTitle: "Car Towing & Recovery RAK | Fast Track Recovery",
    metaDescription:
      "24/7 car towing and recovery in Ras Al Khaimah. Fast help in Al Nakheel, Al Hamra and Al Marjan Island. Call Fast Track Recovery now.",
    intro:
      "From RAK city and Al Nakheel to Al Hamra and Al Marjan Island, our team delivers dependable towing and roadside assistance across Ras Al Khaimah. Cars, SUVs, vans and bikes recovered safely, whenever you need us.",
    areas: [
      "RAK City & Al Nakheel",
      "Al Hamra Village",
      "Al Marjan Island",
      "Al Dhait North & South",
      "Jebel Jais Mountain Road Corridor",
      "Julphar & Khuzam",
    ],
    details: [
      "Ras Al Khaimah is renowned for scenic coastal resorts like Al Marjan Island and challenging mountain terrain near Jebel Jais. Long-distance driving and mountain ascents can strain vehicle cooling systems, tyres, and brakes, leading to unexpected roadside breakdowns.",
      "Fast Track Recovery operates 24/7 vehicle towing services across all sectors of Ras Al Khaimah. Our specialized flatbed trucks are capable of recovering vehicles from mountain inclines, resort parking areas, highway corridors, and residential neighborhoods.",
      "If you experience a flat tyre, dead battery, or mechanical fault anywhere in RAK, our dispatch team coordinates fast recovery to your preferred workshop or home anywhere in the UAE.",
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
    image: "/images/loc-fujairah.webp",
    metaTitle: "Car Towing & Recovery Fujairah | Fast Track Recovery",
    metaDescription:
      "24/7 car towing and recovery in Fujairah. Fast roadside help in Fujairah City, Dibba and along the mountain roads. Call Fast Track Recovery now.",
    intro:
      "Fujairah's mountain roads and coastal routes can be tough on vehicles. From Fujairah City to Dibba and Al Faseel, our team provides safe towing and roadside recovery across the emirate, day and night.",
    areas: [
      "Fujairah City Centre",
      "Dibba Al Fujairah",
      "Al Faseel & Corniche",
      "Sakamkam & Industrial Area",
      "Al Gurfah & Merashid",
      "Wadi Ham & Mountain Passes",
    ],
    details: [
      "Fujairah's unique geography features coastal highways along the Gulf of Oman and mountain passes through the Hajar mountain range. Highway driving through wadis and winding roads can lead to tyre punctures, brake wear, and engine overheating.",
      "Fast Track Recovery provides specialized 24/7 flatbed recovery throughout Fujairah, Dibba, and surrounding mountain routes. Our operators possess extensive experience securing vehicles on incline terrain and executing safe highway winching.",
      "Whether you are a local resident or visiting Fujairah for the weekend, our team provides immediate assistance for towing, jump starts, tyre changes, and emergency fuel delivery.",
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
    image: "/images/loc-umm-al-quwain.webp",
    metaTitle: "Car Towing & Recovery UAQ | Fast Track Recovery",
    metaDescription:
      "24/7 car towing and recovery in Umm Al Quwain. Fast help in UAQ city, Al Salamah and Falaj Al Mualla. Call Fast Track Recovery now.",
    intro:
      "Across Umm Al Quwain, from the city and Al Salamah to Falaj Al Mualla, our team is ready with fast towing and roadside assistance. Whatever leaves you stranded, one call brings reliable help to your location.",
    areas: [
      "UAQ City Centre & Old Town",
      "Al Salamah 1, 2 & 3",
      "Falaj Al Mualla",
      "Al Raas & Marine Club Area",
      "King Faisal Road Corridor",
      "Emirates Road (E611) & E11 Passages",
    ],
    details: [
      "Umm Al Quwain serves as a crucial transit emirate connecting Dubai and Sharjah to the northern destinations of RAK and Fujairah via Emirates Road (E611) and Sheikh Mohammed Bin Zayed Road (E311).",
      "A breakdown in Umm Al Quwain requires prompt roadside response to ensure driver safety along high-speed corridors. Fast Track Recovery provides 24-hour flatbed towing and emergency assistance across UAQ city, Al Salamah, and inland zones like Falaj Al Mualla.",
      "We deliver prompt battery jump starts, mobile tyre replacements, fuel drops, and damage-free vehicle recovery to your desired destination anywhere in the UAE.",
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
    image: "/images/loc-al-ain.webp",
    metaTitle: "Car Towing & Recovery Al Ain | Fast Track Recovery",
    metaDescription:
      "24/7 car towing and recovery in Al Ain. Fast roadside help in Al Jimi, Al Muwaiji, Al Towayya and Hili. Call Fast Track Recovery now.",
    intro:
      "In Al Ain, from Al Jimi and Al Muwaiji to Al Towayya and Hili, our team provides dependable towing and roadside recovery. Cars, SUVs, vans and bikes handled safely across the Garden City, any hour of the day.",
    areas: [
      "Al Jimi & Civic Centre",
      "Al Muwaiji & Al Maqam",
      "Al Towayya & Zakher",
      "Hili & Sanaiya Industrial Zone",
      "Jebel Hafeet Mountain Road",
      "Al Ain City Centre & Green Mubazzarah",
    ],
    details: [
      "Al Ain, known as the Garden City of the UAE, features broad avenues, extensive suburban districts, and the landmark Jebel Hafeet mountain highway. Desert climate conditions and high summer temperatures place heavy strain on car batteries, radiators, and tyres.",
      "Fast Track Recovery delivers round-the-clock vehicle recovery and roadside assistance across all Al Ain districts—including Al Jimi, Al Muwaiji, Hili, Sanaiya, and Jebel Hafeet. Our flatbed tow trucks are fully equipped to transport cars, 4x4s, and motorcycles safely.",
      "Whether you need a local tow to a Sanaiya workshop or long-distance transport from Al Ain to Abu Dhabi or Dubai, our operators deliver professional, affordable service 24 hours a day.",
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
