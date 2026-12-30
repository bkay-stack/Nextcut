import { Suspense } from "react";
import Link from "next/link";
import { BarberPhoto } from "@/components/barbers/barber-photo";
import { NextSlot, NextSlotSkeleton } from "@/components/site/next-slot";
import { buttonVariants } from "@/components/ui/button";
import { bookingHref } from "@/lib/booking";
import { cn } from "@/lib/utils";
import type { Barber } from "@/types";

export function BarberCard({ barber }: { barber: Barber }) {
  return (
    <article className="group/card panel flex h-full flex-col justify-between gap-6 rounded-md p-5 transition-[translate,border-color] duration-300 hover:-translate-y-1.5 hover:border-brand md:p-6">
      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <BarberPhoto
            barber={barber}
            sizes="80px"
            className="h-24 w-20 rounded text-4xl transition-[rotate,scale,background-color] duration-300 group-hover/card:scale-105 group-hover/card:-rotate-3 group-hover/card:bg-primary-container"
          />
          <div>
            <h2 className="type-headline-md">{barber.name}</h2>
            <p className="type-label-md text-primary-text">{barber.title}</p>
          </div>
        </div>
        <p className="type-body-sm border-t border-outline-variant pt-4 text-on-surface-variant">
          Next opening
          <span className="type-label-lg block text-on-surface tabular-nums">
            <Suspense fallback={<NextSlotSkeleton />}>
              <NextSlot barberIds={[barber.id]} />
            </Suspense>
          </span>
        </p>
      </div>
      <Link
        href={bookingHref({ barber: barber.id })}
        className={cn(
          buttonVariants({ variant: "brand", size: "block" }),
          "h-11 w-full"
        )}
      >
        Book with {barber.name}
      </Link>
    </article>
  );
}
