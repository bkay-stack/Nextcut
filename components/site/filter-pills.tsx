"use client";

import { Button } from "@/components/ui/button";

export const ALL = "all";

/** A row of buttons that narrows a list to one category, or shows them all. */
export function FilterPills<Id extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { id: Id; label: string }[];
  value: Id | typeof ALL;
  onChange: (value: Id | typeof ALL) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2.5">
      {[{ id: ALL, label: "All" } as const, ...options].map((option) => (
        <Button
          key={option.id}
          variant={option.id === value ? "brand" : "quiet"}
          size="block"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className="px-5"
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
