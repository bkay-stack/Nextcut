import type { ReactNode } from "react";

export function PageHeading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="stagger max-w-2xl space-y-3">
      <p className="type-label-sm text-primary-text uppercase">{label}</p>
      <h1 className="max-md:type-display-md md:type-display-lg">{title}</h1>
      {children && (
        <p className="type-body-md text-pretty text-on-surface-variant md:type-body-lg">
          {children}
        </p>
      )}
    </div>
  );
}
