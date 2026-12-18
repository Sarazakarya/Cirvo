import { Skeleton } from "@/components/ui/skeleton";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const KpiCardSkeleton = () => (
  <div className="space-y-3 rounded-xl border border-border bg-card p-4">
    <div className="flex items-center justify-between">
      <Text size="xs" variant="secondary">
        <Skeleton className="h-3 w-24" />
      </Text>
      <Skeleton className="size-9 rounded-lg" />
    </div>

    <Title size="2xl" variant="black">
      <Skeleton className="h-8 w-20" />
    </Title>

    <Text size="xs" variant="secondary">
      <Skeleton className="h-3 w-28" />
    </Text>
  </div>
);

const AttendanceRowSkeleton = () => (
  <div className="flex items-center gap-3 px-3 py-3">
    <Skeleton className="size-8 shrink-0 rounded-full" />

    <div className="min-w-0 flex-1 space-y-2">
      <Skeleton className="h-3 w-28 max-w-full" />
      <Skeleton className="h-2 w-20" />
    </div>

    <Skeleton className="h-3 w-20 shrink-0" />
  </div>
);

const AttendanceByDateSkeleton = () => (
  <div className="space-y-4 rounded-xl border border-border bg-card p-4">
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="space-y-2">
        <Title size="lg" variant="black">
          <Skeleton className="h-5 w-40" />
        </Title>
        <Text size="xs" variant="secondary">
          <Skeleton className="h-3 w-28" />
        </Text>
      </div>

      <div className="flex gap-2">
        <Skeleton className="h-8 w-28 rounded-lg" />
        <Skeleton className="h-8 w-24 rounded-lg" />
      </div>
    </div>

    <div className="grid gap-3 md:grid-cols-2">
      {Array.from({ length: 2 }).map((_, index) => (
        <div
          key={index}
          className="space-y-2 rounded-lg border border-border p-2"
        >
          <div className="ds-bg-muted flex items-center justify-between rounded-md px-3 py-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 w-14" />
          </div>

          {Array.from({ length: 3 }).map((_, rowIndex) => (
            <AttendanceRowSkeleton key={rowIndex} />
          ))}
        </div>
      ))}
    </div>

    <Skeleton className="h-3 w-3/4 max-w-md" />
  </div>
);

const PunctualitySkeleton = () => (
  <div className="h-full space-y-5 rounded-xl border border-border bg-card p-4">
    <div className="flex items-center justify-between">
      <div className="space-y-2">
        <Title size="lg" variant="black">
          <Skeleton className="h-5 w-36" />
        </Title>
        <Text size="xs" variant="secondary">
          <Skeleton className="h-3 w-28" />
        </Text>
      </div>
      <Skeleton className="h-8 w-24 rounded-lg" />
    </div>

    <div className="flex h-48 items-end justify-around gap-3 px-2">
      {[55, 80, 65, 95, 70, 85, 60].map((height, index) => (
        <Skeleton
          key={index}
          className="w-full max-w-10 rounded-t-md"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>

    <div className="flex justify-between gap-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton key={index} className="h-3 w-12" />
      ))}
    </div>
  </div>
);

const NeedsReviewSkeleton = () => (
  <div className="h-full space-y-4 rounded-xl border border-border bg-card p-4">
    <div className="flex items-center justify-between">
      <Title size="lg" variant="black">
        <Skeleton className="h-5 w-32" />
      </Title>
      <Skeleton className="h-6 w-8 rounded-full" />
    </div>

    {Array.from({ length: 4 }).map((_, index) => (
      <div key={index} className="flex items-center gap-3">
        <Skeleton className="size-8 shrink-0 rounded-full" />

        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-3 w-24 max-w-full" />
          <Skeleton className="h-2 w-16" />
        </div>

        <Skeleton className="size-6 rounded-md" />
      </div>
    ))}

    <Skeleton className="h-9 w-full rounded-lg" />
  </div>
);

const LiveOfficeSkeleton = () => (
  <div className="h-full space-y-4 rounded-xl border border-border bg-card p-4">
    <div className="flex items-center justify-between">
      <div className="space-y-2">
        <Title size="lg" variant="black">
          <Skeleton className="h-5 w-32" />
        </Title>
        <Text size="xs" variant="secondary">
          <Skeleton className="h-3 w-24" />
        </Text>
      </div>
      <Skeleton className="h-8 w-24 rounded-lg" />
    </div>

    <Skeleton className="h-40 w-full rounded-xl" />

    <div className="flex items-center justify-between">
      <Skeleton className="h-3 w-24" />
      <div className="flex -space-x-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            className="size-8 rounded-full border-2 border-card"
          />
        ))}
      </div>
    </div>
  </div>
);

const TeamsComparedSkeleton = () => (
  <div className="h-full space-y-5 rounded-xl border border-border bg-card p-4">
    <div className="space-y-2">
      <Title size="lg" variant="black">
        <Skeleton className="h-5 w-32" />
      </Title>
      <Text size="xs" variant="secondary">
        <Skeleton className="h-3 w-24" />
      </Text>
    </div>

    {Array.from({ length: 4 }).map((_, index) => (
      <div key={index} className="space-y-2">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-10" />
        </div>
        <Skeleton className="h-2.5 w-full rounded-full" />
      </div>
    ))}
  </div>
);

const AdminOverviewSkeleton = () => (
  <div className="mx-auto max-w-6xl space-y-6">
    {/* Greeting Header */}
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="space-y-2">
        <Title size="2xl" variant="black">
          <Skeleton className="h-8 w-52 max-w-full" />
        </Title>
        <Text size="sm" variant="secondary">
          <Skeleton className="h-4 w-64 max-w-full" />
        </Text>
      </div>
      <Skeleton className="h-9 w-32 rounded-lg" />
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <KpiCardSkeleton key={index} />
      ))}
    </div>

    <AttendanceByDateSkeleton />

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <PunctualitySkeleton />
      </div>
      <NeedsReviewSkeleton />
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <LiveOfficeSkeleton />
      </div>
      <TeamsComparedSkeleton />
    </div>
  </div>
);

export default AdminOverviewSkeleton;
