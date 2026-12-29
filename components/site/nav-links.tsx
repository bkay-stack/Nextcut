"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types";

export function NavLinks({ nav }: { nav: readonly NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden rounded-sm border border-paper/60 bg-ink/30 p-0.5 lg:flex">
      {nav.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={href === pathname ? "page" : undefined}
            className="rounded-xs px-5 py-2 text-sm transition-colors hover:bg-paper/15 aria-[current=page]:bg-paper aria-[current=page]:text-ink"
          >
            {label}
          </Link>
      ))}
    </nav>
  );
}
