import { Photo } from "@/components/site/photo";
import { cn } from "@/lib/utils";
import type { Barber } from "@/types";

/**
 * A barber's portrait, or their initial until there is a photo. Set the size
 * with className. The name always appears next to it, so it is hidden from
 * screen readers.
 */
export function BarberPhoto({
  barber: { name, imageUrl },
  sizes,
  className,
}: {
  barber: Pick<Barber, "name" | "imageUrl">;
  sizes: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden bg-surface-container-high font-heading text-xl text-on-surface",
        className
      )}
    >
      {imageUrl ? (
        <Photo
          src={imageUrl}
          alt=""
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        name[0]
      )}
    </span>
  );
}
