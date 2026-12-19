import { Skeleton } from "@/components/ui/skeleton";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";

const MySessionsSkeleton = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>

        <div className="flex gap-2 rounded-lg border border-border p-1">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-8 w-20 rounded-md" />
          ))}
        </div>
      </div>

      <Panel>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 border-b border-border py-4 last:border-0"
            >
              <Skeleton className="h-10 w-1 rounded-full" />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-3 w-28" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-14" />
              </div>

              <Skeleton className="h-7 w-20 rounded-full" />
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
};

export default MySessionsSkeleton;
