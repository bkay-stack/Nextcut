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
      className="relative isolate overflow-hidden bg-ink text-paper [--focus:var(--color-paper)]"
    >
      {/* On a wide screen the photo fills the right side, clear of the booking form */}
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-3/4">
        {/* Photo by Ato Aikins: https://unsplash.com/photos/9ORXOd7g01s */}
        <Image
          src="/images/hero-barber.jpg"
          alt=""
          fill
          preload
          sizes="(min-width: 64rem) 75vw, 100vw"
          className="object-cover object-[42%_0%] lg:object-[50%_27%]"
        />
        {/* Warms the cool grey photo to suit the palette */}
        <div className="absolute inset-0 bg-brand opacity-35 mix-blend-color" />
        <div className="absolute inset-0 bg-ink/25" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 via-50% to-ink/75 lg:to-ink/40" />
        <div className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-ink to-transparent max-lg:hidden" />
      </div>

      <div className="mx-auto grid min-h-svh max-w-page content-end gap-x-10 gap-y-8 px-5 pt-28 pb-10 md:px-12 md:pb-16 lg:min-h-[max(100svh,42rem)] lg:grid-cols-[20rem_1fr] lg:content-between lg:pt-40">
        <h1
          id="hero-heading"
          className="type-poster-lg lg:col-start-2 lg:row-start-2 lg:self-end lg:text-right lg:whitespace-nowrap"
        >
          <span className="block lg:inline">Your Style.</span>{" "}
          <span className="block lg:inline">Your Identity.</span>{" "}
          <span className="block">Your Barber.</span>
        </h1>
        <p className="max-w-sm text-sm/6 text-pretty text-paper/90 lg:row-start-2 lg:self-end">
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
