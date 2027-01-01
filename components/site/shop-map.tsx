"use client";

import { useEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { mapEmbedHref } from "@/lib/links";
import type { Shop } from "@/types";

/**
 * A live Google map of the shop that fills its frame. The frame needs a size, a
 * position and overflow-hidden. The map is heavier than the rest of the page,
 * so it is only fetched once the frame is scrolled to. No head start: the frame
 * is just below the first screen, where that would fetch it as the page opens.
 */
export function ShopMap({
  shop,
}: {
  shop: Pick<Shop, "name" | "street" | "city">;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!frame.current || inView) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true);
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [inView]);

  return (
    <div ref={frame} className="absolute inset-0">
      {inView && (
        <iframe
          src={mapEmbedHref(shop)}
          title={`Map of ${shop.name}`}
          allowFullScreen
          onLoad={() => setSettled(true)}
          className="size-full border-0"
        />
      )}
      <Skeleton
        data-settled={settled || undefined}
        className="photo-skeleton pointer-events-none absolute inset-0 rounded-none"
      />
    </div>
  );
}
