import { BarbersPreview } from "@/components/landing/barbers-preview";
import { Hero } from "@/components/landing/hero";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHeader } from "@/components/landing/landing-header";
import { Prices } from "@/components/landing/prices";
import { Reviews } from "@/components/landing/reviews";
import { Visit } from "@/components/landing/visit";
import { Work } from "@/components/landing/work";
import {
  getBarbers,
  getLookbook,
  getServices,
  getShop,
  getTestimonials,
} from "@/lib/data/shop";

export default async function Home() {
  const [shop, services, barbers, lookbook, testimonials] = await Promise.all([
    getShop(),
    getServices(),
    getBarbers(),
    getLookbook(),
    getTestimonials(),
  ]);

  return (
    <div className="landing flex flex-1 flex-col bg-white text-ink">
      <LandingHeader />
      <main className="flex-1">
        <Hero services={services} barbers={barbers} />
        <Visit shop={shop} />
        <div className="overflow-hidden bg-paper py-16 md:py-28">
          <Work items={lookbook} />
          <div className="mx-auto mt-16 grid max-w-page gap-14 px-5 md:mt-28 md:px-12 lg:grid-cols-2 lg:gap-24">
            <Reviews testimonials={testimonials} />
            <Prices services={services} />
          </div>
        </div>
        <BarbersPreview barbers={barbers} />
      </main>
      <LandingFooter shop={shop} />
    </div>
  );
}
