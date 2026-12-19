import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

const StudentsAttendanceSkeleton = () => {
  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <Skeleton className="h-8 w-52" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>

        <Skeleton className="h-9 w-28 rounded-lg" />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index} className="ds-bg-card border-border rounded-2xl">
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="size-9 rounded-xl" />
              </div>

              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-3 w-32" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Attendance Table */}
      <Card className="ds-bg-card border-border rounded-2xl">
        <CardContent className="p-5">
          <div className="overflow-x-auto">
            <div className="min-w-[750px]">
              {/* Table Header */}
              <div className="flex items-center gap-4 rounded-lg bg-muted/60 px-4 py-3">
                {["w-28", "w-24", "w-20", "w-20", "w-24", "w-20", "w-16"].map(
                  (width, index) => (
                    <Skeleton key={index} className={`h-3 ${width} shrink-0`} />
                  ),
                )}
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-border">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 px-4 py-4"
                  >
                    <div className="flex w-28 shrink-0 items-center gap-3">
                      <Skeleton className="size-8 rounded-full" />
                      <div className="min-w-0 flex-1 space-y-2">
                        <Skeleton className="h-3 w-20" />
                        <Skeleton className="h-2.5 w-14" />
                      </div>
                    </div>

                    <Skeleton className="h-3 w-24 shrink-0" />
                    <Skeleton className="h-3 w-20 shrink-0" />
                    <Skeleton className="h-3 w-16 shrink-0" />
                    <Skeleton className="h-3 w-20 shrink-0" />
                    <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
                    <Skeleton className="h-8 w-20 shrink-0 rounded-lg" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default StudentsAttendanceSkeleton;
