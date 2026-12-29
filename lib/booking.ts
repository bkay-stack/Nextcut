import { ROUTES } from "@/constants/routes";
import type { Barber, Service, ServiceAddOn } from "@/types";

/** A link to the booking page with some choices already made. */
export function bookingHref({
  service,
  barber,
  addOns = [],
}: {
  service?: Service["id"];
  barber?: Barber["id"];
  addOns?: ServiceAddOn["id"][];
}): string {
  const params = new URLSearchParams();
  if (service) params.set("service", service);
  if (barber) params.set("barber", barber);
  for (const addOn of addOns) params.append("addOn", addOn);
  return `${ROUTES.booking}?${params}`;
}
