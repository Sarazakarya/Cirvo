import { Skeleton } from "@/components/ui/skeleton";

const AccessLinksSkeleton = () => {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <Skeleton className="h-8 w-44 rounded-lg" />
          <Skeleton className="h-4 w-72 max-w-full rounded-md" />
        </div>

        <Skeleton className="h-10 w-28 rounded-lg" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5"
          >
            <Skeleton className="mb-3 h-3 w-24" />
            <Skeleton className="h-7 w-10" />
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 sm:p-4">
        <div className="overflow-x-auto">
          <div className="min-w-[850px]">
            <div className="flex items-center gap-4 rounded-lg bg-gray-100/80 px-4 py-3">
              {["w-32", "w-20", "w-24", "w-16", "w-14", "w-16", "w-16"].map(
                (width, index) => (
                  <Skeleton key={index} className={`h-3 ${width} shrink-0`} />
                ),
              )}
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-gray-100">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-center gap-4 px-4 py-4">
                  <Skeleton className="h-4 w-36 shrink-0" />
                  <Skeleton className="h-4 w-20 shrink-0" />
                  <Skeleton className="h-4 w-24 shrink-0" />
                  <Skeleton className="h-4 w-16 shrink-0" />
                  <Skeleton className="h-4 w-12 shrink-0" />
                  <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
                  <Skeleton className="h-8 w-14 shrink-0 rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  );
};

export default AccessLinksSkeleton;
