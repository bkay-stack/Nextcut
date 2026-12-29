import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { BOOKING_STEPS } from "@/constants/booking";
import type { BookingStepId } from "@/types";

export function Step({
  id,
  done,
  error,
  children,
}: {
  id: BookingStepId;
  done: boolean;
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
      <div className="relative flex items-center justify-between gap-4 border-b border-outline-variant pb-3">
        <h2 id={`step-${id}-heading`} className="type-headline-md">
          0{index + 1}. {BOOKING_STEPS[index].label}
        </h2>
        <p className="type-label-md flex shrink-0 items-center gap-2 text-on-surface-variant">
          {index + 1} of {BOOKING_STEPS.length}
          <span
            aria-hidden="true"
            data-done={done || undefined}
            className="flex size-5 scale-50 items-center justify-center rounded-full bg-primary text-on-primary opacity-0 transition-[scale,opacity] duration-300 data-done:scale-100 data-done:opacity-100"
          >
            <Check className="size-3" />
          </span>
        </p>
        {/* Draws itself along the heading once the step is filled in */}
        <span
          aria-hidden="true"
          data-done={done || undefined}
          className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 data-done:scale-x-100"
        />
      </div>
      {error && <p className="swap-in type-body-md text-destructive">{error}</p>}
      {children}
    </section>
  );
}
