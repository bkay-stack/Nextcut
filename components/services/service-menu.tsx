"use client";

import { useState } from "react";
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
          onChange={setCategory}
        />
      </div>
      <ul className="grid gap-5 lg:grid-cols-2 lg:gap-8">
        {shown.map((service) => (
          <li key={service.id} className="lg:last:odd:col-span-2">
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>
    </div>
  );
}
