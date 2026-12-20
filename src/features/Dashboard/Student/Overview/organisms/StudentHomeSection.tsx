"use client";

import { useTranslations } from "next-intl";
import { studentHomeKpis } from "../data/studentHome";
import FromMentorCard from "../molecules/FromMentorCard";
import NewRecordingsCard from "../molecules/NewRecordingsCard";
import NextSessionBanner from "../molecules/NextSessionBanner";
import ScheduleTodayCard from "../molecules/ScheduleTodayCard";
import StudentHomeKpis from "../molecules/StudentHomeKpis";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface StudentHomeSectionProps {
  name: string;
}

const StudentHomeSection = ({ name }: StudentHomeSectionProps) => {
  const t = useTranslations("dashboard.studentHome");

  return (
    <section className=" space-y-5 ">
      <div>
        <Title
          as="h1"
          size="2xl"
          variant="primary"
          className="font-bold tracking-tight"
        >
          {t("greeting", { name })}
        </Title>
        <Text size="xs" variant="secondary" className="mt-1">
          {t("subtitle")}
        </Text>
      </div>

      <NextSessionBanner />

      <StudentHomeKpis {...studentHomeKpis} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ScheduleTodayCard />
        <FromMentorCard />
        <NewRecordingsCard />
      </div>
    </section>
  );
};

export default StudentHomeSection;
