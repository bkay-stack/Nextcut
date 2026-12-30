import { cn } from "cn"

/** A gray shape that stands in for something still loading. */
function Skeleton({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="skeleton"
      className={cn(
        "skeleton-shimmer relative block overflow-hidden rounded-sm bg-muted",
        className
      )}
      {...props}
    />
  )
}

/** One line of text. It takes the type size of the element around it. */
function SkeletonText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <Skeleton
      className={cn("inline-block h-[0.75em] max-w-full", className)}
      {...props}
    />
  )
}

export { Skeleton, SkeletonText }
