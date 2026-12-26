import { Skeleton } from "@/components/ui/skeleton";

const RoomMeetingSkeleton = () => (
  <div className="flex h-[calc(100dvh-4rem)] min-h-[500px] w-full flex-col overflow-hidden rounded-2xl border border-border">
    <div className="flex items-center justify-between border-b border-border p-4">
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 rounded-lg" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <Skeleton className="h-8 w-24 rounded-lg" />
    </div>

    <div className="grid flex-1 grid-cols-1 gap-3 p-4 md:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton key={index} className="min-h-40 w-full rounded-xl" />
      ))}
    </div>

    <div className="flex items-center justify-center gap-3 border-t border-border p-4">
      <Skeleton className="size-11 rounded-full" />
      <Skeleton className="size-11 rounded-full" />
      <Skeleton className="size-11 rounded-full" />
      <Skeleton className="size-11 rounded-full" />
      <Skeleton className="h-10 w-20 rounded-full" />
    </div>
  </div>
);

export default RoomMeetingSkeleton;
