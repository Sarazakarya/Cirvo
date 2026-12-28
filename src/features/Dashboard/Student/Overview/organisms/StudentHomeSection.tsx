"use client";

import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import FromMentorCard from "../molecules/FromMentorCard";
import NewRecordingsCard from "../molecules/NewRecordingsCard";
import NextSessionBanner from "../molecules/NextSessionBanner";
import ScheduleTodayCard from "../molecules/ScheduleTodayCard";
import StudentHomeKpis from "../molecules/StudentHomeKpis";
import StudentHomeSkeleton from "../molecules/StudentHomeSkeleton";
import useStudentHome from "../hooks/useStudentHome";
import { EmptyState } from "@/core/ui-states";

interface Props {
  name: string;
  orgId: string;
}

const StudentHomeSection = ({ name, orgId }: Props) => {
  const t = useTranslations("dashboard.studentHome");

  const {
    nextSession,
    todaySessions,
    mentorChat,
    recordings,
    kpis,
    isPending,
    isError,
  } = useStudentHome(orgId);

  if (isPending) {
    return <StudentHomeSkeleton />;
  }

  if (isError) {
    return <EmptyState />;
  }

  return (
    <section className="space-y-5">
      <div>
        <Title as="h1" size="2xl" variant="primary">
          {t("greeting", { name })}
        </Title>

        <Text size="xs" variant="secondary" className="mt-1">
          {t("subtitle")}
        </Text>
      </div>

      <NextSessionBanner session={nextSession} />

      <StudentHomeKpis {...kpis} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ScheduleTodayCard sessions={todaySessions} />

        <FromMentorCard chat={mentorChat} />

        <NewRecordingsCard recordings={recordings} />
      </div>
    </section>
  );
};

export default StudentHomeSection;
