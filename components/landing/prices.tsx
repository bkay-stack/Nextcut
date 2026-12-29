import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { bookingHref } from "@/lib/booking";
import { formatPrice } from "@/lib/format";
import type { Service } from "@/types";

export function Prices({ services }: { services: Service[] }) {
  return (
    <section aria-labelledby="prices-heading" className="space-y-6">
      <h2 id="prices-heading" className="type-poster-md">
        Our prices
      </h2>
      <ul className="divide-y divide-ink/25">
        {services.map(({ id, name, durationMinutes, price }) => (
          <li key={id}>
            <Link
              href={bookingHref({ service: id })}
              className="group flex items-baseline gap-3 py-4 tabular-nums"
            >
              <span className="sr-only">Book </span>
              <span className="uppercase underline-offset-4 group-hover:underline">
                {name}
              </span>
              <span className="text-sm text-ink/75">{durationMinutes} min</span>
              <span className="ml-auto text-lg">{formatPrice(price)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={ROUTES.services}
        className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:no-underline"
      >
        See what each one includes
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </section>
  );
}
