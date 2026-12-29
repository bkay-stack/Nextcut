import type { Metadata } from "next";
import { BarberCard } from "@/components/barbers/barber-card";
import { PageHeading } from "@/components/site/page-heading";
import { getBarbers } from "@/lib/data/shop";

export const metadata: Metadata = { title: "Barbers" };

export default async function BarbersPage() {
  const barbers = await getBarbers();

  return (
    <div className="mx-auto max-w-page space-y-8 px-5 py-8 md:space-y-12 md:px-12 md:py-16">
      <PageHeading
        label="Master Artisans"
        title="Barber Profiles & Availability"
      />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {barbers.map((barber) => (
          <li key={barber.id}>
            <BarberCard barber={barber} />
          </li>
        ))}
      </ul>
    </div>
  );
}
