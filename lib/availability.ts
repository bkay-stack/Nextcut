import type { Barber, ISODate, Shop, ShopTime, TimeOfDay } from "@/types";

/** How many open days a client can choose from. */
const DAYS_OFFERED = 6;

const START_TIMES: TimeOfDay[] = [
  "09:30",
  "11:00",
  "13:15",
  "14:45",
  "16:30",
  "18:00",
];

/** Sample bookings, the same every day, until real ones come from a database. */
const TAKEN: Record<Barber["id"], TimeOfDay[]> = {
  "kwame-mensah": ["13:15"],
  "malik-okafor": ["09:30", "16:30"],
  "zuri-diallo": ["11:00", "18:00"],
};

type Slot = { time: TimeOfDay; barberId: Barber["id"] };

function toMinutes(time: TimeOfDay): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function addDays(date: ISODate, days: number): ISODate {
  const result = new Date(`${date}T00:00Z`);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}

/** The date and time on the shop's wall clock at the given moment. */
export function toShopTime(moment: Date, timeZone: string): ShopTime {
  // Swedish formats dates as "2027-01-07 14:45"
  const [date, time] = new Intl.DateTimeFormat("sv-SE", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone,
  })
    .format(moment)
    .split(" ");
  return { date, time };
}

/** Start times still open on a day, each with the first barber free to take it. */
export function getOpenSlots({
  shop,
  barberIds,
  date,
  durationMinutes,
  now,
}: {
  shop: Shop;
  barberIds: Barber["id"][];
  date: ISODate;
  durationMinutes: number;
  now: ShopTime;
}): Slot[] {
  const weekday = new Date(`${date}T00:00Z`).getUTCDay();
  const open = shop.hours.find(({ days }) => days.includes(weekday))?.open;
  if (!open || date < now.date) return [];

  return START_TIMES.flatMap((time) => {
    const start = toMinutes(time);
    const fits =
      start >= toMinutes(open.from) &&
      start + durationMinutes <= toMinutes(open.to);
    const isPast = date === now.date && time <= now.time;
    const barberId = barberIds.find((id) => !TAKEN[id]?.includes(time));
    return fits && !isPast && barberId ? [{ time, barberId }] : [];
  });
}

/** The next days with at least one open slot. */
export function getOpenDays(
  options: Omit<Parameters<typeof getOpenSlots>[0], "date">
): ISODate[] {
  const days: ISODate[] = [];
  // Two weeks is far enough to fill the list even with days off
  for (let i = 0; i < 14 && days.length < DAYS_OFFERED; i++) {
    const date = addDays(options.now.date, i);
    if (getOpenSlots({ ...options, date }).length > 0) days.push(date);
  }
  return days;
}
