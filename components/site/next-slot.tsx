import { connection } from "next/server";
import { SkeletonText } from "@/components/ui/skeleton";
import { addDays, getOpenDays, getOpenSlots, toShopTime } from "@/lib/availability";
import { getShop } from "@/lib/data/shop";
import { formatDate, formatTime } from "@/lib/format";
import type { Barber } from "@/types";

/** The soonest open slot among the given barbers, such as "Today • 2:45 PM". */
export async function NextSlot({
  barberIds,
  prefix = "",
}: {
  barberIds: Barber["id"][];
  prefix?: string;
}) {
  // The answer depends on the time of the visit, not of the build
  await connection();
  const shop = await getShop();
  const now = toShopTime(new Date(), shop.timeZone);
  const options = { shop, barberIds, durationMinutes: 0, now };

  const [date] = getOpenDays(options);
  if (!date) return null;
  const [{ time }] = getOpenSlots({ ...options, date });

  const day =
    date === now.date
      ? "Today"
      : date === addDays(now.date, 1)
        ? "Tomorrow"
        : formatDate(date, "short");
  return `${prefix}${day} • ${formatTime(time)}`;
}

export function NextSlotSkeleton() {
  return (
    <>
      <span className="sr-only">Checking times…</span>
      <SkeletonText className="w-32" />
    </>
  );
}
