import type { Shop } from "@/types";

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

type Address = Pick<Shop, "street" | "city">;

function fullAddress({ street, city }: Address): string {
  return `${street}, ${city}`;
}

/** Google Maps directions to the shop. */
export function directionsHref(address: Address): string {
  const query = new URLSearchParams({
    api: "1",
    destination: fullAddress(address),
  });
  return `https://www.google.com/maps/dir/?${query}`;
}

/**
 * A Google map of the shop to show in a frame. It needs no key, but Google does
 * not document this address. If it stops working, use the Maps Embed API, which
 * is free but needs a key.
 */
export function mapEmbedHref(address: Address): string {
  const query = new URLSearchParams({
    q: fullAddress(address),
    z: "15",
    output: "embed",
  });
  return `https://www.google.com/maps?${query}`;
}
