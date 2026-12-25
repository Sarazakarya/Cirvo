import { Skeleton } from "@/components/ui/skeleton";

const VirtualOfficeSkeleton = () => (
  <div className="relative overflow-hidden rounded-2xl border border-border p-4 bg-white">
    <div className="flex items-start justify-between">
      <div className="space-y-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-3 w-24" />
      </div>
      <Skeleton className="h-9 w-24 rounded-full" />
    </div>

    <div className="my-5 grid grid-cols-2 gap-3 md:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <Skeleton key={item} className="aspect-video w-full rounded-xl" />
      ))}
    </div>

    <div className="flex justify-center gap-3">
      <Skeleton className="h-10 w-10 rounded-full" />
      <Skeleton className="h-10 w-10 rounded-full" />
      <Skeleton className="h-10 w-10 rounded-full" />
      <Skeleton className="h-10 w-28 rounded-full" />
    </div>
  </div>
);

export default VirtualOfficeSkeleton;
