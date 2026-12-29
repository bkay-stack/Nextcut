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
      className="relative lg:grid lg:min-h-[clamp(42rem,100svh-6rem,52rem)] lg:content-center"
    >
      {/* Above the text on a phone, and the right half of a wide screen */}
      <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
        {/*
          * Photo by Ato Aikins: https://unsplash.com/photos/9ORXOd7g01s
          * Cropped above another shop's logo on the cape.
          */}
        <Image
          src="/images/hero-haircut.jpg"
          alt="A barber trimming a client’s hairline with clippers"
          fill
          preload
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="object-cover object-[50%_80%] lg:object-[55%_50%]"
        />
      </div>

      <div className="mx-auto w-full max-w-page px-5 py-10 md:px-12 md:py-14">
        <div className="space-y-6 lg:w-1/2 lg:pr-12">
          <h1 id="hero-heading" className="type-poster-lg">
            <span className="block">Your Style.</span>{" "}
            <span className="block">Your Identity.</span>{" "}
            <span className="block">Your Barber.</span>
          </h1>
          <p className="type-body-lg max-w-sm text-pretty text-on-surface-variant">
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
      </div>
    </section>
  );
}
