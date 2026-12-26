import { Skeleton } from "@/components/ui/skeleton";

export default function AccountPreferencesSkeleton() {
  return (
    <div
      className="grid items-start gap-5 lg:grid-cols-2"
      aria-busy="true"
      aria-label="Loading account preferences"
    >
      <div className="space-y-5">
        <div className="ds-bg-card space-y-5 rounded-2xl border border-border p-6">
          <Skeleton className="h-5 w-28" />

          <div className="space-y-5 border-t border-border pt-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="flex items-center justify-between gap-4">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-3 w-40" />
                </div>
                <Skeleton className="h-6 w-11 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="ds-bg-card rounded-2xl border border-border p-6">
          <Skeleton className="mb-5 h-5 w-36" />
          <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-40" />
            </div>
            <Skeleton className="h-9 w-24 rounded-lg" />
          </div>
        </div>
      </div>

      <div className="ds-bg-card rounded-2xl border border-border p-6">
        <Skeleton className="mb-5 h-5 w-40" />

        <div className="space-y-5 border-t border-border pt-4">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex items-center justify-between gap-4">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
