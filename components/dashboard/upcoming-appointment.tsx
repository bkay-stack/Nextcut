"use client";

import { createContext, use, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ROUTES } from "@/constants/routes";
import { formatDate, formatMoney, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { AppointmentSummary } from "@/types";

type UpcomingAppointment = {
  appointment: AppointmentSummary | null;
  cancel: () => void;
};

const UpcomingAppointmentContext = createContext<UpcomingAppointment | null>(
  null
);

function useUpcomingAppointment() {
  const value = use(UpcomingAppointmentContext);
  if (!value) {
    throw new Error("Must be used inside UpcomingAppointmentProvider");
  }
  return value;
}

/**
 * Shares the next appointment between the metric and the reservation card.
 * Cancelling only lasts until the page reloads, as nothing is saved yet.
 */
export function UpcomingAppointmentProvider({
  initial,
  children,
}: {
  initial: AppointmentSummary | null;
  children: React.ReactNode;
}) {
  const [appointment, setAppointment] = useState(initial);

  return (
    <UpcomingAppointmentContext
      value={{ appointment, cancel: () => setAppointment(null) }}
    >
      {children}
    </UpcomingAppointmentContext>
  );
}

/** The next appointment as the value and note of a metric card. */
export function UpcomingAppointmentMetric() {
  const { appointment } = useUpcomingAppointment();

  return (
    <>
      <dd className="type-headline-md tabular-nums">
        {appointment
          ? `${formatDate(appointment.date, "short")} • ${formatTime(appointment.time)}`
          : "None Booked"}
      </dd>
      <dd className="type-body-sm text-on-surface-variant">
        {appointment
          ? `${appointment.serviceName} • ${appointment.barber.name}`
          : "Your chair is ready when you are"}
      </dd>
    </>
  );
}

export function ReservationCard({ shopName }: { shopName: string }) {
  const { appointment, cancel } = useUpcomingAppointment();
  const [isConfirming, setIsConfirming] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="reservation-heading"
      className="panel-accent rounded-md p-5 outline-none md:p-8"
    >
      {appointment ? (
        <div className="space-y-4 md:space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="type-label-sm text-primary-text uppercase">
                Confirmed Reservation
              </p>
              <h2 id="reservation-heading" className="type-headline-sm md:type-headline-lg">
                {appointment.serviceName}
              </h2>
              <p className="type-body-md text-on-surface-variant tabular-nums">
                {formatDate(appointment.date, "long")} •{" "}
                {formatTime(appointment.time)} ({appointment.durationMinutes}{" "}
                min) • {shopName}
              </p>
            </div>
            <p className="type-headline-sm tabular-nums md:type-headline-md">
              {formatMoney(appointment.total)}
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-outline-variant pt-4 sm:flex-row sm:items-center sm:justify-between md:pt-5">
            <div className="flex items-center gap-3 md:gap-4">
              <Image
                src={appointment.barber.imageUrl}
                alt=""
                width={96}
                height={96}
                className="size-10 rounded-full border border-outline-variant object-cover object-top md:size-12"
              />
              <div>
                <p className="type-title-md">{appointment.barber.name}</p>
                <p className="type-body-sm text-on-surface-variant">
                  {appointment.barber.title} • {appointment.chair}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <Button
                variant="quiet"
                size="block"
                onClick={() => setIsConfirming(true)}
              >
                Cancel
              </Button>
              <Link
                href={ROUTES.booking}
                className={cn(buttonVariants({ variant: "brand", size: "block" }))}
              >
                Reschedule
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 id="reservation-heading" className="type-headline-sm md:type-headline-lg">
              No Upcoming Reservation
            </h2>
            <p className="type-body-md text-on-surface-variant">
              Choose a time and your chair will be held for you.
            </p>
          </div>
          <Link
            href={ROUTES.booking}
            className={cn(buttonVariants({ variant: "brand", size: "block" }))}
          >
            Book Appointment
          </Link>
        </div>
      )}

      <Dialog open={isConfirming} onOpenChange={setIsConfirming}>
        <DialogContent
          showCloseButton={false}
          // The Cancel button is gone after cancelling, so focus the card.
          finalFocus={() => (appointment ? true : sectionRef.current)}
        >
          <DialogHeader>
            <DialogTitle className="text-[22px] leading-7 font-semibold">
              Cancel This Reservation?
            </DialogTitle>
            <DialogDescription>
              Your chair will be released to other clients.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="quiet" size="block" />}>
              Keep It
            </DialogClose>
            <Button
              variant="brand"
              size="block"
              onClick={() => {
                cancel();
                setIsConfirming(false);
              }}
            >
              Cancel Reservation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
