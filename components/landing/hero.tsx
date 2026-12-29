import { Suspense } from "react";
import Image from "next/image";
import { QuickBooking } from "@/components/landing/quick-booking";
import { NextSlot } from "@/components/site/next-slot";
import type { Barber, Service } from "@/types";

export function Hero({
  services,
  barbers,
}: {
  services: Service[];
  barbers: Barber[];
}) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-ink text-white [--focus:white]"
    >
      {/* Enlarged to bring the barber and his client closer */}
      <Image
        src="/images/sample/atelier-interior.jpg"
        alt=""
        fill
        preload
        sizes="(min-width: 48rem) 150vw, 270vw"
        className="-z-10 origin-[36%_62%] scale-150 object-cover object-[46%_50%]"
      />
      {/* The photo is a bright room, so darken all of it, and the text's corners more */}
      <div className="absolute inset-0 -z-10 bg-ink/40" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/35 to-ink/50" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/70 to-transparent to-60%" />

      <div className="mx-auto grid min-h-[min(100svh,54rem)] max-w-page content-end gap-x-10 gap-y-8 px-5 pt-28 pb-10 md:px-12 md:pb-16 lg:min-h-200 lg:grid-cols-[20rem_1fr] lg:content-between lg:pt-40">
        <h1
          id="hero-heading"
          className="type-poster-lg lg:col-start-2 lg:row-start-2 lg:self-end lg:text-right lg:whitespace-nowrap"
        >
          <span className="block lg:inline">Your Style.</span>{" "}
          <span className="block lg:inline">Your Identity.</span>{" "}
          <span className="block">Your Barber.</span>
        </h1>
        <p className="max-w-sm text-sm/6 text-pretty text-white/85 lg:row-start-2 lg:self-end">
          Premium grooming for men who appreciate detail, confidence and
          craftsmanship.
        </p>
        <QuickBooking
          services={services}
          barbers={barbers}
          nextSlot={
            <Suspense fallback="Checking times…">
              <NextSlot barberIds={barbers.map(({ id }) => id)} />
            </Suspense>
          }
        />
      </div>
    </section>
  );
}
