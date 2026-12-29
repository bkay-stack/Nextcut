import type { Dashboard } from "@/types";

const KWAME = {
  id: "kwame-mensah",
  name: "Kwame Mensah",
  title: "Master Barber",
  specialty: "Skin Fades & Scissor Architecture",
  bio: "",
  yearsExperience: 12,
  rating: 4.9,
  imageUrl: "/images/sample/kwame-mensah.jpg",
};

const SAMPLE_DASHBOARD: Dashboard = {
  client: {
    firstName: "Marcus",
    tier: "Atelier Tier II",
    credit: 12000,
    perk: "Complimentary eucalyptus towel active",
    visitsThisYear: 14,
    cadenceDays: 21,
  },
  shop: {
    name: "SoHo Flagship",
    address: "142 Mercer St, Suite 2B • New York, NY 10012",
  },
  preferredBarber: {
    ...KWAME,
    nextOpen: { date: "2027-01-08", time: "14:45" },
  },
  upcoming: {
    id: "sample-4",
    serviceName: "Haircut & Beard Ritual",
    barber: KWAME,
    chair: "Chair 02",
    date: "2027-01-07",
    time: "11:00",
    durationMinutes: 60,
    total: 9500,
  },
  recentVisits: [
    {
      id: "sample-3",
      serviceName: "Signature Haircut",
      barber: KWAME,
      chair: "Chair 02",
      date: "2026-12-17",
      time: "11:00",
      durationMinutes: 45,
      total: 6500,
    },
    {
      id: "sample-2",
      serviceName: "Haircut & Beard Ritual",
      barber: KWAME,
      chair: "Chair 02",
      date: "2026-11-25",
      time: "11:00",
      durationMinutes: 60,
      total: 9500,
    },
    {
      id: "sample-1",
      serviceName: "VIP Grooming Package",
      barber: { name: "Malik Okafor", title: "Master Barber", imageUrl: "" },
      chair: "Chair 01",
      date: "2026-11-04",
      time: "15:30",
      durationMinutes: 90,
      total: 14500,
    },
  ],
  formula: {
    crownAndTop: {
      value: "Scissor-textured • 2.5 in",
      detail: "Natural coil volume preserved",
    },
    fadeAndTaper: {
      value: "Low Drop Skin Fade • #0.5 → #2",
      detail: "Soft temple blend, clean nape",
    },
    beardAndLineUp: {
      value: "Sharp Cheek Contour",
      detail: "Straight-razor finish, no harsh dye",
    },
    botanicalFinish: {
      value: "Cedarwood Oil & Eucalyptus",
      detail: "Cold towel press post-shave",
    },
  },
  savedLooks: [
    {
      id: "low-drop-fade",
      title: "Low Drop Fade",
      category: "skin-fades",
      imageUrl: "/images/sample/low-drop-fade.jpg",
    },
    {
      id: "crown-taper",
      title: "Crown Taper",
      category: "tapered-afro",
      imageUrl: "/images/sample/crown-taper.jpg",
    },
  ],
};

/** Sample data until there is a database and sign-in to load a real client. */
export async function getDashboard(): Promise<Dashboard> {
  return SAMPLE_DASHBOARD;
}
