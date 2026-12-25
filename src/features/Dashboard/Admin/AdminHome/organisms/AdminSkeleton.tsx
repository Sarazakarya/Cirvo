import { Skeleton } from "@/components/ui/skeleton";

const DashboardSkeleton = () => (
  <div className="flex min-h-screen" aria-busy="true" aria-label="Loading">
    <aside className="hidden w-64 space-y-3 border-e border-border p-4 lg:block">
      <Skeleton className="mb-6 h-9 w-32" />

      {Array.from({ length: 7 }, (_, i) => (
        <Skeleton key={i} className="h-10 w-full" />
      ))}
    </aside>

    <div className="min-w-0 flex-1">
      <header className="flex h-16 items-center gap-3 border-b border-border px-4 sm:px-6">
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>

        <div className="ms-auto flex items-center gap-2">
          <Skeleton className="hidden h-9 w-64 xl:block" />
          <Skeleton className="h-9 w-28" />
          <Skeleton className="size-9 rounded-full" />
          <Skeleton className="size-9 rounded-full" />
        </div>
      </header>

      <main className="space-y-6 p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Skeleton className="h-80 rounded-lg lg:col-span-2" />
          <Skeleton className="h-80 rounded-lg" />
        </div>
      </main>
    </div>
  </div>
);

export default DashboardSkeleton;
