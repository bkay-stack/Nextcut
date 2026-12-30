import { Skeleton, SkeletonText } from "@/components/ui/skeleton";

/** The booking pass's shape, shown until the browser has read the booking. */
export function ConfirmationSkeleton() {
  return (
    <div
      role="status"
      className="panel w-full max-w-xl space-y-6 rounded-md p-5 md:space-y-8 md:p-10"
    >
      <span className="sr-only">Loading your booking…</span>
      <div className="space-y-3 border-b border-outline-variant pb-6">
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-6 w-28 rounded-full" />
          <Skeleton className="h-4 w-24" />
        </div>
        <p className="type-display-md">
          <SkeletonText className="w-96" />
        </p>
        <p className="type-body-md">
          <SkeletonText className="w-60" />
        </p>
        <Skeleton className="h-10.5 rounded" />
      </div>
      <div className="flex items-center gap-4 rounded border border-outline-variant p-4 md:gap-5 md:p-5">
        <Skeleton className="h-20 w-16 shrink-0 rounded" />
        <div className="type-body-md flex-1 space-y-1">
          <SkeletonText className="w-24" />
          <SkeletonText className="block w-48" />
          <SkeletonText className="w-40" />
        </div>
      </div>
      <div className="grid gap-4 border-y border-outline-variant py-5 sm:grid-cols-2">
        <Skeleton className="h-14" />
        <Skeleton className="h-14" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Skeleton className="h-12 rounded" />
        <Skeleton className="h-12 rounded" />
      </div>
    </div>
  );
}
