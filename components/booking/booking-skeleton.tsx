import type { ReactNode } from "react";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";

const times = (count: number) => Array.from({ length: count }, (_, i) => i);

function StepSkeleton({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-4">
      <div className="border-b border-outline-variant pb-3">
        <p className="type-headline-md">
          <SkeletonText className="w-56" />
        </p>
      </div>
      {children}
    </div>
  );
}

/** The booking form's shape, shown while its open times load. */
export function BookingSkeleton() {
  return (
    <div
      role="status"
      className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <span className="sr-only">Loading open times…</span>
      <div className="space-y-10 lg:col-span-8 lg:space-y-12">
        <StepSkeleton>
          <div className="space-y-3">
            {times(5).map((index) => (
              <div
                key={index}
                className="panel flex items-center justify-between gap-4 rounded p-4 md:p-5"
              >
                <div className="flex-1">
                  <p className="type-title-md">
                    <SkeletonText className="w-36" />
                  </p>
                  <p className="type-body-sm">
                    <SkeletonText className="w-16 md:w-96" />
                  </p>
                </div>
                <SkeletonText className="w-10" />
              </div>
            ))}
          </div>
        </StepSkeleton>

        <StepSkeleton>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {times(5).map((index) => (
              <div
                key={index}
                className="panel flex flex-col items-center gap-2 rounded p-4 max-md:first:col-span-2"
              >
                <Skeleton className="size-12 rounded-full" />
                <p className="type-label-md">
                  <SkeletonText className="w-16" />
                </p>
                <p className="type-body-sm">
                  <SkeletonText className="w-12" />
                </p>
              </div>
            ))}
          </div>
        </StepSkeleton>

        <StepSkeleton>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {times(6).map((index) => (
              <Skeleton key={index} className="h-16 rounded" />
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {times(12).map((index) => (
              <Skeleton key={index} className="h-9.5 w-24" />
            ))}
          </div>
        </StepSkeleton>

        <StepSkeleton>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <Skeleton className="h-18 rounded" />
            <Skeleton className="h-18 rounded" />
            <Skeleton className="h-28 rounded md:col-span-2" />
          </div>
        </StepSkeleton>
      </div>

      <div className="panel space-y-6 rounded-md p-5 md:p-7 lg:col-span-4">
        <div className="space-y-1 border-b border-outline-variant pb-4">
          <p className="type-label-sm">
            <SkeletonText className="w-40" />
          </p>
          <p className="type-headline-md">
            <SkeletonText className="w-44" />
          </p>
        </div>
        <div className="type-body-md space-y-4">
          {times(3).map((index) => (
            <p key={index} className="flex justify-between gap-4">
              <SkeletonText className="w-20" />
              <SkeletonText className="w-24" />
            </p>
          ))}
        </div>
        <Skeleton className="h-12 rounded" />
      </div>
    </div>
  );
}
