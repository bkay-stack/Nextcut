"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * A photo that fills its frame, with a skeleton until it has loaded. The frame
 * needs a size, a position and overflow-hidden.
 */
export function Photo({
  alt,
  ...props
}: Omit<ImageProps, "fill" | "onLoad" | "onError">) {
  const [settled, setSettled] = useState(false);
  // Photos needed at once may arrive before the scripts that would uncover
  // them, so their skeleton goes behind instead of fading out on top
  const isUrgent = props.preload || props.loading === "eager";
  const skeleton = (
    <Skeleton
      data-settled={settled || undefined}
      className="photo-skeleton pointer-events-none absolute inset-0 rounded-none"
    />
  );

  return (
    <>
      {isUrgent && skeleton}
      <Image
        {...props}
        alt={alt}
        fill
        onLoad={() => setSettled(true)}
        onError={() => setSettled(true)}
      />
      {!isUrgent && skeleton}
    </>
  );
}
