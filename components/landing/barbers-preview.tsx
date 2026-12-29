import Image from "next/image";
import Link from "next/link";
import { Rating } from "@/components/site/rating";
import { SectionHeading } from "@/components/site/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { bookingHref } from "@/lib/booking";
import { firstName } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Barber } from "@/types";

export function BarbersPreview({ barbers }: { barbers: Barber[] }) {
  return (
    <section
      aria-labelledby="barbers-heading"
      className="border-t border-outline-variant bg-surface-container-low py-14 md:py-24"
    >
      <div className="mx-auto max-w-page px-5 md:px-12">
        <SectionHeading
          id="barbers-heading"
          label="The Artisans"
          title="Master Barbers"
        />
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 md:mt-12 lg:grid-cols-3 lg:gap-8">
          {barbers.map((barber) => (
            <li
              key={barber.id}
              className="relative aspect-3/4 overflow-hidden rounded-md border border-outline-variant"
            >
              <Image
                src={barber.imageUrl}
                alt={`Portrait of ${barber.name}`}
                fill
                sizes="(min-width: 80rem) 373px, (min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 100vw"
                className="object-cover object-top"
              />
              <div className="glass absolute inset-x-3 bottom-3 flex flex-col gap-3 rounded p-4 lg:inset-x-4 lg:bottom-4 lg:p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="type-headline-sm">{barber.name}</h3>
                    <p className="type-body-sm">{barber.specialty}</p>
                  </div>
                  <Rating value={barber.rating} />
                </div>
                <p className="type-label-md tabular-nums">
                  {barber.yearsExperience} Years Experience
                </p>
                <Link
                  href={bookingHref({ barber: barber.id })}
                  className={cn(
                    buttonVariants({ variant: "cta", size: "pill" }),
                    "w-full"
                  )}
                >
                  Book with {firstName(barber.name)}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
