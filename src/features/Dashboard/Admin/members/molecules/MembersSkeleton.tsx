"use client";

import { Skeleton } from "@/components/ui/skeleton";

const MembersSkeleton = () => (
  <div className="w-full ">
    <div className="flex flex-wrap items-center justify-between gap-4 ">
      <div className="space-y-2 bg-white">
        <Skeleton className="h-7 w-40 bg-white" />
        <Skeleton className="h-4 w-64 bg-white" />
      </div>
      <Skeleton className="h-10 w-36 rounded-lg" />
    </div>

    <div className="flex flex-wrap items-center justify-between gap-3">
      <Skeleton className="h-10 w-64 max-w-full rounded-lg" />
      <Skeleton className="h-10 w-32 rounded-lg" />
    </div>

    <div className="overflow-hidden rounded-2xl border border-border bg-white">
      <div className="grid grid-cols-4 gap-4 border-b border-border bg-muted/30 p-4">
        {[1, 2, 3, 4].map((item) => (
          <Skeleton key={item} className="h-4 w-20" />
        ))}
      </div>

      <div className="divide-y divide-border">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="grid grid-cols-4 items-center gap-4 p-4">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-28" />
              </div>
            </div>

            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default MembersSkeleton;
