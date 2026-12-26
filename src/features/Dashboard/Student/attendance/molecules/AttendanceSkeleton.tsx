const Box = ({ className }: { className: string }) => (
  <div className={`animate-pulse bg-white border rounded-2xl ${className}`} />
);

const AttendanceSkeleton = () => (
  <section
    className=" space-y-5"
    aria-busy="true"
    aria-label="Loading attendance"
  >
    <div className="flex items-center justify-between gap-4 bg-white">
      <Box className="h-10 w-48" />
      <Box className="h-9 w-40" />
    </div>

    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
      {Array.from({ length: 5 }, (_, i) => (
        <Box key={i} className="h-24" />
      ))}
    </div>

    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <Box className="h-80" />
      <Box className="h-80" />
    </div>
  </section>
);

export default AttendanceSkeleton;
