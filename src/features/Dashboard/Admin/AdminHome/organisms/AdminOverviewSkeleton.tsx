const Box = ({ className }: { className: string }) => (
  <div
    className={`animate-pulse rounded-2xl border border-gray-100 bg-white ${className}`}
  />
);

const AdminOverviewSkeleton = () => (
  <div className="w-full space-y-6" aria-busy="true" aria-label="Loading">
    <Box className="h-14 w-72" />
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      <Box className="col-span-2 h-28" />
      {Array.from({ length: 4 }, (_, i) => (
        <Box key={i} className="h-28" />
      ))}
    </div>
    <Box className="h-64" />
    <div className="grid gap-6 lg:grid-cols-3">
      <Box className="h-72 lg:col-span-2" />
      <Box className="h-72" />
    </div>
    <div className="grid gap-6 lg:grid-cols-3">
      <Box className="h-72 lg:col-span-2" />
      <Box className="h-72" />
    </div>
  </div>
);

export default AdminOverviewSkeleton;
