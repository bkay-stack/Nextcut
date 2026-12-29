import Link from "next/link";
import { BarberPhoto } from "@/components/barbers/barber-photo";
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
      <BarberPhoto
        barber={barber}
        sizes="(min-width: 80rem) 368px, (min-width: 64rem) 33vw, 100vw"
        className="aspect-4/3 text-8xl"
      />
      <div className="space-y-4 p-6">
        <div>
          <p className="type-label-sm text-primary-text uppercase">
            Preferred Barber
          </p>
          <h2 id="barber-heading" className="type-headline-sm">
            {barber.name}
          </h2>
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
          Quick Book with {barber.name}
        </Link>
      </div>
    </section>
  );
}
