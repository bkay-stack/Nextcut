import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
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
        <Reveal className="space-y-5 lg:sticky lg:top-32 lg:self-start">
          <h2 id="services-heading" className="type-display-md">
            Services & Prices
          </h2>
          <p className="type-body-lg max-w-sm text-pretty text-on-surface-variant">
            Pick a service to see open times. You don’t need an account to book.
          </p>
          <Link
            href={ROUTES.services}
            className="group/link link-sweep type-label-lg inline-flex items-center gap-2 border-b border-outline-variant py-1.5"
          >
            See details and add-ons
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-450 ease-in-out group-hover/link:translate-x-1.5"
            />
          </Link>
        </Reveal>

        <ul className="divide-y divide-outline-variant border-y border-outline-variant">
          {services.map(({ id, name, summary, price, durationMinutes }, index) => (
            <Reveal
              as="li"
              key={id}
              // Rows come in one by one as you scroll, so only nudge them apart
              index={index % 3}
              className="group/row relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 py-6 md:grid-cols-[1fr_auto_auto] md:gap-x-10"
            >
              {/* A brass line that runs along the row under the pointer */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover/row:scale-x-100"
              />
              <div className="space-y-1">
                <h3 className="type-headline-md transition-transform duration-300 group-hover/row:translate-x-3">{name}</h3>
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
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
