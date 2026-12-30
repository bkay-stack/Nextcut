import { Fragment, Suspense, type CSSProperties } from "react";
import Link from "next/link";
import { QuickBooking } from "@/components/landing/quick-booking";
import { NextSlot, NextSlotSkeleton } from "@/components/site/next-slot";
import { Photo } from "@/components/site/photo";
import { ROUTES } from "@/constants/routes";
import heroHaircut from "@/public/images/hero-haircut.jpg";
import type { Barber, Service } from "@/types";

const HEADLINE = ["Your Style.", "Your Identity.", "Your Barber."];

const step = (index: number) => ({ "--i": index }) as CSSProperties;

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
      <div className="group/photo photo-wipe hero-photo relative h-72 overflow-hidden sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
        {/*
          * Photo by Ato Aikins: https://unsplash.com/photos/9ORXOd7g01s
          * Cropped above another shop's logo on the cape.
          */}
        <div className="hero-parallax photo-zoom absolute inset-0">
          <Photo
            src={heroHaircut}
            alt="A barber trimming a client’s hairline with clippers"
            preload
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="photo-settle object-cover object-[50%_80%] lg:object-[55%_50%]"
          />
        </div>
        <Link
          href={ROUTES.booking}
          aria-label="Book an appointment"
          className="absolute inset-0 focus-visible:-outline-offset-4"
        />
      </div>

      <div className="mx-auto w-full max-w-page px-5 py-10 md:px-12 md:py-14">
        <div className="space-y-6 lg:w-1/2 lg:pr-12">
          <h1 id="hero-heading" className="type-poster-lg">
            {HEADLINE.map((line, index) => (
              <Fragment key={line}>
                <span className="line-rise block" style={step(index)}>
                  <span>{line}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <p
            style={step(5)}
            className="rise type-body-lg max-w-sm text-pretty text-on-surface-variant"
          >
            Premium grooming for men who appreciate detail, confidence and
            craftsmanship.
          </p>
          <div className="rise" style={step(7)}>
            <QuickBooking
              services={services}
              barbers={barbers}
              nextSlot={
                <Suspense fallback={<NextSlotSkeleton />}>
                  <NextSlot barberIds={barbers.map(({ id }) => id)} />
                </Suspense>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
