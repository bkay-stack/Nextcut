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
  overlay = false,
}: {
  nav: readonly NavItem[];
  /** Shown before the booking button. */
  action?: ReactNode;
  /** Navigation for screens too narrow for the links, shown last. */
  menu?: ReactNode;
  /** Sits on top of the photo that opens the page. */
  overlay?: boolean;
}) {
  return (
    <header
      className={cn(
        "z-40",
        overlay
          ? "absolute inset-x-0 top-0"
          : "sticky top-0 border-b border-outline-variant bg-ink/95 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-18 max-w-page items-center justify-between gap-4 px-5 md:h-24 md:px-12">
        <Logo />

        <NavLinks nav={nav} />

        <div className="flex items-center gap-2 md:gap-5">
          {action}
          <Link
            href={ROUTES.booking}
            className={cn(
              buttonVariants({ variant: "brand", size: "block" }),
              "max-md:h-10 max-md:px-4"
            )}
          >
            Book now
          </Link>
          {menu}
        </div>
      </div>
    </header>
  );
}
