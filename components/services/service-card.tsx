"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { SERVICE_CATEGORIES } from "@/constants/booking";
import { bookingHref } from "@/lib/booking";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  const [addOns, setAddOns] = useState<string[]>([]);
  const category = SERVICE_CATEGORIES.find(({ id }) => id === service.category);

  return (
    <article className="panel flex h-full flex-col justify-between gap-6 rounded-md p-5 transition-[translate,border-color] duration-300 hover:-translate-y-1.5 hover:border-brand md:p-8">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="type-label-sm text-on-surface-variant uppercase">
              {category?.label}
            </p>
            <h2 className="type-headline-sm md:type-headline-md">
              {service.name}
            </h2>
          </div>
          <div className="shrink-0 text-right tabular-nums">
            <p className="type-title-lg">{formatPrice(service.price)}</p>
            <p className="type-label-md text-on-surface-variant">
              {service.durationMinutes} min
            </p>
          </div>
        </div>
        <p className="type-body-md text-on-surface-variant">
          {service.description}
        </p>

        {service.addOns.length > 0 && (
          <fieldset className="border-t border-outline-variant pt-3">
            <legend className="type-label-sm float-left mb-1.5 text-on-surface-variant uppercase">
              Optional Add-Ons
            </legend>
            <div className="clear-both">
              {service.addOns.map(({ id, name, price }) => (
                <label
                  key={id}
                  className="type-body-sm flex cursor-pointer items-center gap-2.5 py-1.5"
                >
                  <input
                    type="checkbox"
                    checked={addOns.includes(id)}
                    onChange={({ target }) =>
                      setAddOns(
                        target.checked
                          ? [...addOns, id]
                          : addOns.filter((addOn) => addOn !== id)
                      )
                    }
                    className="size-4 accent-primary"
                  />
                  <span className="flex-1">{name}</span>
                  <span className="text-on-surface-variant tabular-nums">
                    +{formatPrice(price)}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {service.included && (
          <div className="space-y-2 border-t border-outline-variant pt-3">
            <p className="type-label-sm text-on-surface-variant uppercase">
              Included Complimentary
            </p>
            <p className="type-body-sm text-on-surface-variant">
              {service.included}
            </p>
          </div>
        )}
      </div>
      <Link
        href={bookingHref({ service: service.id, addOns })}
        className={cn(
          buttonVariants({ variant: "brand", size: "block" }),
          "h-11 w-full text-sm"
        )}
      >
        Book {service.name}
      </Link>
    </article>
  );
}
