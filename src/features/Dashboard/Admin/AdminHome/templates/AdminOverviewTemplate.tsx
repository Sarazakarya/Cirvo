"use client";

import { ErrorState } from "@/core/ui-states";
import { toYMD, useAdminOverview } from "../hooks/useOverView";
import AttendanceByDateCard from "../organisms/AttendanceByDateCard";
import GreetingHeader from "../organisms/GreetingHeader";
import KpiGrid from "../organisms/KpiGrid";
import LiveOfficeCard from "../organisms/LiveOfficeCard";
import NeedsReviewCard from "../organisms/NeedsReviewCard";
import PunctualityCard from "../organisms/PunctualityCard";
import TeamsComparedCard from "../organisms/TeamsComparedCard";
import AdminOverviewSkeleton from "../organisms/AdminOverviewSkeleton";

interface Props {
  userName: string;
  orgId: string;
}

const AdminOverviewTemplate = ({ userName, orgId }: Props) => {
  const {
    records,
    teams,
    members,
    requests,
    users,
    isPending,
    isError,
    refetch,
  } = useAdminOverview(orgId);

  if (isPending) return <AdminOverviewSkeleton />;
  if (isError) return <ErrorState onRetry={refetch} />;

  const today = records.filter((r) => r.local_date === toYMD(new Date()));
  const expected = today.filter(
    (r) => r.status !== "excused" && r.status !== "cancelled",
  ).length;

  const toReview = records.filter((r) => r.status === "pending_review");

  return (
    <div className="w-full space-y-6">
      <GreetingHeader name={userName.split(" ")[0]} expected={expected} />
      <KpiGrid today={today} expected={expected} presentNow={users.length} />
      <AttendanceByDateCard records={records} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PunctualityCard records={records} />
        </div>
        <NeedsReviewCard records={toReview} requests={requests} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LiveOfficeCard users={users} />
        </div>
        <TeamsComparedCard teams={teams} members={members} records={records} />
      </div>
    </div>
  );
};

export default AdminOverviewTemplate;
