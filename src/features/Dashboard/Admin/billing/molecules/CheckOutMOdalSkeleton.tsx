import { Skeleton } from "@/components/ui/skeleton";

const CheckoutSkeleton = () => {
  return (
    <div className="space-y-5">
      <Skeleton className="h-6 w-40 bg-gray-200" />

      <Skeleton className="h-12 w-full rounded-xl bg-gray-200" />

      <div className="grid grid-cols-2 gap-3">
        <Skeleton className="h-32 rounded-2xl bg-gray-200" />
        <Skeleton className="h-32 rounded-2xl bg-gray-200" />
      </div>

      <div className="space-y-2">
        <Skeleton className="h-4 w-16 bg-gray-200" />
        <Skeleton className="h-12 w-full rounded-xl bg-gray-200" />
        <Skeleton className="h-3 w-52 bg-gray-200" />
      </div>

      <Skeleton className="h-6 w-40 bg-gray-200" />
      <Skeleton className="h-4 w-full bg-gray-200" />

      <div className="flex justify-end gap-3">
        <Skeleton className="h-11 w-28 rounded-xl bg-gray-200" />
        <Skeleton className="h-11 w-56 rounded-xl bg-gray-200" />
      </div>
    </div>
  );
};

export default CheckoutSkeleton;
