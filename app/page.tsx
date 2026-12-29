import { Hero } from "@/components/landing/hero";
import { ServiceMarquee } from "@/components/landing/service-marquee";
import { ServicesSection } from "@/components/landing/services-section";
import { PageTransition } from "@/components/motion/page-transition";
import { PublicHeader } from "@/components/site/public-header";
import { getBarbers, getServices } from "@/lib/data/shop";

export default async function Home() {
  const [services, barbers] = await Promise.all([getServices(), getBarbers()]);

  return (
    <>
      <PublicHeader />
      <main className="flex-1">
        <PageTransition>
          <div>
            <Hero services={services} barbers={barbers} />
            <ServiceMarquee services={services} />
            <ServicesSection services={services} />
          </div>
        </PageTransition>
      </main>
    </>
  );
}
