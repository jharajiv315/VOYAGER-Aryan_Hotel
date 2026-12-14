export type RoomCategory = "all" | "rooms" | "suites" | "residence";

export interface RoomType {
  id: string;
  category: Exclude<RoomCategory, "all">;
  name: string;
  subtitle: string;
  pricePerNight: number;
  sizeSqm: number;
  bed: string;
  occupancy: string;
  view: string;
  smoking: string;
  breakfast: string;
  floors: string;
  image: string;
  description: string;
  highlights: string[];
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subline: string;
  image: string;
  alt: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "suite",
    eyebrow: "42 MERCER AVENUE · ARCHITECTURAL HOTEL",
    headline: "Find Your Quiet Stay at Aryan Hotel.",
    subline:
      "Sixty-four limestone and smoked-oak rooms steps from the riverfront galleries, built for unhurried rest and direct stays.",
    image: "/images/hero-suite.jpg",
    alt: "Aryan Hotel master suite with dark walnut paneling and low linen bed at dusk",
    caption: "Master Corner Suite · Floor 8",
  },
  {
    id: "lobby",
    eyebrow: "TRAVERTINE COURTYARD · ARRIVAL LOUNGE",
    headline: "Light, Stone, and Measured Calm.",
    subline:
      "Private courtyard check-in, warm indirect lighting, and 24-hour host service from the moment your car arrives.",
    image: "/images/hero-lobby.jpg",
    alt: "Aryan Hotel limestone courtyard lobby with natural afternoon light",
    caption: "Travertine Arrival Lounge · Ground Level",
  },
];

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  icon: "location" | "calm" | "host" | "rates";
}

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: "location",
    title: "Mercer District Address",
    description:
      "Three blocks from the riverfront galleries and eight minutes from Central Station.",
    icon: "location",
  },
  {
    id: "calm",
    title: "Acoustic & Material Calm",
    description:
      "Triple-glazed bronze windows, smoked oak joinery, and Belgian linen bedding in every room.",
    icon: "calm",
  },
  {
    id: "host",
    title: "24-Hour Floor Hosts",
    description:
      "A single point of contact for airport transfers, private dining, and late checkouts.",
    icon: "host",
  },
  {
    id: "rates",
    title: "Direct Booking Terms",
    description:
      "Conservatory breakfast included and complimentary date changes up to 48 hours prior.",
    icon: "rates",
  },
];

export const ROOMS: RoomType[] = [
  {
    id: "deluxe-king",
    category: "rooms",
    name: "Deluxe King Room",
    subtitle: "Smoked oak joinery & quiet courtyard aspect",
    pricePerNight: 280,
    sizeSqm: 34,
    bed: "1 King Bed",
    occupancy: "2 Adults",
    view: "Courtyard View",
    smoking: "Non-Smoking",
    breakfast: "Included",
    floors: "Floors 2–4",
    image: "/images/room-deluxe.jpg",
    description:
      "Proportioned around a solid travertine writing desk, sheer oatmeal drapery, and a walk-in rain shower clad in honed limestone.",
    highlights: [
      "Custom king mattress with 400-thread-count Belgian linen",
      "Acoustic triple-glazed bronze casement windows",
      "Monolithic travertine desk with 10 Gbps wired and wireless fiber",
      "Walk-in limestone rain shower and heated stone flooring",
    ],
  },
  {
    id: "atelier-suite",
    category: "suites",
    name: "Atelier Suite",
    subtitle: "Separate living salon & fluted glass partition",
    pricePerNight: 440,
    sizeSqm: 54,
    bed: "1 King + Salon",
    occupancy: "2 Adults · 1 Child",
    view: "Avenue View",
    smoking: "Non-Smoking",
    breakfast: "Included",
    floors: "Floors 5–7",
    image: "/images/room-atelier.jpg",
    description:
      "Divided by a fluted smoked-glass screen into a private sleeping alcove and a generous living salon with an oatmeal wool sofa.",
    highlights: [
      "Dedicated sitting room suitable for small meetings or quiet reading",
      "Full espresso bar, chilled stone minibar, and tea service",
      "Dressing corridor with cedar wardrobes and garment steamer",
      "Complimentary thermal baths access and pressing of two garments",
    ],
  },
  {
    id: "panoramic-corner",
    category: "suites",
    name: "Panoramic Corner Suite",
    subtitle: "Dual-aspect skyline glass & soaking tub",
    pricePerNight: 620,
    sizeSqm: 72,
    bed: "1 King + Tub",
    occupancy: "2 Adults · 1 Child",
    view: "Dual Skyline View",
    smoking: "Non-Smoking",
    breakfast: "Included + Transfer",
    floors: "Floors 8–9",
    image: "/images/room-corner.jpg",
    description:
      "Positioned on the southwest corner with floor-to-ceiling glass on two sides and a sculptural stone soaking tub overlooking the dusk skyline.",
    highlights: [
      "Freestanding matte-stone soaking tub facing south skyline windows",
      "One-way private chauffeur airport transfer included on direct stays",
      "Bang & Olufsen architectural speaker system and dimmable cove lighting",
      "Double walnut vanity and separate cedar powder room",
    ],
  },
  {
    id: "aryan-residence",
    category: "residence",
    name: "The Aryan Residence",
    subtitle: "Double-height top-floor penthouse & private terrace",
    pricePerNight: 1180,
    sizeSqm: 128,
    bed: "2 King Bedrooms",
    occupancy: "4 Adults",
    view: "Private Terrace",
    smoking: "Terrace Only",
    breakfast: "All-Day Conservatory",
    floors: "Floor 10 Penthouse",
    image: "/images/room-penthouse.jpg",
    description:
      "Occupying the west wing of the tenth floor with an eight-seat walnut dining table, private limestone terrace, and direct elevator key.",
    highlights: [
      "40 m² planted limestone terrace with evening fire table",
      "Private pantry kitchen with dedicated floor host on call",
      "Two en-suite king bedrooms with dual soaking tubs",
      "Round-trip private car transfer and flexible 4:00 PM checkout",
    ],
  },
];

