import type { ReactNode } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

export function SiteHeader({
  nav,
  currentHref,
  menu,
}: {
  nav: readonly NavItem[];
  currentHref: string;
  /** Navigation for screens too narrow for the links, shown last. */
  menu?: ReactNode;
}) {
  return (
    <header className="glass sticky top-0 z-40 border-x-0! border-t-0!">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 md:h-20 md:gap-8 md:px-12">
        <Link href={ROUTES.home} className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-full border border-outline-variant font-heading text-lg font-semibold md:size-10"
          >
            {SITE.name[0]}
          </span>
          <span className="type-headline-sm tracking-wide">{SITE.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map(({ label, href }) => {
            const isCurrent = href === currentHref;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "type-label-lg border-b pb-0.5 transition-colors",
                  isCurrent
                    ? "border-primary text-primary-text"
                    : "border-transparent text-on-surface-variant hover:text-on-surface"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={ROUTES.booking}
            className={cn(
              buttonVariants({ variant: "cta", size: "pill" }),
              "px-4 md:px-6 md:text-sm md:tracking-[0.1px]"
            )}
          >
            <span className="md:hidden">Book Now</span>
            <span className="hidden md:inline">Book Appointment</span>
          </Link>
          {menu}
        </div>
      </div>
    </header>
  );
}
