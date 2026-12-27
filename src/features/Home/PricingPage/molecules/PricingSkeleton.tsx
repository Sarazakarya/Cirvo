const Box = ({ className }: { className: string }) => (
  <div
    className={`animate-pulse rounded-2xl bg-white dark:bg-slate-700 ${className}`}
  />
);

const PricingSkeleton = () => (
  <div className="space-y-12" aria-busy="true" aria-label="Loading plans">
    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
      {Array.from({ length: 3 }, (_, i) => (
        <Box key={i} className="h-96" />
      ))}
    </div>
    <Box className="h-72" />
  </div>
);

export default PricingSkeleton;
