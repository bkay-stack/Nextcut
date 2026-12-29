import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { NextSlot } from "@/components/site/next-slot";
import { Rating } from "@/components/site/rating";
import { buttonVariants } from "@/components/ui/button";
import { bookingHref } from "@/lib/booking";
import { firstName } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Barber } from "@/types";

export function BarberCard({ barber }: { barber: Barber }) {
  return (
    <article className="panel flex h-full flex-col justify-between gap-6 rounded-md p-5 md:p-6">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <Image
            src={barber.imageUrl}
            alt={`Portrait of ${barber.name}`}
            width={160}
            height={192}
            className="h-24 w-20 rounded object-cover object-top"
          />
          <p className="type-label-sm rounded-full bg-primary-container px-3 py-1 text-on-primary-container tabular-nums">
            <Suspense fallback="Checking times…">
              <NextSlot barberIds={[barber.id]} />
            </Suspense>
          </p>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="type-headline-md">{barber.name}</h2>
            <Rating value={barber.rating} />
          </div>
          <p className="type-label-md text-primary-text">
            {barber.title} • {barber.yearsExperience} Yrs
          </p>
        </div>
        <p className="type-body-sm text-on-surface-variant">{barber.bio}</p>
      </div>
      <Link
        href={bookingHref({ barber: barber.id })}
        className={cn(
          buttonVariants({ variant: "brand", size: "block" }),
          "h-11 w-full"
        )}
      >
        Book with {firstName(barber.name)}
      </Link>
    </article>
  );
}
