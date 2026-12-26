"use client";

import { Download, UserPlus } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ErrorState } from "@/core/ui-states";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import StudentDetailsPanel from "../molecules/StudentDetailsPanel";
import StudentKpiCards from "../molecules/StudentKpiCards";
import StudentsFilters from "../molecules/StudentsFilters";
import StudentsTable from "../molecules/StudentsTable";
import StudentsSectionSkeleton from "../molecules/StudentsSectionSkeleton";
import useStudents from "../Hooks/useStudents";
import StudentsActions from "../molecules/StudentsActions";

const StudentsSection = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.students");
  const s = useStudents(orgId);

  if (s.isPending) return <StudentsSectionSkeleton />;
  if (s.isError) return <ErrorState />;

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Title as="h1" size="2xl" variant="primary">
            {t("title")}
          </Title>
          <Text size="xs" variant="secondary" className="mt-1">
            {t("subtitle")}
          </Text>
        </div>

        <StudentsActions orgId={orgId} onExport={s.handleExportCsv} />
      </div>

      <StudentKpiCards
        totalStudents={s.totalStudents}
        avgAttendance={s.avgAttendance}
        belowMinimumCount={s.belowMinimumCount}
        lateArrivalsThisWeek={s.lateThisWeek}
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <Card className="ds-bg-card rounded-2xl border-border lg:col-span-8">
          <CardContent className="space-y-4 p-5">
            <StudentsFilters
              teams={s.teams}
              selectedCohort={s.selectedCohort}
              searchQuery={s.searchQuery}
              onCohortChange={s.setSelectedCohort}
              onSearchChange={s.setSearchQuery}
            />
            <StudentsTable
              students={s.filteredStudents}
              selectedStudentId={s.selectedStudent?.id ?? null}
              onSelectStudent={s.setSelectedStudentId}
            />
          </CardContent>
        </Card>

        <div className="lg:col-span-4">
          {s.selectedStudent && (
            <StudentDetailsPanel student={s.selectedStudent} />
          )}
        </div>
      </div>
    </section>
  );
};

export default StudentsSection;
