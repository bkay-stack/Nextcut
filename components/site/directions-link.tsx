import { Navigation } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { directionsHref } from "@/lib/links";
import { cn } from "@/lib/utils";
import type { Shop } from "@/types";

export function DirectionsLink({
  shop,
  className,
}: {
  shop: Pick<Shop, "street" | "city">;
  className?: string;
}) {
  return (
    <a
      href={directionsHref(shop)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        buttonVariants({ variant: "quiet", size: "block" }),
        "h-12 text-sm",
        className
      )}
    >
      <Navigation aria-hidden="true" />
      Get Directions
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
