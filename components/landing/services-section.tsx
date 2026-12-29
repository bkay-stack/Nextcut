import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { bookingHref } from "@/lib/booking";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section
      aria-labelledby="services-heading"
      className="py-16 md:py-28"
    >
      <div className="mx-auto grid max-w-page gap-10 px-5 md:px-12 lg:grid-cols-[20rem_1fr] lg:gap-20">
        <div className="space-y-5 lg:sticky lg:top-12 lg:self-start">
          <h2 id="services-heading" className="type-display-md">
            Services & Prices
          </h2>
          <p className="type-body-lg max-w-sm text-pretty text-on-surface-variant">
            Pick a service to see open times. You don’t need an account to book.
          </p>
          <Link
            href={ROUTES.services}
            className="type-label-lg inline-block py-1 underline underline-offset-4 hover:no-underline"
          >
            See details and add-ons
          </Link>
        </div>

        <ul className="divide-y divide-outline-variant border-y border-outline-variant">
          {services.map(({ id, name, summary, price, durationMinutes }) => (
            <li
              key={id}
              className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 py-6 md:grid-cols-[1fr_auto_auto] md:gap-x-10"
            >
              <div className="space-y-1">
                <h3 className="type-headline-md">{name}</h3>
                <p className="type-body-md text-pretty text-on-surface-variant">{summary}</p>
              </div>
              <p className="self-start text-right tabular-nums md:self-center">
                <span className="type-headline-md block">{formatPrice(price)}</span>
                <span className="type-body-md text-on-surface-variant">
                  {durationMinutes} min
                </span>
              </p>
              <Link
                href={bookingHref({ service: id })}
                className={cn(
                  buttonVariants({ variant: "brand", size: "block" }),
                  "max-md:col-span-2 md:px-7"
                )}
              >
                Book <span className="sr-only">{name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
