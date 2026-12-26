import { Skeleton } from "@/components/ui/skeleton";

const MentorHomeSkeleton = () => {
  return (
    <div className="space-y-6" aria-busy="true">
      <Skeleton className="h-14 w-72 bg-white " />
      <Skeleton className="h-32 w-full bg-white " />
      <Skeleton className="h-28 w-full bg-white " />
      <Skeleton className="h-64 w-full bg-white " />
    </div>
  );
};

export default MentorHomeSkeleton;
