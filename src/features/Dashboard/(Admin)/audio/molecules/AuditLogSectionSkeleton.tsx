import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const AuditLogSectionSkeleton = () => {
  return (
    <section className="w-full space-y-6 px-6 py-8">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>

      <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
        <CardContent className="space-y-6 p-6 sm:p-7">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="relative flex gap-4 pb-2">
              <div className="flex flex-col items-center">
                <Skeleton className="mt-1 size-[11px] shrink-0 rounded-full" />

                {index !== 5 && <Skeleton className="mt-2 h-16 w-px" />}
              </div>

              <div className="min-w-0 flex-1 space-y-3">
                <Skeleton className="h-4 w-56 max-w-full" />
                <Skeleton className="h-3 w-24" />

                {index % 2 === 0 && (
                  <Skeleton className="h-3 w-72 max-w-full" />
                )}

                {index % 3 === 0 && (
                  <div className="flex gap-2 pt-1">
                    <Skeleton className="h-6 w-20 rounded-md" />
                    <Skeleton className="h-6 w-20 rounded-md" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
};

export default AuditLogSectionSkeleton;
