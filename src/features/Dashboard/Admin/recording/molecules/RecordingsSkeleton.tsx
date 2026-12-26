import { Skeleton } from "@/components/ui/skeleton";

const RecordingsSkeleton = () => {
  return (
    <div className="w-full space-y-5 bg-white">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Skeleton className="size-11 shrink-0 rounded-xl bg-white" />

          <div className="space-y-2">
            <Skeleton className="h-4 w-40 bg-white" />
            <Skeleton className="h-3 w-56 max-w-full bg-white" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-9 w-28 rounded-lg bg-white" />
          <Skeleton className="h-9 w-24 rounded-lg bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-200 bg-white p-4"
          >
            <Skeleton className="mb-3 h-3 w-24 bg-white" />
            <Skeleton className="h-7 w-12 bg-white" />
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4">
        <div className="mb-5 flex items-center justify-between gap-3">
          <Skeleton className="h-5 w-32 bg-white" />
          <Skeleton className="h-9 w-28 rounded-lg bg-white" />
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[850px]">
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr] gap-4 rounded-lg bg-white px-4 py-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-3 w-20 bg-white" />
              ))}
            </div>

            <div className="divide-y divide-gray-100">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr] items-center gap-4 px-4 py-4"
                >
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-9 shrink-0 rounded-lg bg-white" />
                    <div className="space-y-2">
                      <Skeleton className="h-3.5 w-32 bg-white" />
                      <Skeleton className="h-3 w-24 bg-white" />
                    </div>
                  </div>

                  <Skeleton className="h-4 w-24 bg-white" />
                  <Skeleton className="h-4 w-16 bg-white" />
                  <Skeleton className="h-4 w-14 bg-white" />

                  <div className="flex items-center justify-between gap-3">
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-20 rounded-full bg-white" />
                      <Skeleton className="h-2 w-24 rounded-full bg-white" />
                    </div>

                    <Skeleton className="size-8 shrink-0 rounded-lg bg-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecordingsSkeleton;
