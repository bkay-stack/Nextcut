import Link from "next/link";
import { SectionHeading } from "@/components/site/section-heading";
import { ROUTES } from "@/constants/routes";
import { bookingHref } from "@/lib/booking";
import { formatPrice } from "@/lib/format";
import type { Service } from "@/types";

export function ServicesPreview({ services }: { services: Service[] }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto w-full max-w-page scroll-mt-16 px-5 py-14 md:scroll-mt-20 md:px-12 md:py-24"
    >
      <SectionHeading
        id="services-heading"
        label="Curated Menu"
        title="Signature Services"
      >
        <Link
          href={ROUTES.services}
          className="type-label-lg text-primary-text hover:text-on-surface"
        >
          View Full Menu <span aria-hidden="true">→</span>
        </Link>
      </SectionHeading>

      <ul className="mt-6 divide-y divide-outline-variant border-y border-outline-variant md:mt-12">
        {services.map(({ id, name, summary, durationMinutes, price }) => (
          <li
            key={id}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 py-4 transition-colors md:grid-cols-[5fr_3fr_2fr_2fr] md:gap-x-6 md:px-4 md:py-6 md:hover:bg-surface-container-low"
          >
            <div>
              <h3 className="type-headline-sm">{name}</h3>
              <p className="type-body-sm hidden text-on-surface-variant md:block">
                {summary}
              </p>
              <p className="type-body-sm text-on-surface-variant tabular-nums md:hidden">
                {durationMinutes} min
              </p>
            </div>
            <p className="hidden md:block">
              <span className="type-label-md rounded-full border border-outline-variant px-3.5 py-1 text-on-surface-variant tabular-nums">
                {durationMinutes} min
              </span>
            </p>
            <p className="type-title-md text-right tabular-nums md:type-title-lg">
              {formatPrice(price)}
            </p>
            <p className="text-right">
              <Link
                href={bookingHref({ service: id })}
                aria-label={`Book ${name}`}
                className="type-label-md inline-block py-2 text-primary-text hover:text-on-surface md:type-label-lg"
              >
                Book <span aria-hidden="true">→</span>
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
