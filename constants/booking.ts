/** Barber choice meaning "whoever is free first". */
export const FIRST_AVAILABLE = "first-available";

/** The booking flow, in order. */
export const BOOKING_STEPS = [
  { id: "service", label: "Select Service" },
  { id: "barber", label: "Choose Barber" },
  { id: "schedule", label: "Date & Time" },
  { id: "details", label: "Client Details" },
] as const;

export const SERVICE_CATEGORIES = [
  { id: "haircuts", label: "Haircuts" },
  { id: "beard-shave", label: "Beard & Shave" },
  { id: "scalp-vip", label: "Scalp & VIP Packages" },
] as const;

export const LOOKBOOK_CATEGORIES = [
  { id: "skin-fades", label: "Skin Fades" },
  { id: "tapered-afro", label: "Tapered Afro" },
  { id: "beard-sculpt", label: "Beard Sculpt" },
  { id: "atelier-space", label: "Atelier Space" },
] as const;

export const APPOINTMENT_STATUSES = [
  "confirmed",
  "completed",
  "cancelled",
] as const;
