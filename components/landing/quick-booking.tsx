import type { ComponentProps, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import Form from "next/form";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Barber, Service } from "@/types";

/**
 * Opens the booking page with these choices made. They travel in the address,
 * so never ask for a name, phone number or email here.
 */
export function QuickBooking({
  services,
  barbers,
  nextSlot,
}: {
  services: Service[];
  barbers: Barber[];
  nextSlot: ReactNode;
}) {
  return (
    <Form
      action={ROUTES.booking}
      aria-labelledby="quick-booking-heading"
      className="space-y-3 rounded-lg bg-band p-5 md:max-w-sm md:p-6 lg:row-start-1"
    >
      <h2 id="quick-booking-heading" className="pb-2 text-xl">
        Make an appointment
      </h2>
      <Select label="Service" name="service">
        <option value="">Choose a service</option>
        {services.map(({ id, name, price }) => (
          <option key={id} value={id}>
            {name}, {formatPrice(price)}
          </option>
        ))}
      </Select>
      <Select label="Barber" name="barber">
        <option value="">Choose a barber</option>
        {barbers.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </Select>
      <div className="flex items-center justify-between gap-3 pt-1">
        <p className="text-xs/5 text-paper/80">
          Next opening
          <span className="block text-sm text-paper tabular-nums">
            {nextSlot}
          </span>
        </p>
        <button
          type="submit"
          className={buttonVariants({ variant: "brand", size: "block" })}
        >
          Pick a time
        </button>
      </div>
    </Form>
  );
}

function Select({
  label,
  className,
  ...props
}: ComponentProps<"select"> & { label: string }) {
  return (
    <div className="relative">
      <select
        aria-label={label}
        className={cn(
          "h-11 w-full appearance-none rounded-sm border border-paper/50 bg-ink/30 pr-10 pl-3.5 text-base text-paper transition-colors hover:border-paper md:text-sm [&>option]:bg-ink",
          className
        )}
        {...props}
      />
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 right-3.5 size-4"
      />
    </div>
  );
}
