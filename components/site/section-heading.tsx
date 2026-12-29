import type { ReactNode } from "react";

/** A small label above a display heading, with an optional link beside it. */
export function SectionHeading({
  label,
  title,
  id,
  children,
}: {
  label: string;
  title: string;
  id: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div className="space-y-2">
        <p className="type-label-sm text-on-surface-variant uppercase">
          {label}
        </p>
        <h2 id={id} className="type-display-md">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
