import { ViewTransition, type ReactNode } from "react";

/** Wrap each page's content in this, not a layout: layouts never leave. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
