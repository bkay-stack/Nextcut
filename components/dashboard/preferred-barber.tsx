import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { formatDate, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Dashboard } from "@/types";

export function PreferredBarber({
  barber,
}: {
  barber: Dashboard["preferredBarber"];
}) {
  return (
    <section
      aria-labelledby="barber-heading"
      className="panel overflow-hidden rounded-md"
    >
      <div className="relative aspect-4/3">
        <Image
          src={barber.imageUrl}
          alt={`Portrait of ${barber.name}`}
          fill
          sizes="(min-width: 80rem) 368px, (min-width: 64rem) 33vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="type-label-sm text-primary-text uppercase">
              Preferred Barber
            </p>
            <h2 id="barber-heading" className="type-headline-sm">
              {barber.name}
            </h2>
            <p className="type-body-sm text-on-surface-variant">
              {barber.specialty}
            </p>
          </div>
          <p className="type-label-md shrink-0 text-primary-text tabular-nums">
            <span className="sr-only">Rated </span>
            {barber.rating.toFixed(1)} <span aria-hidden="true">★</span>
            <span className="sr-only">out of 5</span>
          </p>
        </div>
        <p className="type-body-sm border-t border-outline-variant pt-3 text-on-surface-variant tabular-nums">
          Next open chair: {formatDate(barber.nextOpen.date, "short")} •{" "}
          {formatTime(barber.nextOpen.time)}
        </p>
        <Link
          href={ROUTES.booking}
          className={cn(
            buttonVariants({ variant: "brand", size: "block" }),
            "w-full"
          )}
        >
          Quick Book with {barber.name.split(" ")[0]}
        </Link>
      </div>
    </section>
  );
}
