import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Goes inside a <dl>. Children are the <dd> elements for the metric. */
export function MetricCard({
  label,
  icon: Icon,
  className,
  children,
}: {
  label: string;
  icon: LucideIcon;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "panel flex flex-col gap-1 rounded-md p-4 transition-[translate,border-color] duration-300 hover:-translate-y-1.5 hover:border-brand md:justify-between md:gap-3 md:p-6",
        className
      )}
    >
      <dt className="type-label-sm flex items-center justify-between text-on-surface-variant uppercase">
        {label}
        <Icon
          aria-hidden="true"
          className="hidden size-4.5 text-primary-text md:block"
        />
      </dt>
      {children}
    </div>
  );
}
