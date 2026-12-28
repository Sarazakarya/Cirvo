import { Skeleton } from "@/components/ui/skeleton";

const ROW_WIDTHS = ["w-40", "w-32", "w-44", "w-36", "w-28"];

const AccessLinksSkeleton = () => (
  <div className="space-y-5" aria-busy="true">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="space-y-2">
        <Skeleton className="h-7 w-44 bg-white" />
        <Skeleton className="h-4 w-72 max-w-full bg-white" />
      </div>
      <Skeleton className="h-10 w-36 rounded-lg" />
    </div>

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 3 }, (_, i) => (
        <div
          key={i}
          className="ds-bg-card flex items-center justify-between rounded-2xl border border-border p-5 shadow-xs"
        >
          <div className="space-y-3">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-8 w-14" />
          </div>
          <Skeleton className="size-11 rounded-xl" />
        </div>
      ))}
    </div>

    <div className="ds-bg-card overflow-hidden rounded-2xl border border-border p-4 shadow-xs">
      <div className="ds-bg-muted hidden grid-cols-[2fr_1fr_1.5fr_1fr_1fr_auto] gap-6 rounded-lg px-4 py-3 md:grid">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-3 w-16" />
        ))}
        <span className="w-16" />
      </div>

      <div className="divide-y divide-border">
        {ROW_WIDTHS.map((width) => (
          <div
            key={width}
            className="flex items-center justify-between gap-6 px-4 py-4 md:grid md:grid-cols-[2fr_1fr_1.5fr_1fr_1fr_auto]"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="size-9 shrink-0 rounded-lg" />
              <Skeleton className={`h-4 max-w-full ${width}`} />
            </div>
            <Skeleton className="hidden h-6 w-20 rounded-full md:block" />
            <Skeleton className="hidden h-4 w-28 md:block" />
            <Skeleton className="hidden h-4 w-20 md:block" />
            <div className="hidden space-y-2 md:block">
              <Skeleton className="h-3 w-12" />
              <Skeleton className="h-1.5 w-20 rounded-full" />
            </div>
            <Skeleton className="h-8 w-16 rounded-lg" />
          </div>
        ))}
      </div>
    </div>

    <Skeleton className="h-12 w-full rounded-xl" />
  </div>
);

export default AccessLinksSkeleton;
