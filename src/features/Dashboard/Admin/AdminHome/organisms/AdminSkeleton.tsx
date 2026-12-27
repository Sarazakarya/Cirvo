import { Skeleton } from "@/components/ui/skeleton";

const AdminOverviewSkeleton = () => (
  <div className="w-full space-y-6 bg-white">
    <div className="rounded-2xl bg-white p-4">
      <Skeleton className="h-16 w-full rounded-xl" />
    </div>

    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="space-y-3 rounded-2xl border border-gray-100 bg-white p-4"
        >
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-3 w-28" />
        </div>
      ))}
    </div>

    <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-4">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-10 w-full" />
      <div className="grid gap-3 md:grid-cols-2">
        <Skeleton className="h-36 w-full rounded-xl" />
        <Skeleton className="h-36 w-full rounded-xl" />
      </div>
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-4 lg:col-span-2">
        <Skeleton className="h-6 w-44" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>

      <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-4">
        <Skeleton className="h-6 w-36" />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-32" />
            </div>
            <Skeleton className="h-6 w-14 rounded-full" />
          </div>
        ))}
      </div>
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-4 lg:col-span-2">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>

      <div className="space-y-4 rounded-2xl border border-gray-100 bg-white p-4">
        <Skeleton className="h-6 w-36" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-3 w-full" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AdminOverviewSkeleton;
