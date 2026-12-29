"use client";

import { useSyncExternalStore } from "react";
import { CalendarPlus, CircleCheck } from "lucide-react";
import Link from "next/link";
import { BarberPhoto } from "@/components/barbers/barber-photo";
import { Burst } from "@/components/motion/burst";
import { DirectionsLink } from "@/components/site/directions-link";
import { PreviewNotice } from "@/components/site/preview-notice";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/constants/routes";
import { toCalendarFile } from "@/lib/calendar";
import { formatDate, formatPrice, formatTime } from "@/lib/format";
import { readLastBooking } from "@/lib/last-booking";
import { cn } from "@/lib/utils";
import type { BookingReceipt, Shop } from "@/types";

const subscribeToNothing = () => () => {};

export function ConfirmationPass({ shop }: { shop: Shop }) {
  // Undefined on the server, which cannot see the browser's storage
  const saved = useSyncExternalStore<string | null | undefined>(
    subscribeToNothing,
    readLastBooking,
    () => undefined
  );

  if (saved === undefined) {
    return <Skeleton className="h-150 w-full max-w-xl rounded-md" />;
  }
  if (saved === null) {
    return (
      <div className="space-y-5 text-center">
        <h1 className="type-display-md">No Booking to Show</h1>
        <p className="type-body-md text-on-surface-variant">
          Choose a service and a time to reserve your chair.
        </p>
        <Link
          href={ROUTES.booking}
          className={cn(buttonVariants({ variant: "brand", size: "block" }))}
        >
          Book an Appointment
        </Link>
      </div>
    );
  }

  const booking = JSON.parse(saved) as BookingReceipt;
  const { barber } = booking;

  return (
    <article className="rise stagger panel w-full max-w-xl space-y-6 rounded-md p-5 md:space-y-8 md:p-10">
      <div className="space-y-3 border-b border-outline-variant pb-6">
        <div className="flex items-center justify-between gap-4">
          <p className="type-label-md relative inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3.5 py-1 text-on-primary-container">
            <CircleCheck aria-hidden="true" className="draw-check size-3.5" />
            Confirmed
            <Burst />
          </p>
          <p className="type-title-md tabular-nums">
            <span className="sr-only">Reference </span>
            {booking.reference}
          </p>
        </div>
        <h1 className="type-display-md">Your Chair Is Reserved</h1>
        <p className="type-body-md text-on-surface-variant">
          We look forward to welcoming you.
        </p>
        <PreviewNotice>
          Preview only: this booking was not sent to the shop.
        </PreviewNotice>
      </div>

      <div className="flex items-center gap-4 rounded border border-outline-variant bg-surface-container-low p-4 md:gap-5 md:p-5">
        <BarberPhoto
          barber={barber}
          sizes="64px"
          className="h-20 w-16 rounded text-3xl"
        />
        <div className="min-w-0 flex-1 space-y-1">
          <h2 className="type-headline-sm">{barber.name}</h2>
          <p className="type-body-md text-on-surface-variant tabular-nums">
            {[booking.serviceName, ...booking.addOnNames].join(" + ")} •{" "}
            {booking.durationMinutes} min
          </p>
          <p className="type-label-md text-primary-text tabular-nums">
            {formatDate(booking.date, "long")} • {formatTime(booking.time)}
          </p>
        </div>
        <p className="type-title-lg tabular-nums">
          {formatPrice(booking.total)}
        </p>
      </div>

      <dl className="type-body-sm grid gap-4 border-y border-outline-variant py-5 sm:grid-cols-2">
        <div className="space-y-1">
          <dt className="type-label-sm text-on-surface-variant uppercase">
            Location
          </dt>
          <dd>
            {shop.street}
            <br />
            {shop.city}
          </dd>
        </div>
        <div className="space-y-1">
          <dt className="type-label-sm text-on-surface-variant uppercase">
            Arrival Note
          </dt>
          <dd>
            Please arrive 5 minutes early for hot towel & herbal tea service.
          </dd>
        </div>
      </dl>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <a
          href={`data:text/calendar;charset=utf-8,${encodeURIComponent(toCalendarFile(booking, shop))}`}
          download={`${booking.reference}.ics`}
          className={cn(
            buttonVariants({ variant: "brand", size: "block" }),
            "h-12 text-sm"
          )}
        >
          <CalendarPlus aria-hidden="true" />
          Add to Calendar
        </a>
        <DirectionsLink shop={shop} />
      </div>
    </article>
  );
}
