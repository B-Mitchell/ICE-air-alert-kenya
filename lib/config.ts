export interface PackOption {
  id: string;
  label: string;
  dbValue: string;
  capsCount: number;
  vehiclesLabel: string;
  priceKes: number;
  originalPriceKes: number;
  savingsKes: number;
  badge?: string;
  popular?: boolean;
  perks: string[];
}

export const PRODUCT_NAME = "Air Alert Tire Valve Cap (2.4 Bar)";
export const WHATSAPP_ORDER_NUMBER = "2347032584797"; // +234 703 258 4797

export function buildWhatsAppOrderUrl(details: {
  firstName: string;
  lastName: string;
  phone: string;
  county: string;
  address: string;
  packLabel: string;
  priceKes: number;
}) {
  const message = [
    `Hello! I just placed an order on Air Alert Kenya:`,
    ``,
    `*Product:* ${PRODUCT_NAME}`,
    `*Package:* ${details.packLabel}`,
    `*Total (Pay on Delivery):* KSh ${details.priceKes.toLocaleString()}`,
    `*Name:* ${details.firstName} ${details.lastName}`,
    `*Phone:* ${details.phone}`,
    `*County:* ${details.county}, Kenya`,
    `*Delivery Address:* ${details.address}`,
    ``,
    `Please confirm my delivery.`,
  ].join("\n");

  return `https://wa.me/${WHATSAPP_ORDER_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}

export const PACK_OPTIONS: PackOption[] = [
  {
    id: "pack-1",
    label: "Buy 1 Pack (4 Valve Caps)",
    dbValue: "Buy 1 Pack (4 Caps) - KSh 2,850",
    capsCount: 4,
    vehiclesLabel: "Covers 1 Car (All 4 Wheels)",
    priceKes: 2850,
    originalPriceKes: 3800,
    savingsKes: 950,
    perks: [
      "4x Metal Air Alert Caps",
      "Free Delivery in Nairobi",
      "Pay on Delivery (M-Pesa or Cash)",
    ],
  },
  {
    id: "pack-2",
    label: "Buy 2 Packs (8 Valve Caps)",
    dbValue: "Buy 2 Packs (8 Caps) - KSh 5,000",
    capsCount: 8,
    vehiclesLabel: "Covers 2 Cars or Car + Motorbike",
    priceKes: 5000,
    originalPriceKes: 5700,
    savingsKes: 700,
    badge: "MOST POPULAR",
    popular: true,
    perks: [
      "8x Metal Air Alert Caps",
      "FREE Nationwide Delivery",
      "Save KSh 700 vs Buying Separately",
    ],
  },
];

export const KENYA_COUNTIES: string[] = [
  "Nairobi",
  "Mombasa",
  "Kiambu",
  "Nakuru",
  "Kisumu",
  "Uasin Gishu",
  "Machakos",
  "Kajiado",
  "Kilifi",
  "Meru",
  "Nyeri",
  "Kakamega",
  "Bungoma",
  "Kisii",
  "Murang'a",
  "Kirinyaga",
  "Embu",
  "Laikipia",
  "Narok",
  "Kericho",
  "Bomet",
  "Nandi",
  "Trans Nzoia",
  "Siaya",
  "Homa Bay",
  "Migori",
  "Nyamira",
  "Vihiga",
  "Busia",
  "Kwale",
  "Taita-Taveta",
  "Lamu",
  "Tana River",
  "Garissa",
  "Wajir",
  "Mandera",
  "Marsabit",
  "Isiolo",
  "Tharaka-Nithi",
  "Kitui",
  "Makueni",
  "Nyandarua",
  "Baringo",
  "Elgeyo-Marakwet",
  "West Pokot",
  "Samburu",
  "Turkana",
];

export const PRODUCT_IMAGES = {
  heroWheelMacro: "/hero-wheel-macro.jpg",
  blisterHero: "/IMG_9578.JPG.jpeg",
  durabilityVs: "/IMG_9579.JPG.jpeg",
  wheelVehicles: "/IMG_9580.JPG.jpeg",
  wheelVehiclesTall: "/IMG_9581.JPG.jpeg",
  indicatorCloseup: "/IMG_9582.JPG.jpeg",
  beforeAfter: "/IMG_9583.JPG.jpeg",
  keyBenefitsSq: "/WhatsApp Image 2026-12-17 at 10.29.39 AM.jpeg",
  blisterCleanSq: "/WhatsApp Image 2026-12-17 at 10.29.39 AM (1).jpeg",
  wheelSq: "/WhatsApp Image 2026-12-17 at 10.29.39 AM (2).jpeg",
  durabilitySq: "/WhatsApp Image 2026-12-17 at 10.29.38 AM.jpeg",
  beforeAfterSq: "/WhatsApp Image 2026-12-17 at 10.29.38 AM (1).jpeg",
  indicatorSq: "/WhatsApp Image 2026-12-17 at 10.29.38 AM (2).jpeg",
  demoVideo: "/demo-video.mp4",
};

export const YOUTUBE_SHORTS = [
  {
    id: "RQ-6zyqrpGs",
    title: "Instant Visual Pressure Check Demo",
    url: "https://youtube.com/shorts/RQ-6zyqrpGs",
  },
  {
    id: "1tEsrc0RjDM",
    title: "Real-World Installation & Test",
    url: "https://youtube.com/shorts/1tEsrc0RjDM",
  },
];

export const TESTIMONIALS = [
  {
    name: "Brian Kamau",
    location: "Westlands, Nairobi",
    vehicle: "Toyota Fielder",
    rating: 5,
    quote:
      "Last week I walked to my car in the morning and spotted one cap showing yellow. Turned out I had a slow nail puncture before hitting Mombasa Road. Paid for itself on day 3!",
    verified: true,
  },
  {
    name: "Faith Wanjiku",
    location: "Ruiru, Kiambu",
    vehicle: "Mazda Demio",
    rating: 5,
    quote:
      "I used to hate asking petrol station attendants to check my tyre pressure because their gauges are always different. Now I just glance at the 4 caps and know I'm green and safe.",
    verified: true,
  },
  {
    name: "Kevin Ochieng",
    location: "Milimani, Kisumu",
    vehicle: "Subaru Forester + Bajaj Boxer",
    rating: 5,
    quote:
      "Ordered the 2-pack bundle. Put 4 on my Forester and 2 on my motorbike. Solid metal build, zero rust even in Kisumu rain, and delivery via Fargo arrived the very next day.",
    verified: true,
  },
  {
    name: "Hassan Mwangi",
    location: "Nyali, Mombasa",
    vehicle: "Nissan X-Trail",
    rating: 5,
    quote:
      "In Mombasa coastal air, cheap plastic caps crack and normal metal ones rust. These aluminium alloy caps still look brand new after 2 months and seal completely airtight.",
    verified: true,
  },
];

export const FAQS = [
  {
    q: "Will these fit my car, SUV, or motorbike in Kenya?",
    a: "Yes! Air Alert Tire Valve Caps use the universal Schrader valve thread standard — the exact same valve fitted on virtually all cars (Toyota, Mazda, Subaru, Nissan, Honda, Mercedes, etc.), SUVs, pickups, boda-boda motorbikes, scooters, and bicycles.",
  },
  {
    q: "What tyre pressure are these calibrated for?",
    a: "Each cap is precision-calibrated to 2.4 Bar (36 PSI), which is the standard optimal pressure range (32–36 PSI) for passenger cars, sedans, compact SUVs, and motorcycles. Green = normal safe pressure, Yellow = ~10% pressure drop (top up soon), Red = ~25%+ drop (danger, inflate immediately).",
  },
  {
    q: "Do they need batteries or Bluetooth pairing?",
    a: "Zero batteries, zero wiring, zero apps. They work 100% mechanically using an internal precision spring-loaded pressure piston. Just screw them onto your valve stems in 30 seconds and they monitor your tyres 24/7.",
  },
  {
    q: "How do I pay and how fast is delivery in Kenya?",
    a: "You pay on delivery (Cash or M-Pesa upon receiving your package — no upfront payment required!). Same-day delivery within Nairobi and surrounding areas (Kiambu, Kajiado, Machakos), and 24–48 hour delivery to Mombasa, Kisumu, Nakuru, Eldoret, and all 47 counties.",
  },
  {
    q: "Will they leak air or get damaged by dust and rain?",
    a: "Not at all. Unlike cheap plastic caps that crack in the sun, each Air Alert cap is machined from rust-resistant aluminium alloy with an internal rubber O-ring for a 100% airtight, dustproof, and waterproof seal.",
  },
];

