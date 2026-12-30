import atelierInterior from "@/public/images/sample/atelier-interior.jpg";
import beardSculpt from "@/public/images/sample/beard-sculpt.jpg";
import cedarLinen from "@/public/images/sample/cedar-linen.jpg";
import crownTaper from "@/public/images/sample/crown-taper.jpg";
import lowDropFade from "@/public/images/sample/low-drop-fade.jpg";
import waveTaper from "@/public/images/sample/wave-taper.jpg";
import type {
  Barber,
  LookbookItem,
  Service,
  Shop,
} from "@/types";

/*
 * Sample data until there is a database. The barbers
 * are real. Everything else is invented, so replace it before launch.
 */

const SHOP: Shop = {
  name: "SoHo Flagship Sanctuary",
  street: "142 Mercer Street, Suite 2B",
  city: "New York, NY 10012",
  phone: "+1 (212) 555-0194",
  timeZone: "America/New_York",
  rating: 4.9,
  hours: [
    {
      label: "Tuesday – Friday",
      days: [2, 3, 4, 5],
      open: { from: "09:00", to: "20:00" },
    },
    { label: "Saturday", days: [6], open: { from: "08:30", to: "18:30" } },
    { label: "Sunday", days: [0], open: { from: "10:00", to: "16:00" } },
    { label: "Monday", days: [1] },
  ],
};

const SERVICES: Service[] = [
  {
    id: "haircut",
    name: "Haircut",
    summary: "Consultation, precision fade or scissor cut, straight-razor finish.",
    description:
      "Precision clipper graduation, scissor crown balancing, straight-razor hairline detailing, and a cooling witch-hazel mist.",
    category: "haircuts",
    price: 6500,
    durationMinutes: 45,
    addOns: [
      { id: "scalp-exfoliation", name: "Tea Tree Scalp Exfoliation", price: 2000 },
      { id: "coil-define", name: "Natural Coil Sponge Define", price: 1500 },
    ],
  },
  {
    id: "haircut-beard",
    name: "Haircut & Beard",
    summary: "Full bespoke haircut paired with sculpted beard line-up and steam towel.",
    description:
      "Our signature haircut seamlessly blended into a sculpted beard contour, steamed eucalyptus towel compress, and cold-pressed baobab oil.",
    category: "haircuts",
    price: 9500,
    durationMinutes: 60,
    addOns: [
      { id: "charcoal-mask", name: "Charcoal Detox Steam Mask", price: 2500 },
      { id: "eyebrows", name: "Eyebrow Architecture", price: 1500 },
    ],
  },
  {
    id: "beard",
    name: "Beard Grooming",
    summary: "Hot eucalyptus compress, razor cheek contour, and cedarwood balm.",
    description:
      "Three-stage steamed linen towel ritual, straight-razor cheek and neckline precision, and warm cedarwood beard balm.",
    category: "beard-shave",
    price: 4500,
    durationMinutes: 30,
    addOns: [
      { id: "jade-roller", name: "Cooling Jade Roller Finish", price: 1500 },
    ],
  },
  {
    id: "hair-wash",
    name: "Hair Wash",
    summary: "Clarifying botanical cleanse, exfoliating scalp massage, and moisture seal.",
    description:
      "Clarifying botanical cleanse, exfoliating scalp massage, and moisture seal.",
    category: "scalp-vip",
    price: 3500,
    durationMinutes: 25,
    addOns: [],
  },
  {
    id: "vip",
    name: "VIP Grooming Package",
    summary: "Complete haircut, beard ritual, charcoal facial mask, and herbal tea service.",
    description:
      "Private suite session: full bespoke haircut, beard sculpt, clarifying scalp massage, charcoal clay facial, and loose-leaf rooibos tea.",
    category: "scalp-vip",
    price: 14500,
    durationMinutes: 90,
    addOns: [],
    included: "Botanical travel oil vial & priority weekend booking access.",
  },
];

/** The real barbers. Add an imageUrl to each once there are photos. */
const BARBERS: Barber[] = [
  { id: "kevin", name: "Kevin", title: "Barber" },
  { id: "evans", name: "Evans", title: "Barber" },
  { id: "tony", name: "Tony", title: "Barber" },
  { id: "dubi", name: "Dubi", title: "Barber" },
];

const LOOKBOOK: LookbookItem[] = [
  {
    id: "high-skin-fade",
    title: "High Skin Fade",
    category: "skin-fades",
    imageUrl: lowDropFade.src,
  },
  {
    id: "oak-suite",
    title: "SoHo Oak Suite",
    category: "atelier-space",
    imageUrl: atelierInterior.src,
  },
  {
    id: "sculpted-tapered-afro",
    title: "Sculpted Tapered Afro",
    category: "tapered-afro",
    imageUrl: crownTaper.src,
  },
  {
    id: "razor-beard-sculpt",
    title: "Razor Beard Sculpt",
    category: "beard-sculpt",
    imageUrl: beardSculpt.src,
  },
  {
    id: "cedar-linen",
    title: "Cedar & Linen Ritual",
    category: "atelier-space",
    imageUrl: cedarLinen.src,
  },
  {
    id: "wave-taper",
    title: "360 Wave Temple Taper",
    category: "skin-fades",
    imageUrl: waveTaper.src,
  },
];

export async function getShop(): Promise<Shop> {
  return SHOP;
}

export async function getServices(): Promise<Service[]> {
  return SERVICES;
}

export async function getBarbers(): Promise<Barber[]> {
  return BARBERS;
}

export async function getLookbook(): Promise<LookbookItem[]> {
  return LOOKBOOK;
}
