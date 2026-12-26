import { Skeleton } from "@/components/ui/skeleton";

const StudentsAttendanceSkeleton = () => {
  return (
    <section className="w-full space-y-6" aria-busy="true">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <Skeleton className="h-8 w-52 bg-white " />
          <Skeleton className="h-4 w-72 max-w-full bg-white " />
        </div>

        <Skeleton className="h-9 w-28 rounded-lg bg-white " />
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-200 bg-white p-4"
          >
            <Skeleton className="mb-3 h-3 w-24" />
            <Skeleton className="h-7 w-16" />
            <Skeleton className="mt-2 h-3 w-20" />
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4">
        <div className="mb-5 flex items-center justify-between gap-3">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-9 w-28 rounded-lg" />
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[750px]">
            <div className="grid grid-cols-5 gap-4 rounded-lg bg-gray-50 px-4 py-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-3 w-20" />
              ))}
            </div>

            <div className="divide-y divide-gray-100">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="grid grid-cols-5 items-center gap-4 px-4 py-4"
                >
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-9 shrink-0 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-3.5 w-28" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  </div>

                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                  <Skeleton className="h-8 w-24 rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentsAttendanceSkeleton;
