import { Skeleton } from "@/components/ui/skeleton";
import Panel from "../../AdminHome/atoms/Panel";

export const MessageListSkeleton = () => (
  <div className="flex-1 space-y-4 overflow-hidden p-4">
    {Array.from({ length: 5 }, (_, i) => (
      <div key={i} className="flex gap-3">
        <Skeleton className="size-8 shrink-0 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    ))}
  </div>
);

const MessagesSkeleton = () => (
  <div className="w-full ">
    <Panel className="flex h-[calc(100vh-13rem)] min-h-[34rem] flex-col overflow-hidden p-0! md:flex-row">
      <div className="space-y-3 border-b border-border p-3 md:w-60 md:border-e md:border-b-0">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-8 w-full" />
        ))}
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="border-b border-border p-4">
          <Skeleton className="h-5 w-40" />
        </div>
        <MessageListSkeleton />
      </div>
    </Panel>
  </div>
);

export default MessagesSkeleton;
