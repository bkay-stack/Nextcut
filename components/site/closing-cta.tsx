import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

export function ClosingCta() {
  return (
    <section
      aria-labelledby="closing-heading"
      className="bg-surface-dim px-5 py-16 text-center md:py-24"
    >
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-5 md:gap-6">
        <p className="type-label-sm text-on-surface-variant uppercase">
          Private Appointments
        </p>
        <h2 id="closing-heading" className="type-display-md text-balance">
          Your Next Fresh Cut Starts Here.
        </h2>
        <p className="type-body-md max-w-xl text-on-surface-variant md:type-body-lg">
          Reserve your chair with our master barbers and step into a calmer
          standard of grooming.
        </p>
        <Link
          href={ROUTES.booking}
          className={cn(
            buttonVariants({ variant: "brand", size: "block" }),
            "h-13 px-8 text-sm max-md:w-full"
          )}
        >
          Book Your Appointment
        </Link>
      </Reveal>
    </section>
  );
}
