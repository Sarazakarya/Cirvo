const StudentScheduleSkeleton = () => (
  <div
    className="ds-bg-card border-border animate-pulse overflow-hidden rounded-2xl border"
    aria-busy="true"
    aria-label="Loading schedule"
  >
    <div className="border-border grid grid-cols-7 gap-3 border-b p-3">
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} className="bg-muted h-4 rounded" />
      ))}
    </div>

    <div className="grid h-96 grid-cols-7 gap-3 p-3">
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} className="space-y-3">
          {i % 2 === 0 && <div className="bg-muted h-20 rounded-xl" />}
          <div className="bg-muted mt-16 h-14 rounded-xl" />
        </div>
      ))}
    </div>
  </div>
);

export default StudentScheduleSkeleton;
