import { Navigation } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Shop } from "@/types";

export function DirectionsLink({
  shop,
  className,
}: {
  shop: Pick<Shop, "street" | "city">;
  className?: string;
}) {
  const query = new URLSearchParams({
    api: "1",
    destination: `${shop.street}, ${shop.city}`,
  });

  return (
    <a
      href={`https://www.google.com/maps/dir/?${query}`}
      target="_blank"
      rel="noreferrer"
      className={cn(
        buttonVariants({ variant: "glass", size: "pill" }),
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
