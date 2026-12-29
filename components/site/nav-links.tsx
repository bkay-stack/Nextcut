"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

export function NavLinks({ nav }: { nav: readonly NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
      {nav.map(({ label, href }) => {
        const isCurrent = href === pathname;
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
  );
}
