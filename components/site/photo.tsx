"use client";

import { useState } from "react";
import Image, { type ImageProps, type StaticImageData } from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/**
 * A photo that fills its frame, with a skeleton until it has loaded. The frame
 * needs a size, a position and overflow-hidden. The image takes its width and
 * height from the file, and CSS stretches it over the frame.
 */
export function Photo({
  alt,
  className,
  ...props
}: Omit<
  ImageProps,
  "src" | "width" | "height" | "fill" | "onLoad" | "onError"
> & {
  src: StaticImageData;
}) {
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
        className={cn("absolute inset-0 size-full", className)}
        onLoad={() => setSettled(true)}
        onError={() => setSettled(true)}
      />
      {!isUrgent && skeleton}
    </>
  );
}
