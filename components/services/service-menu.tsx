"use client";

import { startTransition, useState, ViewTransition } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ServiceCard } from "@/components/services/service-card";
import { ALL, FilterPills } from "@/components/site/filter-pills";
import { SERVICE_CATEGORIES } from "@/constants/booking";
import type { Service, ServiceCategory } from "@/types";

export function ServiceMenu({ services }: { services: Service[] }) {
  const [category, setCategory] = useState<ServiceCategory | typeof ALL>(ALL);
  const shown = services.filter(
    (service) => category === ALL || service.category === category
  );

  return (
    <div className="space-y-8 md:space-y-12">
      <div className="border-b border-outline-variant pb-6 md:pb-10">
        <FilterPills
          label="Filter services"
          options={SERVICE_CATEGORIES}
          value={category}
          // As a transition, so the cards left behind glide to their new places
          onChange={(next) => startTransition(() => setCategory(next))}
        />
      </div>
      <ul className="grid gap-5 lg:grid-cols-2 lg:gap-8">
        {shown.map((service, index) => (
          <ViewTransition
            key={service.id}
            update="tile"
            exit="tile-out"
            default="none"
          >
            <Reveal
              as="li"
              index={index % 2}
              className="lg:last:odd:col-span-2"
            >
              <ServiceCard service={service} />
            </Reveal>
          </ViewTransition>
        ))}
      </ul>
    </div>
  );
}
