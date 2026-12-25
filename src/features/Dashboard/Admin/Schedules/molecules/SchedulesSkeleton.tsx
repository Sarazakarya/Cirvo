import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import { Skeleton } from "@/components/ui/skeleton";

const GRID = "grid grid-cols-[3.5rem_repeat(7,minmax(0,1fr))]";
const HOURS_COUNT = 8;

const SchedulesSkeleton = () => {
  return (
    <div >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-24 rounded-lg" />
          <Skeleton className="h-9 w-24 rounded-lg" />
          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>
        <Skeleton className="h-10 w-32 rounded-lg" />
      </div>

      <Panel className="overflow-x-auto p-0 sm:p-0">
        <div className="min-w-190">
          <div className={`${GRID} border-b border-border`}>
            <div />
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="flex justify-center border-s border-border py-3"
              >
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>

          <div className={GRID}>
            <div className="space-y-8 p-2">
              {Array.from({ length: HOURS_COUNT }).map((_, i) => (
                <Skeleton key={i} className="h-3 w-10" />
              ))}
            </div>

            {Array.from({ length: 7 }).map((_, dayIndex) => (
              <div
                key={dayIndex}
                className="relative h-128 space-y-3 border-s border-border p-2"
              >
                {dayIndex % 2 === 0 && (
                  <Skeleton className="h-20 w-full rounded-lg" />
                )}
                {dayIndex % 3 === 1 && (
                  <Skeleton className="mt-24 h-16 w-full rounded-lg" />
                )}
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </div>
  );
};

export default SchedulesSkeleton;
