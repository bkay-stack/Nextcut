import type { BookingReceipt } from "@/types";

/*
 * Carries the booking from the form to the confirmation page within one tab.
 * A database will take over once there is one.
 */
const KEY = "nextcut:last-booking";

export function saveLastBooking(booking: BookingReceipt) {
  sessionStorage.setItem(KEY, JSON.stringify(booking));
}

/** Kept as text so that repeated reads compare as equal. */
export function readLastBooking(): string | null {
  return sessionStorage.getItem(KEY);
}
