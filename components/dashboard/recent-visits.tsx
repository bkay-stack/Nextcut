import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import { formatDate, formatMoney } from "@/lib/format";
import type { AppointmentSummary } from "@/types";

export function RecentVisits({ visits }: { visits: AppointmentSummary[] }) {
  return (
    <section aria-labelledby="visits-heading" className="space-y-3 md:space-y-4">
      <h2 id="visits-heading" className="type-headline-sm md:type-headline-md">
        Recent Visits
      </h2>
      <ul className="divide-y divide-outline-variant border-y border-outline-variant">
        {visits.map(({ id, serviceName, date, barber, total }) => (
          <li key={id} className="flex items-center justify-between gap-4 py-4">
            <div className="space-y-0.5">
              <p className="type-title-md">{serviceName}</p>
              <p className="type-body-sm text-on-surface-variant tabular-nums">
                {formatDate(date, "medium")} • {barber.name}
              </p>
            </div>
            <div className="flex flex-col items-end md:flex-row md:items-center md:gap-6">
              <p className="type-title-md tabular-nums">{formatMoney(total)}</p>
              <Link
                href={ROUTES.booking}
                className="type-label-md py-1 text-primary-text hover:underline"
              >
                Rebook<span className="sr-only"> {serviceName}</span>{" "}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
