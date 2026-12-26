"use client";

import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import useMyAttendance from "../hooks/useMyAttendance";
import MentorAttendanceSkeleton from "../molecules/MentorAttendanceSkeleton";
import AttendanceCalendarCard from "../molecules/AttendanceCalendarCard";
import MentorAttendanceKpiCards from "../molecules/MentorAttendanceKpiCards";
import RecentSessionsCard from "../molecules/RecentSessionsCard";
import { ErrorState } from "@/core/ui-states";

const MentorAttendanceSection = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.mentorAttendance");
  const { isPending, isError, refetch } = useMyAttendance(orgId);

  if (isPending) {
    return <MentorAttendanceSkeleton />;
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  return (
    <section className="space-y-6">
      <div>
        <Title
          as="h1"
          size="2xl"
          variant="primary"
          className="font-bold tracking-tight"
        >
          {t("title")}
        </Title>

        <Text size="xs" variant="secondary" className="mt-1">
          {t("subtitle")}
        </Text>
      </div>

      <MentorAttendanceKpiCards orgId={orgId} />

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <AttendanceCalendarCard orgId={orgId} />
        <RecentSessionsCard orgId={orgId} />
      </div>
    </section>
  );
};

export default MentorAttendanceSection;
