import { Skeleton } from "@/components/ui/skeleton";

const RoomsSectionSkeleton = () => (
  <section className="w-full space-y-6 ">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="space-y-2">
        <Skeleton className="h-8 w-40 bg-white" />
        <Skeleton className="h-4 w-64 bg-white" />
      </div>
      <Skeleton className="h-9 w-32 rounded-lg bg-gray-100" />
    </div>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="space-y-4 rounded-2xl border border-gray-100 bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <Skeleton className="size-11 rounded-xl bg-gray-100" />
            <Skeleton className="h-6 w-16 rounded-full bg-gray-100" />
          </div>

          <div className="space-y-2">
            <Skeleton className="h-5 w-32 bg-gray-100" />
            <Skeleton className="h-4 w-24 bg-gray-100" />
          </div>

          <Skeleton className="h-28 w-full rounded-xl bg-gray-100" />

          <div className="flex justify-between">
            <Skeleton className="h-8 w-24 rounded-lg bg-gray-100" />
            <Skeleton className="h-8 w-20 rounded-lg bg-gray-100" />
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default RoomsSectionSkeleton;
