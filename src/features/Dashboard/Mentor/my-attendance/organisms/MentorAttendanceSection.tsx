"use client";

import { useTranslations } from "next-intl";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import AttendanceCalendarCard from "../molecules/AttendanceCalendarCard";
import MentorAttendanceKpiCards from "../molecules/MentorAttendanceKpiCards";
import RecentSessionsCard from "../molecules/RecentSessionsCard";

const MentorAttendanceSection = () => {
  const t = useTranslations("dashboard.mentorAttendance");

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6 px-6 py-8">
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

      <MentorAttendanceKpiCards />

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <AttendanceCalendarCard />
        <RecentSessionsCard />
      </div>
    </section>
  );
};

export default MentorAttendanceSection;
