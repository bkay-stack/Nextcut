import type { ReactNode } from "react";

/** Says that something is not connected yet. Remove each one when it is. */
export function PreviewNotice({ children }: { children: ReactNode }) {
  return (
    <p className="type-body-sm rounded bg-primary-container px-4 py-3 text-on-primary-container">
      {children}
    </p>
  );
}
