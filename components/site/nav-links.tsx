"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types";

export function NavLinks({ nav }: { nav: readonly NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden rounded-sm border border-outline p-0.5 lg:flex">
      {nav.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={href === pathname ? "page" : undefined}
            // Slides from link to link when the page changes: see motion.css
            style={
              href === pathname ? { viewTransitionName: "nav-current" } : undefined
            }
            className="rounded-xs px-5 py-2 text-sm transition-colors hover:bg-surface-container-high aria-[current=page]:bg-on-surface aria-[current=page]:text-surface"
          >
            {label}
          </Link>
      ))}
    </nav>
  );
}
