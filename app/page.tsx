import { Hero } from "@/components/landing/hero";
import { ServicesSection } from "@/components/landing/services-section";
import { PublicHeader } from "@/components/site/public-header";
import { getBarbers, getServices } from "@/lib/data/shop";

export default async function Home() {
  const [services, barbers] = await Promise.all([getServices(), getBarbers()]);

  return (
    <div className="light flex flex-1 flex-col bg-surface">
      <PublicHeader />
      <main className="flex-1">
        <Hero services={services} barbers={barbers} />
        <ServicesSection services={services} />
      </main>
    </div>
  );
}
