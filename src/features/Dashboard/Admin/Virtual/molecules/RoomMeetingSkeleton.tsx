import { Skeleton } from "@/components/ui/skeleton";

const Block = ({ className }: { className: string }) => (
  <Skeleton className={`bg-gray-200 dark:bg-white/10 ${className}`} />
);

const RoomMeetingSkeleton = () => (
  <div className="flex h-[calc(100dvh-4rem)] min-h-[500px] w-full flex-col overflow-hidden rounded-2xl bg-[#111318]">
    <div className="flex flex-1 p-3">
      <Block className="min-h-40 w-full rounded-xl" />
    </div>

    <div className="flex items-center justify-center gap-3 p-4">
      <Block className="size-11 rounded-full" />
      <Block className="size-11 rounded-full" />
      <Block className="size-11 rounded-full" />
      <Block className="size-11 rounded-full" />
      <Block className="size-11 rounded-full" />
      <Block className="h-11 w-16 rounded-full" />
    </div>
  </div>
);

export default RoomMeetingSkeleton;
