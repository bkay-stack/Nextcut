import type { Metadata } from "next";
import { BarberCard } from "@/components/barbers/barber-card";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { PageHeading } from "@/components/site/page-heading";
import { getBarbers } from "@/lib/data/shop";

export const metadata: Metadata = { title: "Barbers" };

export default async function BarbersPage() {
  const barbers = await getBarbers();

  return (
    <PageTransition>
      <div className="mx-auto max-w-page space-y-8 px-5 py-8 md:space-y-12 md:px-12 md:py-16">
        <PageHeading
          label="Master Artisans"
          title="Barber Profiles & Availability"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {barbers.map((barber, index) => (
            <Reveal as="li" key={barber.id} index={index}>
              <BarberCard barber={barber} />
            </Reveal>
          ))}
        </ul>
      </div>
    </PageTransition>
  );
}
