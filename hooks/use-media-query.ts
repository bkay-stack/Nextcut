"use client";

import { useCallback, useSyncExternalStore } from "react";
import { BREAKPOINTS } from "@/constants/breakpoints";

/**
 * Tracks a CSS media query. Returns false on the server and while hydrating,
 * so prefer Tailwind's responsive classes when only styling changes.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

/** True from the given Tailwind breakpoint upwards. */
export function useBreakpoint(breakpoint: keyof typeof BREAKPOINTS): boolean {
  return useMediaQuery(`(min-width: ${BREAKPOINTS[breakpoint]})`);
}
