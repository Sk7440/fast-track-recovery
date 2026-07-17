// Rich, unique content for each service. Drives /services and /services/[slug].
// Unique copy per service matters for SEO (thin, duplicated pages do not rank).

export type ServiceIcon =
  | "Truck"
  | "Lifebuoy"
  | "BatteryCharging"
  | "Tire"
  | "GasPump"
  | "LockKey"
  | "Wrench"
  | "Drop";

export interface Service {
  slug: string;
  name: string;
  short: string;
  icon: ServiceIcon;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  included: string[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: "car-towing",
    name: "Car Towing & Recovery",
    short: "Flatbed recovery for cars, SUVs, vans, bikes and light trucks.",
    icon: "Truck",
    image: "/images/4522fd78-23ae-4da6-bdaa-fc84942d234b.jpeg",
    imageAlt: "Fast Track Recovery flatbed tow truck loading a car at the workshop",
    metaTitle: "Car Towing & Recovery in Dubai & UAE | 24/7 Flatbed Service",
    metaDescription:
      "24/7 car towing and vehicle recovery across the UAE. Safe flatbed transport for cars, SUVs, vans, bikes and light trucks. Call Fast Track Recovery now.",
    intro:
      "Whether your car has broken down, been in an accident or simply will not start, our flatbed trucks recover it safely and take it wherever you need. We move cars, SUVs, vans, motorbikes and light trucks across the UAE, day and night.",
    included: [
      "Modern flatbed trucks that keep your vehicle damage free",
      "Recovery after breakdowns, accidents and engine failure",
      "Transport to your home, garage or dealership",
      "Cars, SUVs, vans, motorbikes and light trucks",
      "24/7 dispatch with fast arrival times",
    ],
    faqs: [
      {
        q: "Can you tow my car after an accident?",
        a: "Yes. We recover accident-damaged vehicles safely onto a flatbed and transport them to your chosen garage or home anywhere in the UAE.",
      },
      {
        q: "Do you tow SUVs and vans?",
        a: "Yes. Our flatbed trucks handle cars, SUVs, vans, motorbikes and light trucks. Just tell us your vehicle when you call.",
      },
      {
        q: "Where will you take my vehicle?",
        a: "Wherever you need, whether that is your home, a workshop of your choice, or a dealership. You decide the destination.",
      },
    ],
  },
  {
    slug: "roadside-assistance",
    name: "Roadside Assistance",
    short: "24/7 breakdown help wherever you are stranded.",
    icon: "Lifebuoy",
    image: "/images/service-roadside-assistance.jpg",
    imageAlt: "Roadside assistance for a broken down car with the Dubai skyline behind",
    metaTitle: "24/7 Roadside Assistance in Dubai & UAE | Fast Track Recovery",
    metaDescription:
      "Stranded on the road? Get 24/7 roadside assistance across the UAE for breakdowns, dead batteries, flat tyres, fuel and lockouts. Call now for fast help.",
    intro:
      "A breakdown never happens at a good time. Our roadside team comes to you fast, diagnoses the problem on the spot, and either gets you moving again or arranges recovery. One number covers every roadside emergency.",
    included: [
      "On-the-spot help for most common breakdowns",
      "Battery jump start and replacement",
      "Flat tyre change and puncture repair",
      "Emergency fuel delivery and lockout help",
      "Recovery arranged if your vehicle cannot be fixed roadside",
    ],
    faqs: [
      {
        q: "What counts as roadside assistance?",
        a: "Anything that leaves you stranded: a dead battery, flat tyre, empty tank, lockout or breakdown. We handle all of these and recover the car if needed.",
      },
      {
        q: "How fast can you reach me?",
        a: "We dispatch the nearest available team the moment you call, so help reaches you as quickly as possible, any time of day or night.",
      },
      {
        q: "Do you help on highways?",
        a: "Yes. We assist on highways, city roads and residential areas across all seven emirates, with safe handling in busy traffic.",
      },
    ],
  },
  {
    slug: "battery-jump-start",
    name: "Battery Jump Start",
    short: "Dead battery? We jump start or replace it on the spot.",
    icon: "BatteryCharging",
    image: "/images/pexels-max-3737334-5562431.jpg",
    imageAlt: "Jumper cables connected to a car battery for a jump start",
    metaTitle: "Car Battery Jump Start & Replacement in UAE | 24/7 Service",
    metaDescription:
      "Dead car battery? Fast Track Recovery offers 24/7 jump start and battery replacement across the UAE. Fast, mobile service that comes to you. Call now.",
    intro:
      "UAE heat is hard on batteries, and a dead one can strike without warning. We come to you with the right equipment to jump start your car in minutes, and can supply and fit a new battery on the spot if yours is finished.",
    included: [
      "Fast mobile jump start at your location",
      "Battery testing to check if it holds charge",
      "New battery supply and fitting if needed",
      "Safe handling for modern and start-stop systems",
      "Available 24/7, including in extreme heat",
    ],
    faqs: [
      {
        q: "My car won't start, is it the battery?",
        a: "Often yes, especially in summer. We test the battery on arrival and either jump start it or replace it if it can no longer hold a charge.",
      },
      {
        q: "Can you supply a new battery?",
        a: "Yes. If your battery is beyond a jump start, we can supply and fit a suitable replacement on the spot so you are not left waiting.",
      },
      {
        q: "Is a jump start safe for my car?",
        a: "Yes. Our team jump starts safely, including for modern vehicles with sensitive electronics and start-stop technology.",
      },
    ],
  },
  {
    slug: "flat-tyre",
    name: "Flat Tyre Change",
    short: "Fast tyre change and puncture repair roadside.",
    icon: "Tire",
    image: "/images/pexels-artem-balashevsky-651916235-22880409.jpg",
    imageAlt: "Close-up of a flat tyre on a car needing a roadside change",
    metaTitle: "Flat Tyre Change & Puncture Repair in UAE | 24/7 Roadside",
    metaDescription:
      "Flat tyre on the road? Get a 24/7 mobile tyre change and puncture repair anywhere in the UAE. Fast Track Recovery comes to you. Call now.",
    intro:
      "A flat tyre on a busy road is stressful and unsafe to fix yourself. Our team reaches you quickly, fits your spare or repairs the puncture, and gets you back on the road, so you never have to change a wheel in traffic again.",
    included: [
      "Fast roadside tyre change with your spare",
      "Puncture repair where the tyre allows",
      "Safe handling in traffic and on highways",
      "Help if you have no usable spare, we recover the car",
      "Available around the clock across the UAE",
    ],
    faqs: [
      {
        q: "I don't have a spare tyre, can you still help?",
        a: "Yes. If you have no usable spare, we can recover your vehicle on a flatbed to the nearest tyre shop or a workshop of your choice.",
      },
      {
        q: "Can you repair the puncture or only change the wheel?",
        a: "Where the tyre is safely repairable we can patch it roadside. If it is not, we fit your spare or arrange a replacement.",
      },
      {
        q: "Is it safe to drive on a flat to a garage?",
        a: "No, driving on a flat can damage the wheel and is unsafe. Call us and we will change or recover it properly.",
      },
    ],
  },
  {
    slug: "fuel-delivery",
    name: "Fuel Delivery",
    short: "Ran out of fuel? We bring petrol or diesel to you.",
    icon: "GasPump",
    image: "/images/service-fuel-delivery.jpg",
    imageAlt: "Fast Track Recovery petrol delivery van refuelling a car in Dubai",
    metaTitle: "Emergency Fuel Delivery in Dubai & UAE | 24/7 Petrol & Diesel",
    metaDescription:
      "Out of fuel on the road? Fast Track Recovery delivers emergency petrol or diesel to you anywhere in the UAE, 24/7. Call now and stay with your car.",
    intro:
      "Running out of fuel on a UAE motorway is more common than you would think. Instead of walking to a station in the heat, call us. We bring enough petrol or diesel to get you to the nearest pump, wherever you are stranded.",
    included: [
      "Emergency petrol or diesel delivered to your car",
      "Enough fuel to reach the nearest station",
      "Fast response on highways and city roads",
      "No need to leave your vehicle unattended",
      "Available 24 hours a day across the UAE",
    ],
    faqs: [
      {
        q: "How much fuel do you bring?",
        a: "We bring enough to get you safely to the nearest petrol station. You can then fill up as normal.",
      },
      {
        q: "Do you deliver both petrol and diesel?",
        a: "Yes. Tell us your fuel type when you call and we bring the correct one for your vehicle.",
      },
      {
        q: "Can you reach me on the highway?",
        a: "Yes. We deliver fuel on highways, city roads and residential areas across all seven emirates.",
      },
    ],
  },
  {
    slug: "car-lockout",
    name: "Car Lockout Service",
    short: "Locked your keys inside? We get you back in.",
    icon: "LockKey",
    image: "/images/pexels-mix-and-match-studio-2662809-4930676.jpg",
    imageAlt: "Hand holding a car key next to a locked car door",
    metaTitle: "Car Lockout Service in Dubai & UAE | 24/7 Unlock Assistance",
    metaDescription:
      "Locked your keys inside the car? Fast Track Recovery offers 24/7 lockout and unlock assistance across the UAE. Fast, careful help. Call now.",
    intro:
      "Locking your keys inside the car, especially with the engine running or a child inside, is an emergency. Our team reaches you quickly and works to open your vehicle carefully, without damage, so you can get on with your day.",
    included: [
      "Careful vehicle opening without damage",
      "Priority response when a child or pet is inside",
      "Help when keys are locked in or lost",
      "Support for most common vehicle types",
      "Available 24/7 across the UAE",
    ],
    faqs: [
      {
        q: "My keys are locked inside with the engine on, can you help fast?",
        a: "Yes, this is an emergency and we prioritise it. Call immediately and stay with your vehicle while our team reaches you.",
      },
      {
        q: "Will opening the car damage it?",
        a: "Our team works carefully to open vehicles without damage using the right techniques for your car.",
      },
      {
        q: "What if I have lost my keys completely?",
        a: "We can still help you gain access, and can recover the vehicle to a dealer or locksmith if a new key is required.",
      },
    ],
  },
  {
    slug: "garage-services",
    name: "Garage & Workshop",
    short: "Repairs and servicing through our trusted garage network.",
    icon: "Wrench",
    image: "/images/pexels-artempodrez-8986132.jpg",
    imageAlt: "Car raised on a workshop lift for repairs and servicing",
    metaTitle: "Garage & Workshop Services in UAE | Repairs via Fast Track",
    metaDescription:
      "Need repairs after a breakdown? Fast Track Recovery connects you to a trusted garage network in the UAE and recovers your car straight to the workshop.",
    intro:
      "Recovery is only half the job. When your vehicle needs real repairs, we recover it directly to a trusted workshop in our network for diagnostics, servicing and fixes, so you deal with one company from breakdown to back on the road.",
    included: [
      "Recovery straight to a trusted workshop",
      "Diagnostics and mechanical repairs",
      "Servicing and general maintenance",
      "Honest advice on what your car needs",
      "One contact from breakdown to repair",
    ],
    faqs: [
      {
        q: "Can you take my car to a garage after towing it?",
        a: "Yes. We recover your vehicle and can deliver it directly to a workshop in our trusted network, or to a garage of your choice.",
      },
      {
        q: "What kind of repairs can be arranged?",
        a: "From diagnostics and mechanical repairs to routine servicing, our network covers most common vehicle needs.",
      },
      {
        q: "Do I have to use your garage?",
        a: "No. You are always free to choose your own workshop or dealership. We simply offer a trusted option if you need one.",
      },
    ],
  },
  {
    slug: "car-wash",
    name: "Car Wash",
    short: "Convenient car wash and cleaning add-on.",
    icon: "Drop",
    image: "/images/pexels-helen1-10446281.jpg",
    imageAlt: "Car going through an automatic car wash tunnel",
    metaTitle: "Car Wash & Cleaning Service in UAE | Fast Track Recovery",
    metaDescription:
      "Add a convenient car wash and cleaning to your service with Fast Track Recovery in the UAE. Keep your vehicle looking its best. Call to arrange.",
    intro:
      "Alongside recovery and roadside help, we offer a convenient car wash and cleaning service to keep your vehicle looking its best. A handy add-on when your car is already with us, or as a standalone request.",
    included: [
      "Exterior wash and cleaning",
      "Convenient add-on to any recovery job",
      "Suitable for cars, SUVs and vans",
      "Simple to arrange with one call",
      "Part of our complete vehicle service",
    ],
    faqs: [
      {
        q: "Can I add a car wash to a recovery job?",
        a: "Yes. Let us know when you call and we can arrange a wash and clean as part of your service.",
      },
      {
        q: "Is the car wash available on its own?",
        a: "Yes, you can request a car wash as a standalone service. Just call us to arrange a convenient time.",
      },
      {
        q: "What vehicles do you wash?",
        a: "We clean cars, SUVs and vans as part of our complete vehicle service.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
