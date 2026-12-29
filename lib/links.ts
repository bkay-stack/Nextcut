import type { Shop } from "@/types";

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

/** Google Maps directions to the shop. */
export function directionsHref({
  street,
  city,
}: Pick<Shop, "street" | "city">): string {
  const query = new URLSearchParams({
    api: "1",
    destination: `${street}, ${city}`,
  });
  return `https://www.google.com/maps/dir/?${query}`;
}
