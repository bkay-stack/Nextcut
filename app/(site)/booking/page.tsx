import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { BookingForm } from "@/components/booking/booking-form";
import { PageTransition } from "@/components/motion/page-transition";
import { Skeleton } from "@/components/ui/skeleton";
import { getOpenDays, toShopTime } from "@/lib/availability";
import { getBarbers, getServices, getShop } from "@/lib/data/shop";

export const metadata: Metadata = { title: "Book an Appointment" };

export default function BookingPage({ searchParams }: PageProps<"/booking">) {
  return (
    <PageTransition>
      <div className="mx-auto max-w-page space-y-6 px-5 py-8 md:space-y-10 md:px-12 md:py-12">
        <div className="space-y-2">
          <p className="type-label-sm text-primary-text uppercase">
            Private Reservation
          </p>
          <h1 className="type-display-md">Reserve Your Chair</h1>
          <p className="type-body-md text-on-surface-variant">
            No account needed.
          </p>
        </div>
        <Suspense fallback={<Skeleton className="h-150 rounded-md" />}>
          <BookingLoader searchParams={searchParams} />
        </Suspense>
      </div>
    </PageTransition>
  );
}

/** Reads the choices made in the link, such as /booking?service=haircut. */
async function BookingLoader({
  searchParams,
}: Pick<PageProps<"/booking">, "searchParams">) {
  // Open times depend on the time of the visit, not of the build
  await connection();
  const query = await searchParams;
  const [shop, services, barbers] = await Promise.all([
    getShop(),
    getServices(),
    getBarbers(),
  ]);
  const now = toShopTime(new Date(), shop.timeZone);
  const service = services.find(({ id }) => id === query.service) ?? null;
  const barber = barbers.find(({ id }) => id === query.barber)?.id ?? null;
  const addOnIds = [query.addOn ?? []].flat();

  return (
    <BookingForm
      // A link with other choices starts the form again
      key={JSON.stringify(query)}
      shop={shop}
      services={services}
      barbers={barbers}
      days={getOpenDays({
        shop,
        barberIds: barbers.map(({ id }) => id),
        durationMinutes: 0,
        now,
      })}
      now={now}
      initial={{
        service,
        barber,
        addOnIds:
          service?.addOns
            .filter(({ id }) => addOnIds.includes(id))
            .map(({ id }) => id) ?? [],
      }}
    />
  );
}
