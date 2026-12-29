import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const INPUT_CLASS =
  "type-body-md w-full rounded border border-outline-variant bg-dark-surface px-4 py-3 text-on-surface outline-none placeholder:text-outline focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary aria-invalid:border-destructive max-md:text-base";

/** A labelled text input, with an optional error and control inside the input. */
export function Field({
  label,
  error,
  inputExtra,
  className,
  id,
  ...props
}: ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
  inputExtra?: ReactNode;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="type-label-md block">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(INPUT_CLASS, inputExtra && "pr-12")}
          {...props}
        />
        {inputExtra}
      </div>
      {error && (
        <p id={`${id}-error`} className="type-body-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