export interface AmenityItem {
  id: string;
  title: string;
  detail: string;
  hours: string;
  icon: "wifi" | "parking" | "dining" | "spa" | "fitness" | "pool";
}

export const AMENITIES: AmenityItem[] = [
  {
    id: "wifi",
    title: "10 Gbps Dedicated Fiber",
    detail: "Private WPA3 wireless networks and recessed desk Ethernet in every suite.",
    hours: "24 Hours",
    icon: "wifi",
  },
  {
    id: "parking",
    title: "Underground Valet & EV",
    detail: "Covered courtyard arrival with discreet valet parking and 22 kW chargers.",
    hours: "24 Hours",
    icon: "parking",
  },
  {
    id: "dining",
    title: "The Conservatory",
    detail: "Wood-fired seasonal breakfast, midday plates, and evening cellar service.",
    hours: "7:00 AM – 10:30 PM",
    icon: "dining",
  },
  {
    id: "spa",
    title: "Thermal Stone Baths",
    detail: "Cedar dry sauna, eucalyptus steam room, and cold plunge for hotel guests.",
    hours: "6:30 AM – 10:00 PM",
    icon: "spa",
  },
  {
    id: "fitness",
    title: "Movement Studio",
    detail: "Technogym Artis machines, free weights, and private stretching room.",
    hours: "24 Hours",
    icon: "fitness",
  },
  {
    id: "pool",
    title: "25m Heated Lap Pool",
    detail: "Honed basalt indoor pool maintained at 28°C with poolside stone daybeds.",
    hours: "6:00 AM – 11:00 PM",
    icon: "pool",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "checkin",
    question: "What are check-in and check-out times?",
    answer:
      "Check-in begins at 3:00 PM and standard check-out is 12:00 PM. Direct reservations include priority early arrival when your room is ready, and a 2:00 PM late check-out option is available during booking.",
  },
  {
    id: "cancellation",
    question: "What is your cancellation and date-change policy?",
    answer:
      "Bookings made directly on this site may be modified or cancelled without penalty up to 48 hours before 3:00 PM on your arrival date. After that window, one night plus applicable taxes applies.",
  },
  {
    id: "breakfast",
    question: "Is breakfast included in the room rate?",
    answer:
      "Yes. Every direct reservation includes daily a-la-carte breakfast in The Conservatory from 7:00 AM to 11:00 AM, or quiet in-room breakfast delivery at no additional delivery charge.",
  },
  {
    id: "transfers",
    question: "Can Aryan Hotel arrange airport transfers and parking?",
    answer:
      "Our house Mercedes EQV sedans meet all scheduled arrivals with flight tracking; add a one-way transfer directly inside the reservation drawer ($85) or contact our concierge desk after booking. Underground valet parking is $45 per night with complimentary EV charging.",
  },
  {
    id: "wellness",
    question: "Are the thermal baths and 25-meter pool reserved for guests?",
    answer:
      "Yes. Both the indoor basalt lap pool and thermal stone baths are restricted to resident guests and private treatment appointments, keeping capacity quiet throughout the day.",
  },
];

export const SANCTUARY_GALLERY = [
  {
    id: "pool",
    label: "Subterranean Lap Pool · Level B1",
    title: "25-Meter Heated Basalt Pool",
    description:
      "Lit purely by indirect recessed amber channels along fluted travertine columns. Maintained at 28°C year-round.",
    hours: "Daily · 6:00 AM – 11:00 PM",
    image: "/images/sanctuary-pool.jpg",
  },
  {
    id: "conservatory",
    label: "Ground Courtyard · East Wing",
    title: "The Conservatory Dining Room",
    description:
      "Pale travertine arches and smoked oak tables under a natural daylight skylight. Morning service and quiet evening cellar.",
    hours: "Daily · 7:00 AM – 10:30 PM",
    image: "/images/story-2.jpg",
  },
  {
    id: "lounge",
    label: "Ground Level · 42 Mercer Ave",
    title: "The Travertine Arrival Lounge",
    description:
      "Discreet seated check-in away from street traffic, with direct elevator access to all guest floors.",
    hours: "24-Hour Host Desk",
    image: "/images/hero-lobby.jpg",
  },
];
