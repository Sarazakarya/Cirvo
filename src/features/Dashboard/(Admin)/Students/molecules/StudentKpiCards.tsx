"use client";
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface StudentKpiCardsProps {
  totalStudents: number;
  avgAttendance: number;
  belowMinimumCount: number;
  lateArrivalsThisWeek: number;
}

const StudentKpiCards = ({
  totalStudents,
  avgAttendance,
  belowMinimumCount,
  lateArrivalsThisWeek,
}: StudentKpiCardsProps) => {
  const t = useTranslations("dashboard.students.kpi");

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card className="overflow-hidden border-0 bg-gradient-to-br from-[#081229] via-[#0d2442] to-[#114259] text-white shadow-sm">
        <CardContent className="space-y-2 p-5">
          <Text size="xs" variant="white" className="font-medium opacity-75">
            {t("total.label")}
          </Text>

          <Title as="h3" size="3xl" variant="white">
            {totalStudents}
          </Title>

          <Text size="xs" variant="green" className="font-medium">
            {t("total.delta")}
          </Text>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border shadow-xs">
        <CardContent className="space-y-2 p-5">
          <Text size="xs" variant="secondary" className="font-medium">
            {t("avgAttendance.label")}
          </Text>

          <Title as="h3" size="3xl" variant="primary">
            {avgAttendance}%
          </Title>

          <Text size="xs" variant="green" className="font-medium">
            {t("avgAttendance.note")}
          </Text>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border shadow-xs">
        <CardContent className="space-y-2 p-5">
          <Text size="xs" variant="secondary" className="font-medium">
            {t("belowMin.label")}
          </Text>

          <Title as="h3" size="3xl" variant="primary">
            {belowMinimumCount}
          </Title>

          <Text size="xs" variant="green" className="font-medium">
            {t("belowMin.note")}
          </Text>
        </CardContent>
      </Card>

      <Card className="ds-bg-card border-border shadow-xs">
        <CardContent className="space-y-2 p-5">
          <Text size="xs" variant="secondary" className="font-medium">
            {t("lateWeek.label")}
          </Text>

          <Title as="h3" size="3xl" variant="primary">
            {lateArrivalsThisWeek}
          </Title>

          <Text size="xs" variant="green" className="font-medium">
            {t("lateWeek.note")}
          </Text>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentKpiCards;
