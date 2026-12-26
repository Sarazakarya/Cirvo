import { Skeleton } from "@/components/ui/skeleton";

const PreferencesSectionSkeleton = () => {
  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48 bg-white" />
          <Skeleton className="h-4 w-72 max-w-full bg-white" />
        </div>

        <Skeleton className="h-9 w-32 rounded-lg bg-white" />
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6">
          <Skeleton className="h-6 w-44 bg-gray-100" />

          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="space-y-3">
              <Skeleton className="h-4 w-36 bg-gray-100" />
              <Skeleton className="h-10 w-full rounded-lg bg-gray-100" />
            </div>
          ))}
        </div>

        <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6">
          <Skeleton className="h-6 w-48 bg-gray-100" />

          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <Skeleton className="h-4 w-32 bg-gray-100" />
                <Skeleton className="h-3 w-48 max-w-full bg-gray-100" />
              </div>

              <Skeleton className="h-6 w-11 shrink-0 rounded-full bg-gray-100" />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-red-100 bg-white p-6">
        <Skeleton className="h-6 w-32 bg-gray-100" />
        <Skeleton className="h-4 w-64 max-w-full bg-gray-100" />
        <Skeleton className="h-9 w-36 rounded-lg bg-gray-100" />
      </div>
    </section>
  );
};

export default PreferencesSectionSkeleton;
