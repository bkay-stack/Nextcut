import { SITE } from "@/constants/site";
import type { Cents, ISODate, TimeOfDay } from "@/types";

const money = new Intl.NumberFormat(SITE.locale, {
  style: "currency",
  currency: SITE.currency,
});

/*
 * Dates and times are already in the shop's time zone, so they are read and
 * printed as UTC to stop the viewer's time zone from shifting them.
 */
const DATE_FORMATS = {
  short: { weekday: "short", month: "short", day: "numeric" },
  medium: { month: "short", day: "numeric", year: "numeric" },
  long: { weekday: "long", month: "short", day: "numeric", year: "numeric" },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

/** 9500 becomes "$95.00". */
export function formatMoney(cents: Cents): string {
  return money.format(cents / 100);
}

export function formatDate(
  date: ISODate,
  style: keyof typeof DATE_FORMATS
): string {
  return new Intl.DateTimeFormat(SITE.locale, {
    ...DATE_FORMATS[style],
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00Z`));
}

/** "14:45" becomes "2:45 PM". */
export function formatTime(time: TimeOfDay): string {
  return new Intl.DateTimeFormat(SITE.locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(`1970-01-01T${time}Z`));
}
