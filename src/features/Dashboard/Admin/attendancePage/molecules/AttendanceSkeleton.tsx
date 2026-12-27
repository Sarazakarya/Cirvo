import { Skeleton } from "@/components/ui/skeleton";

const AttendanceSkeleton = () => {
  return (
    <div className="w-full space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <Skeleton className="h-8 w-40 rounded-lg bg-white" />
          <Skeleton className="h-4 w-64 max-w-full bg-white" />
        </div>

        <Skeleton className="h-10 w-32 rounded-lg" />
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-200 bg-white p-4"
          >
            <Skeleton className="mb-3 h-4 w-24" />
            <Skeleton className="h-8 w-14" />
            <Skeleton className="mt-2 h-3 w-20" />
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row">
        <Skeleton className="h-10 w-full rounded-lg sm:max-w-[220px]" />
        <Skeleton className="h-10 w-full rounded-lg sm:max-w-[180px]" />
        <Skeleton className="h-10 w-full rounded-lg sm:max-w-[180px]" />
        <Skeleton className="h-10 w-full rounded-lg sm:max-w-[180px]" />
      </div>

      {/* Attendance Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4">
        <div className="mb-4 flex items-center justify-between">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[750px]">
            <div className="flex items-center gap-5 rounded-lg bg-gray-50 px-4 py-3">
              {["w-32", "w-24", "w-24", "w-20", "w-20", "w-16"].map(
                (width, index) => (
                  <Skeleton key={index} className={`h-3 ${width} shrink-0`} />
                ),
              )}
            </div>

            <div className="divide-y divide-gray-100">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="flex items-center gap-5 px-4 py-4">
                  <div className="flex w-32 shrink-0 items-center gap-2">
                    <Skeleton className="size-9 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-3 w-20" />
                      <Skeleton className="h-2.5 w-14" />
                    </div>
                  </div>

                  <Skeleton className="h-4 w-24 shrink-0" />
                  <Skeleton className="h-4 w-24 shrink-0" />
                  <Skeleton className="h-4 w-20 shrink-0" />
                  <Skeleton className="h-6 w-20 shrink-0 rounded-full" />
                  <Skeleton className="h-8 w-16 shrink-0 rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceSkeleton;
