import { Skeleton } from "@/components/ui/skeleton";

const VirtualOfficeSkeleton = () => {
  return (
    <div className="w-full space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <Skeleton className="h-8 w-44" />
          <Skeleton className="h-4 w-64" />
        </div>
        <Skeleton className="h-10 w-32 rounded-lg" />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-white p-4">
        <div className="flex gap-2">
          <Skeleton className="h-9 w-24 rounded-lg" />
          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>
        <Skeleton className="h-9 w-32 rounded-lg" />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_280px]">
        <div className="space-y-4 rounded-2xl border bg-white p-4 sm:p-6">
          <div className="flex justify-between">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>

          <div className="grid min-h-[350px] grid-cols-1 gap-4 rounded-2xl bg-gray-50 p-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-200 bg-white/70 p-5"
              >
                <Skeleton className="size-14 rounded-full" />
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex flex-wrap justify-center gap-3 border-t pt-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="size-11 rounded-full" />
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border bg-white p-4">
          <Skeleton className="h-5 w-32" />

          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 border-b pb-3 last:border-0"
            >
              <Skeleton className="size-9 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="size-2 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VirtualOfficeSkeleton;
