import { Hero } from "@/components/landing/hero";
import { LandingHeader } from "@/components/landing/landing-header";
import { getBarbers, getServices } from "@/lib/data/shop";

export default async function Home() {
  const [services, barbers] = await Promise.all([getServices(), getBarbers()]);

  return (
    <div className="landing flex flex-1 flex-col bg-ink">
      <LandingHeader />
      <main className="flex-1">
        <Hero services={services} barbers={barbers} />
      </main>
    </div>
  );
}
