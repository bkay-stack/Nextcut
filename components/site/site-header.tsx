import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { NavLinks } from "@/components/site/nav-links";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

export function SiteHeader({
  nav,
  action,
  menu,
}: {
  nav: readonly NavItem[];
  /** Shown before the booking button. */
  action?: ReactNode;
  /** Navigation for screens too narrow for the links, shown last. */
  menu?: ReactNode;
}) {
  return (
    <header className="glass sticky top-0 z-40 border-x-0! border-t-0!">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 md:h-20 md:gap-8 md:px-12">
        <Logo />

        <NavLinks nav={nav} />

        <div className="flex items-center gap-2">
          {action}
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
