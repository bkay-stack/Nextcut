import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

export function ClosingCta() {
  return (
    <section
      aria-labelledby="closing-heading"
      className="bg-dark-surface px-5 py-16 text-center md:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 md:gap-6">
        <p className="type-label-sm text-on-dark-surface-variant uppercase">
          Private Appointments
        </p>
        <h2 id="closing-heading" className="type-display-md text-balance">
          Your Next Fresh Cut Starts Here.
        </h2>
        <p className="type-body-md max-w-xl text-on-dark-surface-variant md:type-body-lg">
          Reserve your chair with our master barbers and step into a calmer
          standard of grooming.
        </p>
        <Link
          href={ROUTES.booking}
          className={cn(
            buttonVariants({ variant: "cta", size: "pill" }),
            "h-13 px-8 text-sm max-md:w-full"
          )}
        >
          Book Your Appointment
        </Link>
      </div>
    </section>
  );
}
