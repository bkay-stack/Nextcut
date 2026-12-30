import beardSculpt from "@/public/images/beard-sculpt.jpg";
import burstFadeMohawk from "@/public/images/burst-fade-mohawk.jpg";
import clipperLineUp from "@/public/images/clipper-line-up.jpg";
import cornrows from "@/public/images/cornrows.jpg";
import curlyAfroTaper from "@/public/images/curly-afro-taper.jpg";
import curlyDropFade from "@/public/images/curly-drop-fade.jpg";
import curlyFade from "@/public/images/curly-fade.jpg";
import curlyLowTaperFade from "@/public/images/curly-low-taper-fade.jpg";
import dropFade from "@/public/images/drop-fade.jpg";
import flatTopAfro from "@/public/images/flat-top-afro.jpg";
import highTopFade from "@/public/images/high-top-fade.jpg";
import skinFade from "@/public/images/skin-fade.jpg";
import spongeCurlDropFade from "@/public/images/sponge-curl-drop-fade.jpg";
import starterLocs from "@/public/images/starter-locs.jpg";
import starterLocsDropFade from "@/public/images/starter-locs-drop-fade.jpg";
import twoStrandTwists from "@/public/images/two-strand-twists.jpg";
import waves from "@/public/images/360-waves.jpg";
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

/** The real barbers. Add an image to each once there are photos. */
const BARBERS: Barber[] = [
  { id: "kevin", name: "Kevin", title: "Barber" },
  { id: "evans", name: "Evans", title: "Barber" },
  { id: "tony", name: "Tony", title: "Barber" },
  { id: "dubi", name: "Dubi", title: "Barber" },
];

/*
 * Free Unsplash photos and @tizzykutz's, credited in the README, until there
 * are photos of the shop's own work. No barber here is known to have done
 * them, so leave barberId out.
 */
const LOOKBOOK: LookbookItem[] = [
  {
    id: "curly-drop-fade",
    title: "Curly Drop Fade",
    category: "skin-fades",
    image: curlyDropFade,
  },
  {
    id: "burst-fade-mohawk",
    title: "Burst Fade Mohawk",
    category: "skin-fades",
    image: burstFadeMohawk,
  },
  {
    id: "two-strand-twists",
    title: "Two-Strand Twists",
    category: "locs-braids",
    image: twoStrandTwists,
  },
  {
    id: "high-top-fade",
    title: "High Top Fade",
    category: "tapered-afro",
    image: highTopFade,
  },
  {
    id: "360-waves",
    title: "360 Waves",
    category: "skin-fades",
    image: waves,
  },
  {
    id: "starter-locs",
    title: "Starter Locs",
    category: "locs-braids",
    image: starterLocs,
  },
  {
    id: "drop-fade",
    title: "Drop Fade",
    category: "skin-fades",
    image: dropFade,
  },
  {
    id: "curly-afro-taper",
    title: "Curly Afro Taper",
    category: "tapered-afro",
    image: curlyAfroTaper,
  },
  {
    id: "cornrows",
    title: "Cornrows",
    category: "locs-braids",
    image: cornrows,
  },
  {
    id: "sponge-curl-drop-fade",
    title: "Sponge Curl Drop Fade",
    category: "skin-fades",
    image: spongeCurlDropFade,
  },
  {
    id: "starter-locs-drop-fade",
    title: "Starter Locs with Drop Fade",
    category: "locs-braids",
    image: starterLocsDropFade,
  },
  {
    id: "curly-low-taper-fade",
    title: "Curly Low Taper Fade",
    category: "skin-fades",
    image: curlyLowTaperFade,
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
