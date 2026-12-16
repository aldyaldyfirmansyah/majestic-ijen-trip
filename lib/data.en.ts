import {
  paketWisata,
  openTrip,
  armadaMobil,
  galeriItems,
  tourPrices,
  vehiclePrices,
} from "./data";
import type { Locale } from "./i18n";

type Paket = (typeof paketWisata)[number];
type OpenTrip = (typeof openTrip)[number];
type ArmadaMobil = (typeof armadaMobil)[number];

const paketEn: Record<string, Record<string, unknown>> = {
  "green-bay-tour": {
    title: "Green Bay Tour",
    shortTitle: "Green Bay Tour",
    badge: "Southern Forests and Beaches",
    duration: "1 Day (Full Day)",
    desc: "Explore De Djawatan Forest, Green Bay, and Red Island Beach in one day. Ideal for nature lovers and content creators.",
    routes: [{ opsi: "Destinations", destinasi: "De Djawatan Forest → Green Bay → Red Island Beach (Sunset)" }],
    highlights: [
      "Best price guarantee, compare before booking",
      "Quality guarantee with certified guides and well-maintained vehicles",
      "Flexible custom trip options",
      "Can be combined with other trips or destinations",
    ],
    includes: ["AC transport during the tour", "Lunch", "Mineral water", "Destination permits and entrance tickets", "Driver as guide"],
    excludes: ["Flight or train tickets", "Personal expenses", "Guide or driver tips"],
    terms: [
      "Prices apply to Indonesian citizens",
      "Prices exclude Eid and Christmas-New Year peak season (D-7 to D+7), with a 20% surcharge",
      "Groups above 10 participants can request special pricing",
      "The itinerary may change due to traffic or weather without affecting the overall agenda",
      "Special requests can be shared with the team during the tour",
      "Full payment or a 30% deposit is accepted, with final payment due by the first tour day",
      "Deposits are non-refundable for guest cancellations. Rescheduling depends on vendor confirmation",
      "Participants must be between 1 and 65 years old and in good health",
    ],
    gear: ["Comfortable clothing", "Sandals or shoes", "Sunscreen", "Change of clothes", "Personal medicine"],
    meetingPoint: "Station / Airport / Hotel in Banyuwangi",
    customNote: "Per-person prices: 2 pax Rp 865,000, 3 pax Rp 610,000, 4 pax Rp 480,000, 5 pax Rp 460,000, 6 pax Rp 450,000, 7 pax Rp 475,000, 8 pax Rp 465,000, 9 pax Rp 425,000, 10 pax Rp 400,000. Vehicle: MPV for 2–5 pax, Innova for 6–7 pax, Elf for 8–10 pax. Add-ons: photographer Rp 600,000/day, videographer Rp 700,000/day, photo and videographer Rp 1,000,000/day, drone Rp 1,250,000/day, drone + photographer Rp 1,500,000/day.",
    rundown: [
      { day: "Day One", time: "07:00", activity: "Pickup at the station, airport, or hotel" },
      { day: "Day One", time: "07:30", activity: "Visit De Djawatan Forest, home to centuries-old trembesi trees near the city center" },
      { day: "Day One", time: "08:00", activity: "Explore De Djawatan Forest and take photos at the available spots" },
      { day: "Day One", time: "10:45", activity: "Arrive at Meru Betiri National Park and register" },
      { day: "Day One", time: "11:00", activity: "Cross to Green Bay by local fishing boat via Rajegwesi" },
      { day: "Day One", time: "11:30", activity: "Free time and photo session at Green Bay and Batu Beach" },
      { day: "Day One", time: "13:00", activity: "Lunch at the local Warung Ijo restaurant" },
      { day: "Day One", time: "15:00", activity: "Visit Red Island Beach, try a surfing lesson, or relax at the beachside canopy" },
      { day: "Day One", time: "17:00", activity: "Drop off at the station, airport, or hotel. Green Bay Tour concludes" },
    ],
    faq: [
      { q: "Can the itinerary be customized?", a: "Yes. Share your needs with our team before or during the tour." },
      { q: "Are transport and entrance tickets included?", a: "Yes, AC transport, permits, and destination entrance tickets are included." },
      { q: "Is Green Bay Tour suitable for content creators?", a: "Yes, the route includes photo spots at De Djawatan, Green Bay, and Red Island." },
    ],
    waMessage: "Hello Majestic Ijen Trip! I would like to reserve the *Green Bay Tour*. Please share availability and pricing for my group size. Thank you!",
  },
  "one-day-south-banyuwangi": {
    title: "One Day Tour South Banyuwangi",
    shortTitle: "One Day South Banyuwangi",
    badge: "Southern Forests and Beaches",
    duration: "1 Day (Full Day)",
    desc: "Explore the wonders of southern Banyuwangi in one day: the ancient De Djawatan forest, the crystal-clear Green Bay (Teluk Hijau), and the late-afternoon sunset of Pulau Merah Beach.",
    routes: [{ opsi: "Route", destinasi: "De Djawatan → Green Bay (Teluk Hijau) → Pulau Merah" }],
    highlights: [
      "Entrance tickets to all official attractions",
      "Clean and comfortable full-AC transport",
      "Station / airport / hotel pickup service",
      "Photo & video documentation during the trip",
      "Lunch, experienced driver & local guide",
    ],
    includes: [
      "Entrance tickets to De Djawatan, Green Bay & Pulau Merah",
      "Full-AC transport + fuel + driver",
      "Pickup within Banyuwangi Kota area",
      "1x lunch & mineral water",
      "Photo/video documentation",
      "Licensed local guide",
    ],
    excludes: ["Personal expenses", "Travel insurance", "Guide/driver tipping"],
    terms: [
      "Itinerary may adjust to field conditions",
      "30% deposit to confirm, balance due D-1",
      "Cancellation on D-1 incurs fees per policy",
      "Participants must maintain cleanliness & safety",
    ],
    gear: ["Comfortable clothing", "Sandals/hiking shoes", "Sunscreen", "Change of clothes", "Personal medicine"],
    meetingPoint: "Hotel / Station / Airport within Banyuwangi Kota",
    rundown: [
      { time: "07:00", activity: "Pickup at hotel / station / Banyuwangi airport" },
      { time: "08:30", activity: "Arrive at De Djawatan Forest, photos & exploration" },
      { time: "10:30", activity: "Drive to the Meru Betiri area" },
      { time: "13:00", activity: "Lunch with local Banyuwangi cuisine" },
      { time: "14:00", activity: "Enjoy Green Bay (Teluk Hijau)" },
      { time: "16:30", activity: "Golden hour sunset at Pulau Merah Beach" },
      { time: "19:00", activity: "Drop off back at hotel / station" },
    ],
    faq: [
      { q: "Can Green Bay be visited every day?", a: "Yes, subject to permits and Meru Betiri area conditions." },
      { q: "Are entrance tickets included?", a: "Yes, all destination entrance tickets are included." },
      { q: "What is the minimum number of participants?", a: "Private trip, departs according to your group size." },
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve the *One Day Tour South Banyuwangi* (Rp 450,000/person). Please share schedule availability. Thank you!",
  },
  "one-day-wurun-baluran": {
    title: "One Day Tour Kawah Wurung & Baluran",
    shortTitle: "One Day Kawah Wurung & Baluran",
    badge: "Mini Bromo & Savana",
    duration: "1 Day (Full Day)",
    desc: "Enjoy the green hills of Kawah Wurung aka Mini Bromo and exciting adventure at Bekol Savana and Bama Beach in Baluran National Park.",
    routes: [{ opsi: "Route", destinasi: "Kawah Wurung → Kalipahit Waterfall → Baluran National Park" }],
    highlights: [
      "Best price guarantee, compare before booking",
      "Quality guarantee, certified guides and well-maintained vehicles",
      "Flexible, custom trips available upon request",
      "Visit favorite destinations: Kawah Wurung & Baluran",
    ],
    includes: [
      "AC Transport during tour according to choice",
      "Lunch",
      "Mineral water",
      "Destination entrance tickets & permits",
      "Driver as Guide",
    ],
    excludes: ["Flight / train tickets / hotel", "Personal expenses", "Guide / driver tips"],
    terms: [
      "Prices apply to Indonesian citizens",
      "Prices do not apply during Peak Season. 20% peak season surcharge applies",
      "For participants above 10 or custom hotel requests, contact us for special pricing",
      "Itinerary may adjust to field conditions",
    ],
    gear: ["Comfortable clothing", "Warm jacket", "Hiking shoes/sandals", "Sunscreen", "Change of clothes", "Personal medicine"],
    meetingPoint: "Hotel / Station in Banyuwangi area",
    rundown: [
      { time: "07:30", activity: "Hotel pickup in Banyuwangi, heading to Kawah Wurung via Paltuding Ijen." },
      { time: "09:30", activity: "Explore Kawah Wurung, mini bromo landscape views of ancient Ijen caldera." },
      { time: "11:00", activity: "Visit Kalipahit sulfur waterfall." },
      { time: "12:00", activity: "Lunch at local restaurant" },
      { time: "13:00", activity: "Head to Baluran National Park" },
      { time: "14:30", activity: "Bekol Savana and Mount Baluran landscape views." },
      { time: "16:00", activity: "Visit Bama Beach & mangrove trail." },
      { time: "17:30", activity: "Drop off at Station / Hotel and tour concludes." },
    ],
    faq: [
      { q: "Can we use 4x4 Jeep transport?", a: "Yes, 4x4 Jeep option is available (max 5 pax)." },
      { q: "Is lunch included?", a: "Yes, lunch is included." },
      { q: "Are entrance tickets included?", a: "Yes, all official entrance tickets are included." },
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve the *One Day Tour Kawah Wurung & Baluran*. Please share schedule and pricing details. Thank you!",
  },
  "2d1n": {
    title: "2 Days 1 Night Package (2D1N)",
    shortTitle: "2D1N Banyuwangi Package",
    badge: "Selected Route",
    duration: "2 Days 1 Night",
    desc: "A two-day route combining Kawah Ijen, De Djawatan, Green Bay, and Pulau Merah.",
    routes: [
      { opsi: "Main Destinations", destinasi: "Kawah Ijen (Blue Fire), De Djawatan, Green Bay, Red Island (Pulau Merah)" },
    ],
    customNote: "Destinations can be adjusted to the agreement and pace of the participants.",
    highlights: [
      "Comfortable accommodation / hotel",
      "Official attraction tickets & Ijen permit",
      "Gas mask respirator & headlamp",
      "Full-AC transport + fuel & round-trip pickup",
      "Snorkeling gear & life jacket",
      "Trip documentation, meals, reliable driver & licensed guide",
    ],
    includes: [
      "1 night accommodation",
      "Attraction tickets & Ijen permit",
      "Gas mask respirator & headlamp",
      "Full-AC transport + fuel & pickup",
      "Snorkeling gear & life jacket",
      "3x meals, documentation, driver & guide",
    ],
    excludes: ["Personal expenses", "Travel insurance", "Guide/driver tipping"],
    terms: [
      "Itinerary may adjust to field conditions",
      "30% deposit to confirm, balance due D-1",
      "Participants must be fit for the Ijen hike",
      "Cancellation on D-1 incurs fees per policy",
    ],
    gear: ["Windbreaker jacket", "Trekking shoes", "Change of clothes", "Personal medicine"],
    meetingPoint: "Hotel / Station / Airport within Banyuwangi Kota",
    rundown: [
      { day: "Day 1", time: "08:00", activity: "Pickup & head to De Djawatan" },
      { day: "Day 1", time: "10:00", activity: "Explore De Djawatan Forest" },
      { day: "Day 1", time: "13:00", activity: "Lunch & drive south" },
      { day: "Day 1", time: "15:00", activity: "Green Bay (Teluk Hijau)" },
      { day: "Day 1", time: "17:30", activity: "Pulau Merah sunset & hotel check-in" },
      { day: "Day 2", time: "00:00", activity: "Depart for Paltuding Ijen" },
      { day: "Day 2", time: "02:00", activity: "Kawah Ijen trek & Blue Fire" },
      { day: "Day 2", time: "06:00", activity: "Turquoise lake sunrise" },
      { day: "Day 2", time: "09:30", activity: "Return to hotel & freshen up" },
      { day: "Day 2", time: "13:00", activity: "Souvenirs & drop off at airport/station" },
    ],
    faq: [
      { q: "Is accommodation included in the price?", a: "Yes, 1 night of accommodation is included." },
      { q: "Can destinations be customized?", a: "Yes, destinations can be adjusted by agreement with participants." },
      { q: "Is a gas mask provided?", a: "Yes, gas mask respirator & headlamp are provided." },
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I am interested in the *2 Days 1 Night Package (2D1N)* (Rp 1,500,000/person). Please share date availability and accommodation details. Thank you!",
  },
  "tour-djawatan-green-island-baluran-2d1n": {
    title: "Tour Djawatan Green Island – Snorkeling Baluran 2D1N",
    shortTitle: "Djawatan Green Island Baluran 2D1N",
    badge: "Nature & Snorkeling",
    duration: "2 Days 1 Night",
    desc: "Explore De Djawatan Forest, Green Island, Menjangan Island, Tabuhan Island, Red Island, and Baluran National Park in an exclusive 2D1N package.",
    routes: [{ opsi: "Main Destinations", destinasi: "De Djawatan → Green Island → Menjangan Island → Tabuhan Island → Red Island → Baluran NP" }],
    highlights: ["Best price guarantee", "Quality guarantee with certified guides", "Flexible custom trip"],
    includes: ["Transport during tour", "Meals (3x)", "Entrance tickets", "Boat transfers & snorkeling gear"],
    excludes: ["Hotel accommodation & breakfast", "Personal expenses", "Tips"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Comfortable clothing", "Swimwear", "Sunscreen"],
    meetingPoint: "Banyuwangi Hotel / Station pickup",
    rundown: [
      { day: "Day 1", time: "08:00", activity: "Hotel / station pickup" },
      { day: "Day 2", time: "19:00", activity: "Return drop off, tour ends" },
    ],
    faq: [{ q: "Is snorkeling gear included?", a: "Yes, complete snorkeling set and life jacket included." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Tour Djawatan Green Island – Snorkeling Baluran 2D1N*.",
  },
  "safari-glamping-ijen-2d1n": {
    title: "Safari Glamping Ijen Tour 2D1N",
    shortTitle: "Safari Glamping Ijen 2D1N",
    badge: "Glamping & Ijen",
    duration: "2 Days 1 Night",
    desc: "Enjoy glamping at the foot of Mount Ijen with VIP hiking access and a night barbeque by the bonfire.",
    routes: [{ opsi: "Main Destinations", destinasi: "De Djawatan → Kawah Wurung → Kalipahit Waterfall → I-Glamp Ijen → Ijen Hike → Baluran NP" }],
    highlights: ["Exclusive glamping experience", "VIP hiking access to Ijen Crater", "Night barbeque & bonfire"],
    includes: ["AC transport", "1 night glamping at iGlamp/Bobocabin", "Meals (4x)", "Mask & guide"],
    excludes: ["Personal expenses", "Ijen health certificate", "Tips"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 30%"],
    gear: ["Warm jacket", "Trekking shoes"],
    meetingPoint: "Airport / Station / Hotel pickup",
    rundown: [
      { day: "Day 1", time: "08:00", activity: "Pickup" },
      { day: "Day 2", time: "18:30", activity: "Drop off, tour ends" },
    ],
    faq: [{ q: "Is glamping included?", a: "Yes, 1 night at iGlamp/Bobocabin Ijen is included." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Safari Glamping Ijen Tour 2D1N*.",
  },
  "green-island-ijen-baluran-2d1n": {
    title: "Green Island – Ijen Baluran Tour Package 2D1N",
    shortTitle: "Green Island Ijen Baluran 2D1N",
    badge: "New Destination",
    duration: "2 Days 1 Night",
    desc: "Visit the newest favorite destination Green Island, De Djawatan, Kawah Ijen, and Baluran Savana.",
    routes: [{ opsi: "Main Destinations", destinasi: "De Djawatan → Green Island & Bedil Island → Red Island → Ijen Crater → Baluran Savana" }],
    highlights: ["Guaranteed departure", "All-in facilities", "Visit newest favorite destinations"],
    includes: ["AC transport", "1 night accommodation (if hotel option chosen)", "Meals (5x)", "Green Island boat & Ijen mask"],
    excludes: ["Flight/train tickets", "Personal expenses", "Tips"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Windbreaker", "Trekking shoes"],
    meetingPoint: "Banyuwangi Airport / Station / Hotel",
    rundown: [
      { day: "Day 1", time: "07:00", activity: "Pickup" },
      { day: "Day 2", time: "20:00", activity: "Drop off, tour ends" },
    ],
    faq: [{ q: "Is Green Island boat included?", a: "Yes, boat and entrance tickets are included." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Green Island – Ijen Baluran Tour Package 2D1N*.",
  },
  "tour-djawatan-wedi-ireng-2d1n": {
    title: "Tour Djawatan Wedi Ireng – Snorkeling 2D1N",
    shortTitle: "Djawatan Wedi Ireng 2D1N",
    badge: "Beach & Snorkeling",
    duration: "2 Days 1 Night",
    desc: "Snorkeling at Menjangan & Tabuhan islands followed by De Djawatan, Wedi Ireng/Green Bay, and Red Island.",
    routes: [{ opsi: "Main Destinations", destinasi: "Menjangan Island → Tabuhan Island → De Djawatan → Teluk Hijau / Wedi Ireng → Red Island" }],
    highlights: ["Snorkeling at Menjangan & Tabuhan", "De Djawatan & Wedi Ireng exploration", "Red Island sunset"],
    includes: ["AC transport", "1 night hotel", "Meals (5x)", "Snorkeling gear & boat"],
    excludes: ["Flight/train tickets", "Personal expenses", "Tips"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Swimwear", "Trekking shoes"],
    meetingPoint: "Banyuwangi Station / Airport / Hotel",
    rundown: [
      { day: "Day 1", time: "07:00", activity: "Pickup" },
      { day: "Day 2", time: "20:00", activity: "Drop off, tour ends" },
    ],
    faq: [{ q: "Is snorkeling gear provided?", a: "Yes, complete snorkeling gear is provided." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Tour Djawatan Wedi Ireng – Snorkeling 2D1N*.",
  },
  "tour-djawatan-baluran-snorkeling-2d1n": {
    title: "Tour Djawatan Baluran – Snorkeling 2D1N",
    shortTitle: "Djawatan Baluran Snorkeling 2D1N",
    badge: "Savana & Snorkeling",
    duration: "2 Days 1 Night",
    desc: "Combination of De Djawatan, Baluran National Park, and Menjangan & Tabuhan snorkeling.",
    routes: [{ opsi: "Main Destinations", destinasi: "De Djawatan → Baluran NP → Menjangan Island → Tabuhan Island" }],
    highlights: ["Baluran Savana & De Djawatan", "Menjangan & Tabuhan snorkeling"],
    includes: ["AC transport", "1 night hotel", "Meals", "Boat & snorkeling gear"],
    excludes: ["Flight/train tickets", "Personal expenses", "Tips"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Swimwear", "Trekking shoes"],
    meetingPoint: "Banyuwangi Hotel / Station / Airport",
    rundown: [
      { day: "Day 1", time: "08:00", activity: "Pickup" },
      { day: "Day 2", time: "19:00", activity: "Drop off, tour ends" },
    ],
    faq: [{ q: "Are Baluran tickets included?", a: "Yes, all official tickets included." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Tour Djawatan Baluran – Snorkeling 2D1N*.",
  },
  "menjangan-tabuhan-ijen-2d1n": {
    title: "Tour Menjangan – Tabuhan – Kawah Ijen 2D1N",
    shortTitle: "Menjangan Tabuhan Ijen 2D1N",
    badge: "Best Seller",
    duration: "2 Days 1 Night",
    desc: "Snorkeling at Menjangan & Tabuhan islands followed by an iconic hike to Ijen Crater.",
    routes: [{ opsi: "Main Destinations", destinasi: "Menjangan Island → Tabuhan Island → Kawah Ijen (Blue Fire & Sunrise)" }],
    highlights: ["Snorkeling at Menjangan & Tabuhan", "Ijen Crater Blue Fire & Sunrise hike"],
    includes: ["AC transport", "Meals", "Ijen gas mask", "Menjangan & Tabuhan boats & snorkeling gear"],
    excludes: ["Flight/train tickets", "Hotel (optional)", "Personal expenses"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Warm jacket", "Trekking shoes"],
    meetingPoint: "Banyuwangi Kota Station / Hotel",
    rundown: [
      { day: "Day 1", time: "07:00", activity: "Pickup" },
      { day: "Day 2", time: "09:00", activity: "Tour ends, drop off" },
    ],
    faq: [{ q: "Is Ijen gas mask provided?", a: "Yes, Ijen gas mask is provided." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Tour Menjangan – Tabuhan – Kawah Ijen 2D1N*.",
  },
  "kawah-ijen-bromo-2d1n": {
    title: "Kawah Ijen - Bromo Tour 2D1N",
    shortTitle: "Ijen Bromo 2D1N",
    badge: "Cross-Regency",
    duration: "2 Days 1 Night",
    desc: "Cross-regency adventure conquering East Java's two most famous icons: Ijen Crater and Mount Bromo.",
    routes: [{ opsi: "Main Destinations", destinasi: "Kawah Ijen → Probolinggo → Bromo Sunrise Viewpoint → Mount Bromo & Savana" }],
    highlights: ["Conquer Ijen & Bromo in one trip", "Includes Bromo Jeep rental", "1 night accommodation in Bromo area"],
    includes: ["AC transport", "1 night accommodation", "Entrance tickets", "Bromo Jeep", "Ijen gas mask"],
    excludes: ["Meals", "Flight/train tickets", "Personal expenses"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Warm jacket", "Trekking shoes", "Gloves"],
    meetingPoint: "Banyuwangi Hotel",
    rundown: [
      { day: "Day 1", time: "01:00", activity: "Pickup & Ijen hike" },
      { day: "Day 2", time: "13:00", activity: " Malang/Surabaya drop off" },
    ],
    faq: [{ q: "Is Bromo Jeep included?", a: "Yes, Bromo Jeep rental is included." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Kawah Ijen - Bromo Tour 2D1N*.",
  },
  "tour-djawatan-baluran-ijen-2d1n": {
    title: "Tour Djawatan Baluran – Kawah Ijen 2D1N",
    shortTitle: "Djawatan Baluran Ijen 2D1N",
    badge: "Complete Land",
    duration: "2 Days 1 Night",
    desc: "Explore De Djawatan Forest, Baluran Savana, Bama Beach, and Ijen Crater in an exciting land tour.",
    routes: [{ opsi: "Main Destinations", destinasi: "De Djawatan → Baluran NP (Savana Bekol & Bama Beach) → Kawah Ijen" }],
    highlights: ["Complete De Djawatan, Baluran & Ijen tour", "Affordable pricing"],
    includes: ["AC transport", "Meals (3x)", "Entrance tickets", "Ijen gas mask"],
    excludes: ["Flight/train tickets", "Hotel", "Tips"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Warm jacket", "Trekking shoes"],
    meetingPoint: "Banyuwangi Airport / Station / Hotel",
    rundown: [
      { day: "Day 1", time: "07:00", activity: "Pickup" },
      { day: "Day 2", time: "07:00", activity: "Return drop off" },
    ],
    faq: [{ q: "Is hotel included?", a: "Hotel is not included by default (can be added upon request)." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Tour Djawatan Baluran – Kawah Ijen 2D1N*.",
  },
  "kawah-ijen-baluran-2d1n": {
    title: "Tour Kawah Ijen – Baluran 2D1N",
    shortTitle: "Ijen Baluran 2D1N",
    badge: "Popular Value",
    duration: "2 Days 1 Night",
    desc: "A compact tour conquering Ijen Crater at night and exploring Baluran Savana.",
    routes: [{ opsi: "Main Destinations", destinasi: "Kawah Ijen (Blue Fire) → Baluran NP (Savana Bekol & Bama Beach)" }],
    highlights: ["Ijen Blue Fire hike", "Baluran Savana safari"],
    includes: ["AC transport", "Meals", "Entrance tickets", "Ijen gas mask"],
    excludes: ["Flight/train tickets", "Hotel", "Tips"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Warm jacket", "Trekking shoes"],
    meetingPoint: "Banyuwangi Station / Airport / Hotel",
    rundown: [
      { day: "Day 1", time: "00:00", activity: "Pickup & Ijen hike" },
      { day: "Day 2", time: "19:00", activity: "Drop off, tour ends" },
    ],
    faq: [{ q: "Is hotel included?", a: "Hotel is not included." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Tour Kawah Ijen – Baluran 2D1N*.",
  },
  "wisata-sukamade-2d1n": {
    title: "Sukamade Tour Package 2D1N",
    shortTitle: "Sukamade 2D1N",
    badge: "Anti-Mainstream",
    duration: "2 Days 1 Night",
    desc: "Anti-mainstream adventure exploring Meru Betiri National Park, turtle nesting observation at Sukamade Beach, and turtle release.",
    routes: [{ opsi: "Main Destinations", destinasi: "De Djawatan → Green Bay → 4x4 Jeep Meru Betiri → Sukamade Beach → Red Island" }],
    highlights: ["4x4 Jeep offroad adventure", "Turtle nesting night observation", "Baby turtle release"],
    includes: ["4x4 Jeep transport", "1 night Sukamade Homestay", "Meals (4x)", "Conservation fees & ranger", "Boat to Green Bay"],
    excludes: ["Flight/train tickets", "Personal expenses", "Tips"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Comfortable clothing", "Headlamp", "Insect repellent"],
    meetingPoint: "Banyuwangi Station / Hotel",
    rundown: [
      { day: "Day 1", time: "07:00", activity: "Pickup by 4x4 Jeep" },
      { day: "Day 2", time: "17:00", activity: "Drop off, tour ends" },
    ],
    faq: [{ q: "What vehicle is used?", a: "4x4 Jeep specially for Meru Betiri offroad terrain." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Sukamade Tour Package 2D1N*.",
  },
  "camping-tabuhan-2d1n": {
    title: "Tabuhan Island Camping Package 2D1N",
    shortTitle: "Camping Tabuhan 2D1N",
    badge: "Exclusive Camping",
    duration: "2 Days 1 Night",
    desc: "Experience camping on the uninhabited Tabuhan Island, enjoying sunset, sunrise, and snorkeling.",
    routes: [{ opsi: "Main Destinations", destinasi: "Grand Watudodol → Tabuhan Island (Camping, Sunset & Sunrise) → Snorkeling Spot" }],
    highlights: ["Complete camping equipment provided", "Overnight stay on Tabuhan Island", "Snorkeling, sunset & sunrise"],
    includes: ["Meals (2x)", "Entrance tickets", "Tabuhan boat transfer", "Snorkeling gear & camping set"],
    excludes: ["Flight/train tickets", "Personal expenses", "Tips"],
    terms: ["Applies to Indonesian citizens", "Peak season surcharge 20%"],
    gear: ["Change of clothes", "Warm jacket", "Swimwear"],
    meetingPoint: "Pondok Bambu Grand Watudodol",
    rundown: [
      { day: "Day 1", time: "14:30", activity: "Meet at Grand Watudodol" },
      { day: "Day 2", time: "08:00", activity: "Breakfast, return to Grand Watudodol" },
    ],
    faq: [{ q: "Is camping gear provided?", a: "Yes, tents and complete camping set are included." }],
    waMessage: "Hello Majestic Ijen Trip! I'd like to book *Tabuhan Island Camping Package 2D1N*.",
  },
  "3d2n": {
    title: "3 Days 2 Nights Package (3D2N)",
    shortTitle: "3D2N Banyuwangi Package",
    badge: "Complete Route",
    duration: "3 Days 2 Nights",
    desc: "A three-day route covering Kawah Ijen, Baluran National Park, Menjangan Island, Tabuhan Island, De Djawatan, Green Bay, and Pulau Merah.",
    routes: [
      {
        opsi: "Complete Destinations",
        destinasi:
          "Kawah Ijen (Blue Fire), Baluran National Park, Menjangan & Tabuhan Islands (Snorkeling), De Djawatan, Green Island, Red Island",
      },
    ],
    highlights: [
      "2 nights in clean & comfortable star-rated hotels",
      "Boat & snorkeling permits for Menjangan & Tabuhan",
      "Complete snorkeling set, fins, mask & life jacket",
      "International-quality Ijen gas mask respirator",
      "Full-AC transport, fuel & free 24-hour pickup",
      "Photo/video documentation, scheduled meals, driver & licensed guide",
    ],
    includes: [
      "2 nights accommodation",
      "Menjangan–Tabuhan boat & snorkeling permits",
      "Complete snorkeling gear set",
      "Ijen gas mask respirator",
      "Full-AC transport, fuel & pickup",
      "7x meals, documentation, driver & guide",
    ],
    excludes: ["Personal expenses", "Travel insurance", "Guide/driver tipping"],
    terms: [
      "Itinerary may adjust to field conditions",
      "30% deposit to confirm, balance due D-1",
      "Participants must be fit for the Ijen hike",
      "Cancellation on D-1 incurs fees per policy",
    ],
    gear: ["Windbreaker jacket", "Trekking shoes", "Swimwear", "Change of clothes", "Personal medicine"],
    meetingPoint: "Hotel / Station / Airport within Banyuwangi Kota",
    rundown: [
      { day: "Day 1", time: "08:00", activity: "Pickup & head to De Djawatan" },
      { day: "Day 1", time: "13:00", activity: "Lunch & head to Green Island" },
      { day: "Day 1", time: "17:30", activity: "Pulau Merah sunset & hotel check-in" },
      { day: "Day 2", time: "07:00", activity: "Head to Baluran National Park" },
      { day: "Day 2", time: "09:00", activity: "Bekol Savanna & Bama Beach" },
      { day: "Day 2", time: "14:30", activity: "Snorkeling at Menjangan & Tabuhan Islands" },
      { day: "Day 2", time: "17:30", activity: "Return to hotel" },
      { day: "Day 3", time: "00:00", activity: "Depart for Paltuding Ijen" },
      { day: "Day 3", time: "04:00", activity: "Blue Fire & turquoise lake sunrise" },
      { day: "Day 3", time: "10:00", activity: "Return to hotel, breakfast & freshen up" },
      { day: "Day 3", time: "14:00", activity: "Souvenirs & drop off at airport/station" },
    ],
    faq: [
      { q: "Are all main destinations included?", a: "Yes, Ijen, Baluran, Menjangan, Tabuhan, Djawatan, Green Island & Pulau Merah are included." },
      { q: "Are 2 nights of accommodation included?", a: "Yes, 2 nights of accommodation are included." },
      { q: "Is it suitable for families?", a: "Yes, the itinerary can be adjusted to the participants' pace." },
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to book the *3 Days 2 Nights Package (3D2N) Best Value* (Rp 1,800,000/person). Please share promo offers and unit availability. Thank you!",
  },
};

const openTripEn: Record<string, Record<string, unknown>> = {
  "kawah-ijen": {
    title: "Midnight Open Trip Kawah Ijen Blue Fire",
    shortTitle: "Kawah Ijen Open Trip",
    badge: "Open Trip",
    duration: "8 – 10 Hours (Midnight)",
    desc: "Join other travelers to witness the Blue Fire of Kawah Ijen at a more economical price. Perfect for solo travelers and couples.",
    routes: [
      { opsi: "Route", destinasi: "Banyuwangi Kota → Paltuding → Kawah Ijen (Blue Fire & Sunrise Point)" },
    ],
    jadwal: "Departs daily , no minimum participants",
    highlights: [
      "Free gas mask respirator & headlamp",
      "Official permit & local guide",
      "Shared full-AC transport + fuel",
      "Pickup within Banyuwangi Kota",
      "Mineral water & hiking snacks",
    ],
    includes: [
      "Transport during the tour",
      "Kawah Ijen entrance ticket",
      "Gas mask respirator",
      "Headlamp/senter",
      "Driver as guide",
      "Mineral water & snack",
      "Pickup within Banyuwangi Kota",
    ],
    excludes: ["Personal expenses", "Insurance", "Guide/driver tipping"],
    terms: [
      "Itinerary may change due to field conditions",
      "30% deposit to confirm, balance due D-1",
      "Age limit 5–60 years in good health",
      "Price is for Indonesian citizens; foreigners pay +Rp 150,000",
    ],
    gear: ["Windbreaker jacket", "Trekking shoes", "Personal mask", "Gloves", "Personal medicine"],
    meetingPoint: "Meeting point Banyuwangi Kota (hotel/station in the city area)",
    rundown: [
      { time: "00:10", activity: "Pickup at hotel / station in Banyuwangi Kota" },
      { time: "00:30", activity: "Depart for Paltuding" },
      { time: "01:30", activity: "Arrive at Paltuding, ticket confirmation & health check" },
      { time: "02:00", activity: "Start trekking with guide to the crater rim" },
      { time: "04:00", activity: "Summit , witness Blue Fire / Sunrise Point" },
      { time: "06:00", activity: "Descend back to Paltuding" },
      { time: "08:00", activity: "Drop off back at hotel / station , trip ends" },
    ],
    faq: [
      { q: "Is the trip guaranteed to depart?", a: "Yes, it departs daily with no minimum participants." },
      { q: "Can solo travelers join?", a: "Yes, participants will be grouped with other travelers." },
      { q: "Is the price different for foreigners?", a: "Yes, foreigners pay +Rp 150,000 from the Indonesian price." },
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to join the *Kawah Ijen Open Trip* (Indonesian Rp 250,000 / Foreign Rp 400,000 per person). Please share the nearest departure schedule and remaining quota. Thank you!",
  },
  "baluran": {
    title: "Baluran National Park Safari Open Trip (Africa van Java)",
    shortTitle: "Baluran Open Trip",
    badge: "Open Trip",
    duration: "1 Day (Full Day)",
    desc: "Experience the African savanna sensation in East Java with a small group. Explore Bekol Savanna, Bama Beach, and the ancient mangrove forest.",
    routes: [
      { opsi: "Route", destinasi: "Baluran National Park Gate → Bekol Savanna → Bama Beach → Mangrove Forest" },
    ],
    jadwal: "Departs daily (min. 4 participants)",
    highlights: [
      "Official Baluran National Park ticket",
      "Shared full-AC transport + fuel",
      "Friendly & informative driver-guide",
      "Pickup within Banyuwangi Kota",
      "Cold mineral water during the trip",
    ],
    includes: [
      "Baluran National Park ticket",
      "Shared full-AC transport + fuel",
      "Driver cum guide",
      "Pickup within Banyuwangi Kota",
      "Mineral water",
    ],
    excludes: ["Personal expenses", "Insurance", "Lunch", "Guide/driver tipping"],
    terms: [
      "Itinerary may change due to field conditions",
      "30% deposit to confirm, balance due D-1",
      "Departs with a minimum of 4 participants",
      "Price is for Indonesian citizens; foreigners pay +Rp 150,000",
    ],
    gear: ["Comfortable clothing", "Hat & sunscreen", "Sandals/shoes", "Personal medicine"],
    meetingPoint: "Meeting point Banyuwangi Kota (hotel/station in the city area)",
    rundown: [
      { time: "08:00", activity: "Pickup at Banyuwangi meeting point" },
      { time: "09:30", activity: "Arrive at Baluran National Park gate" },
      { time: "10:30", activity: "Bekol Savanna safari & viewing tower" },
      { time: "12:00", activity: "Lunch with local Banyuwangi cuisine" },
      { time: "13:30", activity: "Bama Beach & mangrove trail" },
      { time: "17:30", activity: "Drop off Banyuwangi Kota" },
    ],
    faq: [
      { q: "Does the trip depart daily?", a: "Yes, with a minimum of 4 participants per departure." },
      { q: "Is the entrance ticket included?", a: "Yes, the Baluran National Park ticket is included." },
      { q: "Is the price different for foreigners?", a: "Yes, foreigners pay +Rp 150,000 from the Indonesian price." },
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to join the *Baluran Open Trip* (Indonesian Rp 300,000 / Foreign Rp 450,000 per person). Please share the nearest departure schedule and remaining quota. Thank you!",
  },
  "menjangan-tabuhan": {
    title: "Menjangan & Tabuhan Snorkeling Open Trip",
    shortTitle: "Menjangan Open Trip",
    badge: "Weekend Open Trip",
    duration: "1 Day (Full Day)",
    desc: "Share the experience of diving in the underwater paradise of Menjangan and relax on the white sand of uninhabited Tabuhan Island.",
    routes: [
      { opsi: "Route", destinasi: "Bangsring Pier → Menjangan Island (snorkeling) → Tabuhan Island" },
    ],
    jadwal: "Weekends only (Saturday & Sunday), min. 3 participants",
    highlights: [
      "Round-trip boat crossing",
      "Complete snorkeling set & life jacket",
      "Conservation area entrance ticket",
      "Underwater documentation & lunch",
      "Experienced snorkeling guide",
    ],
    includes: [
      "Round-trip boat Menjangan–Tabuhan",
      "Snorkeling gear & life jacket",
      "Conservation area entrance ticket",
      "Lunch & mineral water",
      "Underwater documentation & guide",
    ],
    excludes: ["Personal expenses", "Insurance", "Guide/driver tipping"],
    terms: [
      "Departures only on Saturday & Sunday",
      "Minimum 3 participants per departure",
      "30% deposit to confirm, balance due D-1",
      "Price is for Indonesian citizens; foreigners pay +Rp 150,000",
    ],
    gear: ["Swimwear", "Change of clothes", "Sunscreen", "Water sandals", "Personal medicine"],
    meetingPoint: "Meeting point Banyuwangi Kota (hotel/station in the city area)",
    rundown: [
      { time: "07:30", activity: "Pickup at Banyuwangi meeting point" },
      { time: "09:00", activity: "Cross to Menjangan Island, snorkeling" },
      { time: "12:00", activity: "Lunch & rest at Tabuhan Island" },
      { time: "14:00", activity: "Leisurely snorkeling & underwater photos" },
      { time: "16:00", activity: "Return to mainland Banyuwangi" },
      { time: "17:30", activity: "Drop off at meeting point" },
    ],
    faq: [
      { q: "When does this open trip depart?", a: "Weekends only (Saturday & Sunday)." },
      { q: "What is the minimum number of participants?", a: "Minimum 3 participants per departure." },
      { q: "Is the price different for foreigners?", a: "Yes, foreigners pay +Rp 150,000 from the Indonesian price." },
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to join the *Menjangan & Tabuhan Open Trip* (Indonesian Rp 325,000 / Foreign Rp 475,000 per person, weekend). Please share schedule and remaining quota. Thank you!",
  },
};

const armadaMobilEn: Record<string, Record<string, unknown>> = {
  alphard: {
    badge: "Ultra Luxury VIP",
    unit: "/ Day (All-In)",
    specs: [
      { icon: "users", label: "7 Seats" },
      { icon: "armchair", label: "Captain Seat" },
      { icon: "shield", label: "VIP Sunroof" },
    ],
    perks: [
      "Top-class comfort for officials & VIP guests",
      "Includes a professional, well-dressed driver + fuel",
      "Extra-soft suspension & super-silent cabin",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Toyota Alphard Rental* (Rp 4,000,000/day). Please share unit availability and schedule. Thank you!",
  },
  "alphard-hybrid": {
    badge: "Ultra Luxury VIP",
    unit: "/ Day (All-In)",
    specs: [
      { icon: "users", label: "7 Seats" },
      { icon: "zap", label: "Hybrid Engine" },
      { icon: "shield", label: "VIP Sunroof" },
    ],
    perks: [
      "Top-class comfort with eco-friendly hybrid technology",
      "Includes a professional, well-dressed driver + fuel",
      "Extra-soft suspension & super-silent cabin",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Toyota Alphard Hybrid Rental* (Rp 4,000,000/day). Please share unit availability and schedule. Thank you!",
  },

  "zenix-v": {
    badge: "Modern & Premium",
    unit: "/ 24 Hours",
    specs: [
      { icon: "users", label: "7 Seats" },
      { icon: "zap", label: "Hybrid Engine" },
      { icon: "armchair", label: "Modern Cabin" },
    ],
    perks: [
      "Latest-generation Innova with fuel-efficient hybrid technology",
      "Quiet cabin, comfortable and luxurious TNGA suspension",
      "Advanced Toyota Safety Sense features",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Toyota Innova Zenix V Rental* (Rp 850,000/24 hours). Please share unit availability. Thank you!",
  },
  "zenix-q": {
    badge: "Hybrid Premium",
    unit: "/ 24 Hours",
    specs: [],
    perks: [],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Toyota Innova Zenix Q Hybrid Rental*. Please share unit availability and routes. Thank you!",
  },
  "zenix-g": {
    badge: "Hybrid Family",
    unit: "/ Day (All-In)",
    specs: [],
    perks: [],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Toyota Innova Zenix G Hybrid Rental*. Please share unit availability and routes. Thank you!",
  },
  reborn: {
    badge: "Family Favorite",
    unit: "/ 24 Hours",
    specs: [
      { icon: "users", label: "7 Seats" },
      { icon: "briefcase", label: "4 Suitcases" },
      { icon: "fuel", label: "Fuel-Efficient Diesel" },
    ],
    perks: [
      "Most sought-after by travelers for family trips in Banyuwangi",
      "Max-cold double blower AC, spacious luggage",
      "Free pickup at train station / airport / hotel",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Toyota Innova Reborn Rental* (Rp 550,000/24 hours). Please share unit availability and driver options. Thank you!",
  },
  "hiace-premio": {
    badge: "VIP Group",
    unit: "/ Day (All-In)",
    specs: [
      { icon: "users", label: "12 – 14 Seats" },
      { icon: "armchair", label: "Reclining Seat" },
      { icon: "tv", label: "Karaoke & USB" },
    ],
    perks: [
      "Spacious cabin, soft reclining seats, and premium insulation",
      "Includes a friendly professional driver + fuel",
      "Ideal for corporate tour groups & large families",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Toyota HiAce Premio Rental* (Rp 1,200,000/day). Please share unit availability and schedule. Thank you!",
  },
  "hiace-premio-luxury": {
    badge: "Ultra VIP Group",
    unit: "/ Day (All-In)",
    specs: [
      { icon: "users", label: "10 – 12 Seats" },
      { icon: "armchair", label: "Captain Seat Luxury" },
      { icon: "shield", label: "Premium Interior" },
    ],
    perks: [
      "Extra luxury comfort with exclusive Captain Seats",
      "Includes a friendly professional driver + fuel",
      "Best choice for long-distance VIP travel",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Toyota HiAce Premio Luxury Rental* (Rp 1,500,000/day). Please share unit availability and schedule. Thank you!",
  },
  "hiace-commuter": {
    badge: "Economical Group",
    unit: "/ Day (All-In)",
    specs: [
      { icon: "users", label: "15 Seats" },
      { icon: "snowflake", label: "Ducting AC" },
      { icon: "fuel", label: "Durable Diesel" },
    ],
    perks: [
      "Maximum capacity of up to 15 passengers",
      "Package includes an experienced driver + fuel",
      "The most economical choice for Banyuwangi tour groups",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *HiAce Commuter Rental* (Rp 1,000,000/day). Please share unit availability. Thank you!",
  },


  avanza: {
    badge: "Selected Route",
    unit: "/ 24 Hours",
    specs: [
      { icon: "users", label: "7 Seats" },
      { icon: "fuel", label: "Very Fuel-Efficient" },
      { icon: "snowflake", label: "Cold AC" },
    ],
    perks: [
      "The ideal family car: economical, reliable, and powerful",
      "Evenly cold AC and flexible sofa-mode luggage",
      "Self drive or all-in package with driver",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Toyota All New Avanza Rental* (Rp 350,000/24 hours). Please share unit availability. Thank you!",
  },
  xenia: {
    badge: "Reliable & Economical",
    unit: "/ 24 Hours",
    specs: [
      { icon: "users", label: "7 Seats" },
      { icon: "fuel", label: "Fuel-Efficient" },
      { icon: "snowflake", label: "Double Blower" },
    ],
    perks: [
      "An economical choice with a spacious and roomy cabin",
      "Prime condition, fragrant, and always cleaned regularly",
      "Free delivery to hotels or accommodations in Banyuwangi",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Daihatsu All New Xenia Rental* (Rp 350,000/24 hours). Please share unit availability. Thank you!",
  },
  xpander: {
    badge: "Family MPV",
    unit: "/ 24 Hours",
    specs: [
      { icon: "users", label: "7 Seats" },
      { icon: "fuel", label: "Fuel-Efficient" },
      { icon: "snowflake", label: "Cold AC" },
    ],
    perks: [
      "A spacious, modern cabin for family trips",
      "Comfortable seating with flexible luggage space",
      "Self drive or all-in package with driver",
    ],
    waMessage:
      "Hello Majestic Ijen Trip! I would like to reserve *Mitsubishi Xpander Exceed Rental* (Rp 450,000/24 hours). Please share unit availability. Thank you!",
  },


};

const galeriEn: Record<string, { title: string; desc: string }> = {
  "/images/paketwisata/kawahijen1.jpg": { title: "Kawah Ijen", desc: "The turquoise crater lake and blue fire at first light." },
  "/images/paketwisata/baluran.jpeg": { title: "Baluran Savanna", desc: "Open savanna and coastal forest in Baluran National Park." },
  "/images/paketwisata/djawatan.jpeg": { title: "De Djawatan", desc: "A shaded trembesi forest canopy in De Djawatan." },
  "/images/paketwisata/pulaumerah.jpeg": { title: "Pulau Merah", desc: "A southern coastline with a wide sunset horizon." },
  "/images/paketwisata/menjangan.jpeg": { title: "Menjangan Island", desc: "Clear water and reef routes in the Bali Strait." },
  "/images/paketwisata/greenisland1.jpeg": { title: "Green Island", desc: "Turquoise water and a small island view in Banyuwangi." },
  "/images/paketwisata/tabuhan.jpeg": { title: "Tabuhan Island", desc: "White sand and calm water for a quiet stop." },
  "/images/paketwisata/sukamade.jpg": { title: "Sukamade Beach", desc: "A turtle nesting beach inside Meru Betiri." },
  "/images/paketwisata/merubetiri.jpg": { title: "Meru Betiri", desc: "Tropical forest and coastal trails in Meru Betiri National Park." },
  "/images/paketwisata/jagir.jpeg": { title: "Jagir Waterfall", desc: "A waterfall set in Banyuwangi's tropical forest." },
  "/images/paketwisata/kawahwurung.jpg": { title: "Kawah Wurung", desc: "Rolling savanna and open green hills in Banyuwangi." },
  "/images/paketwisata/watudodol.jpg": { title: "Watu Dodol Beach", desc: "A rocky coastal stop on Banyuwangi's north route." },
};

export function getPaketWisata(locale: Locale): Paket[] {
  if (locale === "id") return paketWisata;
  return paketWisata.map((p) => ({ ...p, ...paketEn[p.slug] })) as unknown as Paket[];
}

export function getOpenTrip(locale: Locale): OpenTrip[] {
  if (locale === "id") return openTrip;
  return openTrip.map((p) => ({ ...p, ...openTripEn[p.slug] })) as unknown as OpenTrip[];
}

export function getArmadaMobil(locale: Locale): ArmadaMobil[] {
  if (locale === "id") return armadaMobil;
  return armadaMobil.map((u) => ({ ...u, ...armadaMobilEn[u.id] })) as unknown as ArmadaMobil[];
}

export function getGaleriItems(locale: Locale) {
  if (locale === "id") return galeriItems;
  return galeriItems.map((g) => ({ ...g, ...(galeriEn[g.image] ?? {}) }));
}

export function getTourPrices(locale: Locale) {
  if (locale === "id") return tourPrices;
  const names: Record<string, string> = {
    "3d2n-family-tour": "3 Days 2 Nights Family Tour",
    "tour-djawatan-green-bay-2d1n": "Djawatan Green Bay – Ijen 2D1N Tour",
    "paket-menjangan-tabuhan": "Menjangan & Tabuhan Island Tour",
    "paket-kawah-ijen": "Ijen Crater Tour",
    "paket-djawatan-baluran": "Djawatan-Baluran Tour",
    "paket-kawah-wurung-baluran": "Kawah Wurung & Baluran Tour",
    "green-bay-tour": "Green Bay Tour",
    "one-day-south-a": "One Day Tour South Banyuwangi A",
    "one-day-south-b": "One Day Tour South Banyuwangi B",
    "one-day-south-c": "One Day Tour South Banyuwangi C",
    "one-day-south-d": "One Day Tour South Banyuwangi D",
    "one-day-south-e": "One Day Tour South Banyuwangi E",
    "one-day-east": "One Day Tour Menjangan & Baluran",
    "2d1n": "2 Days 1 Night Package (2D1N)",
    "tour-djawatan-green-island-baluran-2d1n": "Tour Djawatan Green Island – Snorkeling Baluran 2D1N",
    "safari-glamping-ijen-2d1n": "Paket Tour Safari Glamping Ijen 2D1N",
    "green-island-ijen-baluran-2d1n": "Paket Wisata Green Island – Ijen Baluran 2D1N",
    "tour-djawatan-wedi-ireng-2d1n": "Tour Djawatan Wedi Ireng – Snorkeling 2D1N",
    "tour-djawatan-baluran-snorkeling-2d1n": "Tour Djawatan Baluran – Snorkeling 2D1N",
    "menjangan-tabuhan-ijen-2d1n": "Tour Menjangan – Tabuhan – Kawah Ijen 2D1N",
    "kawah-ijen-bromo-2d1n": "Tour Kawah Ijen-Bromo 2D1N",
    "tour-djawatan-baluran-ijen-2d1n": "Tour Djawatan Baluran – Kawah Ijen 2D1N",
    "kawah-ijen-baluran-2d1n": "Tour Kawah Ijen – Baluran 2D1N",
    "wisata-sukamade-2d1n": "Paket Wisata Sukamade 2D1N",
    "camping-tabuhan-2d1n": "Paket Camping Tabuhan Banyuwangi 2D1N",
    "3d2n": "3 Days 2 Nights Package (3D2N) Best Value",
    "ot-ijen": "Kawah Ijen Open Trip",
    "ot-baluran": "Baluran Open Trip",
    "ot-menjangan": "Menjangan & Tabuhan Open Trip (Weekend)",
  };
  return Object.fromEntries(
    Object.entries(tourPrices).map(([k, v]) => [k, { ...v, name: names[k] ?? v.name }])
  );
}

export function getVehiclePrices(locale: Locale) {
  if (locale === "id") return vehiclePrices;
  const names: Record<string, string> = {
    alphard: "Toyota Alphard",
    "alphard-hybrid": "Toyota Alphard Hybrid",
    "hiace-premio": "Toyota HiAce Premio",
    "hiace-premio-luxury": "Toyota HiAce Premio Luxury",
    "hiace-commuter": "Toyota HiAce Commuter (15 Seats)",
    "zenix-v": "Toyota Innova Zenix V",
    "zenix-q": "Toyota Innova Zenix Q Hybrid",
    "zenix-g": "Toyota Innova Zenix G Hybrid",
    "innova-reborn": "Toyota Innova Reborn",
    xenia: "Daihatsu All New Xenia",
    xpander: "Mitsubishi Xpander Exceed",
  };
  return Object.fromEntries(
    Object.entries(vehiclePrices).map(([k, v]) => [k, { ...v, name: names[k] ?? v.name }])
  );
}






