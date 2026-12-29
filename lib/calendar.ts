import type { BookingReceipt, Shop } from "@/types";
import { toShopTime } from "@/lib/availability";

/** The moment a shop's wall clock shows the given date and time. */
function toMoment(date: string, time: string, timeZone: string): Date {
  const guess = new Date(`${date}T${time}Z`);
  const shown = toShopTime(guess, timeZone);
  const offset = Date.parse(`${shown.date}T${shown.time}Z`) - guess.getTime();
  return new Date(guess.getTime() - offset);
}

function toStamp(moment: Date): string {
  return moment.toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function escapeText(text: string): string {
  return text.replace(/[\\;,]/g, "\\$&");
}

/** An iCalendar file with the appointment, for any calendar app. */
export function toCalendarFile(booking: BookingReceipt, shop: Shop): string {
  const start = toMoment(booking.date, booking.time, shop.timeZone);
  const end = new Date(start.getTime() + booking.durationMinutes * 60_000);

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nextcut//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${booking.reference}@nextcut`,
    `DTSTAMP:${toStamp(start)}`,
    `DTSTART:${toStamp(start)}`,
    `DTEND:${toStamp(end)}`,
    `SUMMARY:${escapeText(`${booking.serviceName} with ${booking.barber.name}`)}`,
    `LOCATION:${escapeText(`${shop.street}, ${shop.city}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
