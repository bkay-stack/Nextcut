import type { NavItem } from "@/types";

export const ROUTES = {
  home: "/",
  services: "/services",
  barbers: "/barbers",
  lookbook: "/lookbook",
  about: "/about",
  booking: "/booking",
  bookingConfirmed: "/booking/confirmed",
  dashboard: "/dashboard",
  signIn: "/sign-in",
} as const;

export const MAIN_NAV: readonly NavItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Services", href: ROUTES.services },
  { label: "Barbers", href: ROUTES.barbers },
  { label: "Lookbook", href: ROUTES.lookbook },
  { label: "About", href: ROUTES.about },
];

/** Navigation on the landing page, where most items jump to a section. */
export const LANDING_NAV: readonly NavItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Services", href: "#services" },
  { label: "Barbers", href: "#barbers" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "About", href: "#about" },
];

/** Navigation for a signed-in client. */
export const CLIENT_NAV: readonly NavItem[] = [
  ...MAIN_NAV.filter(({ href }) => href !== ROUTES.about),
  { label: "Dashboard", href: ROUTES.dashboard },
];
