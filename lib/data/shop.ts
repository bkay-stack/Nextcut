import lowFadeWaves from "@/public/images/low-fade-waves.jpg";
import dropFadeWaves from "@/public/images/drop-fade-waves.jpg";
import highFade from "@/public/images/high-fade.jpg";
import lowFadeSpongeRoll from "@/public/images/low-fade-sponge-roll.jpg";
import mohawk from "@/public/images/mohawk.jpg";
import lowFadeTwistRoll from "@/public/images/low-fade-twist-roll.jpg";
import brushFadeCoils from "@/public/images/brush-fade-coils.jpg";
import taperFade from "@/public/images/taper-fade.jpg";
import beardSculpt from "@/public/images/beard-sculpt.jpg";
import buzzCutPhoto from "@/public/images/buzz-cut-photo.jpg";
import clipperLineUp from "@/public/images/clipper-line-up.jpg";
import curlyFade from "@/public/images/curly-fade.jpg";
import flatTopAfro from "@/public/images/flat-top-afro.jpg";
import highTaperFade from "@/public/images/high-taper-fade-beard.jpg";
import lowFade from "@/public/images/low-fade.jpg";
import skinFade from "@/public/images/skin-fade.jpg";
import waves from "@/public/images/waves.jpg";
import type {
  Barber,
  LookbookItem,
  Service,
  Shop,
} from "@/types";

/*
 * Sample data until there is a database. The barbers and the address are real.
 * Everything else is invented, so replace it before launch.
 */

const SHOP: Shop = {
  name: "SoHo Flagship Sanctuary",
  street: "University of Benin",
  city: "Benin City, Edo State",
  phone: "+1 (212) 555-0194",
  timeZone: "Africa/Lagos",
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

/** The real barbers. Add an image to each once there are photos. */
const BARBERS: Barber[] = [
  { id: "kevin", name: "Kevin", title: "Barber" },
  { id: "evans", name: "Evans", title: "Barber" },
  { id: "tony", name: "Tony", title: "Barber" },
  { id: "dubi", name: "Dubi", title: "Barber" },
];

/*
 * Free Unsplash photos, credited in the README, until there are photos of the
 * shop's own work. They are not by its barbers, so leave barberId out.
 */
const LOOKBOOK: LookbookItem[] = [
  {
    id: "low-fade-waves",
    title: "Low Fade + Waves",
    category: "skin-fades",
    image: lowFadeWaves,
  },
  {
    id: "drop-fade-waves",
    title: "Drop Fade + Waves",
    category: "skin-fades",
    image: dropFadeWaves,
  },
  {
    id: "high-fade",
    title: "High Fade",
    category: "skin-fades",
    image: highFade,
  },
  {
    id: "low-fade-sponge-roll",
    title: "Low Fade + Sponge Roll",
    category: "skin-fades",
    image: lowFadeSpongeRoll,
  },
  {
    id: "mohawk",
    title: "Mohawk",
    category: "skin-fades",
    image: mohawk,
  },
  {
    id: "low-fade-twist-roll",
    title: "Low Fade + Twist Roll",
    category: "skin-fades",
    image: lowFadeTwistRoll,
  },
  {
    id: "brush-fade-coils",
    title: "Brush Fade + Coils",
    category: "skin-fades",
    image: brushFadeCoils,
  },
  {
    id: "taper-fade",
    title: "Taper Fade",
    category: "skin-fades",
    image: taperFade,
  },
  {
    id: "buzz-cut-photo",
    title: "Buzz Cut",
    category: "skin-fades",
    image: buzzCutPhoto,
  },
  {
    id: "low-fade",
    title: "Low Fade",
    category: "skin-fades",
    image: lowFade,
  },
  {
    id: "high-taper-fade",
    title: "High Taper Fade",
    category: "skin-fades",
    image: highTaperFade,
  },
  {
    id: "high-skin-fade",
    title: "High Skin Fade",
    category: "skin-fades",
    image: skinFade,
  },
  {
    id: "clipper-line-up",
    title: "Clipper Line-Up",
    category: "in-the-chair",
    image: clipperLineUp,
  },
  {
    id: "flat-top-afro",
    title: "Flat Top Afro",
    category: "tapered-afro",
    image: flatTopAfro,
  },
  {
    id: "beard-sculpt",
    title: "Full Beard Sculpt",
    category: "beard-sculpt",
    image: beardSculpt,
  },
  {
    id: "curly-top-fade",
    title: "Curly Top Fade",
    category: "in-the-chair",
    image: curlyFade,
  },
  {
    id: "360-waves",
    title: "360 Waves",
    category: "skin-fades",
    image: waves,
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
