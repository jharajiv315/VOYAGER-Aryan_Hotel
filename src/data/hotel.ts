export type SuiteFilter = "all" | "sea-view" | "courtyard";

export interface SuiteType {
  id: string;
  category: Exclude<SuiteFilter, "all">;
  name: string;
  specLine: string;
  pricePerNightInr: number;
  sizeSqm: number;
  bed: string;
  occupancy: string;
  view: string;
  inclusions: string;
  image: string;
  description: string;
  narrative: string;
}

export interface ExperiencePillar {
  id: string;
  section: "Dining" | "Spa" | "Experiences";
  title: string;
  schedule: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export const SUITES: SuiteType[] = [
  {
    id: "courtyard-pavilion",
    category: "courtyard",
    name: "The Colaba Courtyard Pavilion",
    specLine: "92 sq.m · Private Veranda · King Bed",
    pricePerNightInr: 48500,
    sizeSqm: 92,
    bed: "King Bed",
    occupancy: "2 Adults",
    view: "Secluded Basalt Courtyard",
    inclusions: "Morning dining, private chauffeur transfer, evening turndown",
    image: "/images/room-deluxe.jpg",
    description:
      "Centred around a secluded stone courtyard in South Mumbai, featuring carved sandstone arches, weathered teakwood furnishings, and a private stone-paved veranda.",
    narrative:
      "Framed by quiet limestone cloisters away from Apollo Bunder, The Colaba Courtyard Pavilion pairs weathered Burmese teakwood joinery with lime-plastered walls and a sheltered garden veranda.",
  },
  {
    id: "apollo-sea-suite",
    category: "sea-view",
    name: "The Apollo Seafront Suite",
    specLine: "118 sq.m · Seafront Terrace · King Bed",
    pricePerNightInr: 62000,
    sizeSqm: 118,
    bed: "King Bed",
    occupancy: "2 Adults",
    view: "Direct Arabian Sea & Harbour Aspect",
    inclusions: "Breakfast in suite or colonnade, sunset harbour crossing, thermal baths",
    image: "/images/room-corner.jpg",
    description:
      "Positioned directly above the South Mumbai waterfront, featuring a private sea-facing loggia, carved stone window bay, and uninterrupted twilight harbour views.",
    narrative:
      "Set along the western seafront, this suite opens onto a private stone terrace through fluted arches. Inside, a deep window seat frames dusk light across the Arabian Sea.",
  },
  {
    id: "malabar-salon",
    category: "courtyard",
    name: "The Malabar Salon Suite",
    specLine: "140 sq.m · Living Salon · King Bed",
    pricePerNightInr: 78000,
    sizeSqm: 140,
    bed: "King Bed + Private Salon",
    occupancy: "2 Adults · 1 Child",
    view: "Inner Lily Pond & Colonnade",
    inclusions: "Dedicated butler, private courtyard dinner setup, pressing of three garments",
    image: "/images/room-atelier.jpg",
    description:
      "Divided by slatted teakwood screens into a quiet reading salon and bedroom sanctuary overlooking the lantern-lit inner lotus courtyard.",
    narrative:
      "Designed for unhurried extended stays in Mumbai, The Malabar Salon separates work and rest with slatted Burmese teak partitions, hand-knotted wool dhurries, and a carved stone soaking vessel.",
  },
  {
    id: "marine-drive-villa",
    category: "sea-view",
    name: "The Marine Drive Residence",
    specLine: "215 sq.m · Private Plunge Pool · 2 King Bedrooms",
    pricePerNightInr: 138000,
    sizeSqm: 215,
    bed: "2 King Bedrooms",
    occupancy: "4 Adults",
    view: "Panoramic Arabian Sea & Queen's Necklace",
    inclusions: "Round-trip Mumbai airport Mercedes transfer, private chef breakfast, late checkout",
    image: "/images/room-penthouse.jpg",
    description:
      "Occupying the upper corner wing with a heated granite plunge terrace, dining colonnade, and sweeping twilight views along the Mumbai bay.",
    narrative:
      "The property's flagship residence spans two private wings connected by a stone gallery. Includes a temperature-controlled granite plunge pool, eight-seat teak dining room, and dedicated host.",
  },
];

export const EXPERIENCES: ExperiencePillar[] = [
  {
    id: "veranda-table",
    section: "Dining",
    title: "The Colaba Veranda Table",
    schedule: "7:00 AM – 11:00 PM",
    detail:
      "Coastal Konkani seafood, slow-cooked regional classics, and single-estate teas served beneath open stone arches overlooking the harbour.",
  },
  {
    id: "baradari",
    section: "Dining",
    title: "The Dusk Baradari",
    schedule: "5:30 PM – 12:30 AM",
    detail:
      "Botanical infusions, aged small-batch spirits, and quiet waterfront seating lit exclusively by hand-blown brass lanterns.",
  },
  {
    id: "stepwell-baths",
    section: "Spa",
    title: "Subterranean Stone Baths",
    schedule: "6:30 AM – 10:00 PM",
    detail:
      "Carved black Deccan basalt thermal plunge, herbal eucalyptus steam, and warm heated stone beds reserved strictly for resident guests.",
  },
  {
    id: "ayurveda",
    section: "Spa",
    title: "Private Ayurvedic Pavilions",
    schedule: "By Appointment",
    detail:
      "Individual stone treatment suites offering custom Abhyanga warm-oil therapies and restorative sound sessions.",
  },
  {
    id: "harbour-crossing",
    section: "Experiences",
    title: "Dawn Sail Off Apollo Bunder",
    schedule: "6:15 AM Daily",
    detail:
      "Private wooden sailboat departure at first light across the quiet Mumbai harbour as the city wakes.",
  },
  {
    id: "architecture-walk",
    section: "Experiences",
    title: "Fort & Kala Ghoda Architecture Walk",
    schedule: "4:30 PM Daily",
    detail:
      "Guided architectural walk with our resident historian exploring South Mumbai's Indo-Saracenic stone masonry and Art Deco facades.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "checkin",
    question: "What are the check-in and check-out hours?",
    answer:
      "Check-in begins at 2:00 PM and check-out is at 12:00 PM. Direct reservations receive priority early arrival when your suite is prepared.",
  },
  {
    id: "transfers",
    question: "How are arrivals from Mumbai International Airport (BOM) arranged?",
    answer:
      "Private chauffeur transfers in a hotel sedan meet all scheduled arrivals at Chhatrapati Shivaji Maharaj International Airport via the coastal sea link directly to Colaba.",
  },
  {
    id: "cancellation",
    question: "What is the cancellation and date-modification policy?",
    answer:
      "Reservations booked directly may be rescheduled or cancelled without penalty up to 7 days prior to check-in.",
  },
  {
    id: "taxes",
    question: "Are GST and local occupancy taxes included in the quoted nightly tariff?",
    answer:
      "Nightly rates are shown exclusive of taxes in the suite index, with 18% GST clearly itemized in the stay summary before confirmation.",
  },
  {
    id: "dining-spa",
    question: "Are the Stone Baths and morning Veranda dining included?",
    answer:
      "Yes. Morning dining at The Colaba Veranda Table and resident access to the subterranean stone baths are included with every direct stay.",
  },
];
