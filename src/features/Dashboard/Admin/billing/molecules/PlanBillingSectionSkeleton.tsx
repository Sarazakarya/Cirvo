import { Skeleton } from "@/components/ui/skeleton";

const PlanBillingSectionSkeleton = () => {
  return (
    <section className="w-full space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48 bg-white" />
        <Skeleton className="h-4 w-72 max-w-full bg-white" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6">
          <Skeleton className="h-5 w-36 bg-gray-100" />
          <Skeleton className="h-8 w-28 bg-gray-100" />
          <Skeleton className="h-3 w-full bg-gray-100" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-12 w-full bg-gray-100" />
            <Skeleton className="h-12 w-full bg-gray-100" />
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6">
          <Skeleton className="h-5 w-32 bg-gray-100" />
          <Skeleton className="h-8 w-40 bg-gray-100" />
          <Skeleton className="h-4 w-28 bg-gray-100" />
          <Skeleton className="h-10 w-36 bg-gray-100" />
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6">
        <Skeleton className="h-6 w-40 bg-gray-100" />

        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4 last:border-0"
            >
              <Skeleton className="h-4 w-24 bg-gray-100" />
              <Skeleton className="h-4 w-20 bg-gray-100" />
              <Skeleton className="h-4 w-16 bg-gray-100" />
              <Skeleton className="h-5 w-16 rounded-full bg-gray-100" />
              <Skeleton className="h-8 w-20 bg-gray-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlanBillingSectionSkeleton;
