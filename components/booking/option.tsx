import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** A radio button drawn as a card. The input stays for keyboards and screen readers. */
export function Option({
  className,
  children,
  ...props
}: ComponentProps<"input">) {
  return (
    <label
      className={cn(
        "panel relative cursor-pointer rounded transition-[color,background-color,border-color,box-shadow,scale,translate] duration-200 hover:-translate-y-0.5 hover:border-primary active:scale-[0.97] has-checked:border-primary has-checked:ring-1 has-checked:ring-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary",
        className
      )}
    >
      <input type="radio" className="sr-only" {...props} />
      {children}
    </label>
  );
}
