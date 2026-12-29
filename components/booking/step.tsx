import type { ReactNode } from "react";
import { BOOKING_STEPS } from "@/constants/booking";
import type { BookingStepId } from "@/types";

export function Step({
  id,
  error,
  children,
}: {
  id: BookingStepId;
  error?: string | false;
  children: ReactNode;
}) {
  const index = BOOKING_STEPS.findIndex((step) => step.id === id);

  return (
    <section
      id={`step-${id}`}
      tabIndex={-1}
      aria-labelledby={`step-${id}-heading`}
      className="scroll-mt-20 space-y-4 outline-none md:scroll-mt-28"
    >
      <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-3">
        <h2 id={`step-${id}-heading`} className="type-headline-md">
          0{index + 1}. {BOOKING_STEPS[index].label}
        </h2>
        <p className="type-label-md shrink-0 text-on-surface-variant">
          {index + 1} of {BOOKING_STEPS.length}
        </p>
      </div>
      {error && <p className="type-body-md text-destructive">{error}</p>}
      {children}
    </section>
  );
}
