import { Skeleton } from "@/components/ui/skeleton";

const AdminOverviewSkeleton = () => (
  <div className="w-full space-y-6">
    <div className="space-y-2">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-80 max-w-full" />
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="rounded-2xl border border-border p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="size-10 rounded-xl" />
          </div>
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-3 w-32" />
        </div>
      ))}
    </div>

    <div className="rounded-2xl border border-border p-5 space-y-5">
      <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-9 w-32 rounded-lg" />
      </div>
      <Skeleton className="h-64 w-full rounded-xl" />
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 rounded-2xl border border-border p-5 space-y-5">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-52 w-full rounded-xl" />
        <div className="flex justify-between gap-3">
          {[1, 2, 3, 4].map((item) => (
            <Skeleton key={item} className="h-4 w-16" />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border p-5 space-y-5">
        <Skeleton className="h-6 w-36" />
        {[1, 2, 3].map((item) => (
          <div key={item} className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 rounded-2xl border border-border p-5 space-y-5">
        <Skeleton className="h-6 w-40" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Skeleton key={item} className="aspect-video rounded-xl" />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border p-5 space-y-5">
        <Skeleton className="h-6 w-36" />
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="flex items-center gap-3">
            <Skeleton className="size-9 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AdminOverviewSkeleton;
