import { Skeleton } from "@/components/ui/skeleton";

const Block = ({ className }: { className: string }) => (
  <Skeleton className={`bg-white  ${className}`} />
);

const Box = ({ count }: { count: number }) => (
  <div className="space-y-3 rounded-2xl border border-border bg-white p-5 dark:bg-card">
    {Array.from({ length: count }, (_, i) => (
      <Block key={i} className="h-5 w-full" />
    ))}
  </div>
);

const StudentHomeSkeleton = () => (
  <div className="space-y-5">
    <Block className="h-8 w-56" />
    <Box count={3} />
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, i) => (
        <Box key={i} count={2} />
      ))}
    </div>
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {Array.from({ length: 3 }, (_, i) => (
        <Box key={i} count={4} />
      ))}
    </div>
  </div>
);

export default StudentHomeSkeleton;
