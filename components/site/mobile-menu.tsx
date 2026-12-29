"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

export function MobileMenu({
  nav,
  buttonClassName,
}: {
  nav: readonly NavItem[];
  buttonClassName?: string;
}) {
  const currentHref = usePathname();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const Icon = open ? X : Menu;

  return (
    <div ref={container} className="lg:hidden">
      <button
        ref={toggle}
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex size-10 items-center justify-center rounded-full border border-outline-variant transition-colors hover:bg-surface-container-high",
          buttonClassName
        )}
      >
        <Icon aria-hidden="true" className="size-4.5" />
      </button>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-outline-variant bg-surface-container-low px-5 py-2 duration-surface-enter ease-atelier animate-in fade-in-0 md:px-12"
      >
        <ul className="divide-y divide-outline-variant">
          {nav.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={href === currentHref ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "type-headline-sm block py-3.5",
                  href === currentHref && "text-primary-text"
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
