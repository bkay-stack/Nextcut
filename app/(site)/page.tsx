import { Suspense } from "react";
import { BarbersPreview } from "@/components/landing/barbers-preview";
import { Hero } from "@/components/landing/hero";
import { LookbookPreview } from "@/components/landing/lookbook-preview";
import { Philosophy } from "@/components/landing/philosophy";
import { ServicesPreview } from "@/components/landing/services-preview";
import { Testimonials } from "@/components/landing/testimonials";
import { ClosingCta } from "@/components/site/closing-cta";
import { NextSlot } from "@/components/site/next-slot";
import { VisitCard } from "@/components/site/visit-card";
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
    <>
      <Hero rating={shop.rating}>
        <Suspense>
          <NextSlot
            barberIds={barbers.map(({ id }) => id)}
            prefix=" • Next Slot "
          />
        </Suspense>
      </Hero>
      <Philosophy />
      <ServicesPreview services={services} />
      <BarbersPreview barbers={barbers} />
      <LookbookPreview items={lookbook} />
      <Testimonials testimonials={testimonials} />
      <VisitCard shop={shop} />
      <ClosingCta />
    </>
  );
}
