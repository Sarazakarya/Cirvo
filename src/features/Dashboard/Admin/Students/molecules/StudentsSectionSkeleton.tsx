import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

const StudentsSectionSkeleton = () => {
  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40 bg-white" />
          <Skeleton className="h-4 w-64 max-w-full bg-white" />
        </div>
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-9 w-32 rounded-lg bg-white" />
          <Skeleton className="h-9 w-28 rounded-lg bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card
            key={index}
            className="rounded-2xl border-gray-100 bg-white shadow-xs"
          >
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-28 bg-gray-100" />
                <Skeleton className="size-9 rounded-xl bg-gray-100" />
              </div>
              <Skeleton className="h-8 w-20 bg-gray-100" />
              <Skeleton className="h-3 w-32 bg-gray-100" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <Card className="rounded-2xl border-gray-100 bg-white shadow-xs lg:col-span-8">
          <CardContent className="space-y-4 p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex gap-1 rounded-xl border border-gray-100 p-1">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton
                    key={index}
                    className="h-8 w-16 rounded-lg bg-gray-100"
                  />
                ))}
              </div>
              <Skeleton className="h-9 w-full rounded-xl bg-gray-100 sm:w-56" />
            </div>

            <div className="overflow-hidden">
              <div className="flex items-center justify-between gap-4 border-b border-gray-100 px-3 py-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <Skeleton
                    key={index}
                    className="h-3 w-16 shrink-0 bg-gray-100"
                  />
                ))}
              </div>

              {Array.from({ length: 7 }).map((_, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4 border-b border-gray-100 px-3 py-4 last:border-0"
                >
                  <div className="flex min-w-28 items-center gap-2.5">
                    <Skeleton className="size-8 shrink-0 rounded-full bg-gray-100" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <Skeleton className="h-3 w-20 bg-gray-100" />
                      <Skeleton className="h-3 w-24 bg-gray-100" />
                    </div>
                  </div>
                  <Skeleton className="h-3 w-16 shrink-0 bg-gray-100" />
                  <Skeleton className="h-3 w-16 shrink-0 bg-gray-100" />
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-3 w-7 bg-gray-100" />
                    <Skeleton className="h-1.5 w-14 rounded-full bg-gray-100" />
                  </div>
                  <Skeleton className="h-5 w-7 shrink-0 bg-gray-100" />
                  <Skeleton className="h-6 w-20 shrink-0 rounded-full bg-gray-100" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-gray-100 bg-white shadow-xs lg:col-span-4">
          <CardContent className="space-y-5 p-5">
            <div className="flex items-center gap-3">
              <Skeleton className="size-12 rounded-full bg-gray-100" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-28 bg-gray-100" />
                <Skeleton className="h-3 w-36 bg-gray-100" />
              </div>
              <Skeleton className="h-6 w-20 rounded-full bg-gray-100" />
            </div>

            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Skeleton className="size-8 rounded-lg bg-gray-100" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-20 bg-gray-100" />
                    <Skeleton className="h-3 w-28 bg-gray-100" />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="space-y-2 rounded-xl border border-gray-100 bg-white p-3"
                >
                  <Skeleton className="h-3 w-20 bg-gray-100" />
                  <Skeleton className="h-6 w-12 bg-gray-100" />
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <Skeleton className="h-4 w-28 bg-gray-100" />
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 28 }).map((_, index) => (
                  <Skeleton
                    key={index}
                    className="aspect-square w-full rounded-sm bg-gray-100"
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Skeleton className="h-9 flex-1 rounded-lg bg-gray-100" />
              <Skeleton className="h-9 flex-1 rounded-lg bg-gray-100" />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default StudentsSectionSkeleton;
