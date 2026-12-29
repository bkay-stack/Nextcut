import type { ReactNode } from "react";
import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

const ACTION = "h-12 w-full text-sm tracking-[0.1px] md:w-auto md:px-7";

export function Hero({
  rating,
  children,
}: {
  rating: number;
  /** Shown after the rating. */
  children?: ReactNode;
}) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-135 items-end overflow-hidden border-b border-outline-variant md:min-h-160 md:items-center"
    >
      <Image
        src="/images/sample/atelier-interior.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {/* Darkens the photo behind the text: from the bottom on a phone, from the left above that */}
      <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/75 to-black/35 md:bg-linear-to-r md:to-black/25" />

      <div className="relative mx-auto flex w-full max-w-page flex-col gap-6 px-5 pt-16 pb-10 md:gap-12 md:px-12 md:py-24">
        <div className="flex max-w-xl flex-col items-start gap-4 md:gap-6">
          <p className="glass type-label-sm rounded-full px-4 py-1.5 text-primary-text uppercase">
            Bespoke Grooming Atelier
          </p>
          <h1 id="hero-heading" className="type-display-lg text-balance">
            Your Style. Your Identity. Your Barber.
          </h1>
          <p className="type-body-md max-w-md text-pretty text-on-surface-variant md:type-body-lg">
            Premium grooming for men who appreciate detail, confidence and
            craftsmanship.
          </p>
          <div className="flex w-full flex-col gap-3 pt-2 md:flex-row md:gap-4">
            <Link
              href={ROUTES.booking}
              className={cn(
                buttonVariants({ variant: "cta", size: "pill" }),
                ACTION
              )}
            >
              Book an Appointment
            </Link>
            <Link
              href="#services"
              className={cn(
                buttonVariants({ variant: "glass", size: "pill" }),
                ACTION
              )}
            >
              Explore Services
            </Link>
          </div>
        </div>

        <p className="glass type-label-md inline-flex items-center gap-2.5 self-start rounded-full px-5 py-2.5 tabular-nums md:self-end">
          <Star
            aria-hidden="true"
            className="size-4 fill-current text-primary-text"
          />
          <span>
            {rating.toFixed(1)} Rating{children}
          </span>
        </p>
      </div>
    </section>
  );
}
