"use client";
import { Download, UserPlus } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import StudentDetailsPanel from "../molecules/StudentDetailsPanel";
import StudentKpiCards from "../molecules/StudentKpiCards";
import StudentsFilters from "../molecules/StudentsFilters";
import StudentsTable from "../molecules/StudentsTable";
import useStudents from "../Hooks/useStudents";

const StudentsSection = () => {
  const t = useTranslations("dashboard.students");

  const {
    selectedCohort,
    setSelectedCohort,
    searchQuery,
    setSearchQuery,
    selectedStudent,
    setSelectedStudentId,
    filteredStudents,
    avgAttendance,
    belowMinimumCount,
    handleExportCsv,
  } = useStudents();

  return (
    <section className=" space-y-6 ">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Title as="h1" size="2xl" variant="primary">
            {t("title")}
          </Title>

          <Text size="xs" variant="secondary" className="mt-1">
            {t("subtitle")}
          </Text>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            className="h-9 rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white shadow-xs hover:opacity-95"
          >
            <UserPlus className="size-4 ltr:mr-1.5 rtl:ml-1.5" />
            {t("inviteStudents")}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleExportCsv}
            className="h-9 rounded-lg px-4 text-xs font-medium"
          >
            <Download className="size-4 ltr:mr-1.5 rtl:ml-1.5" />
            {t("csvExport")}
          </Button>
        </div>
      </div>

      <StudentKpiCards
        totalStudents={32}
        avgAttendance={avgAttendance}
        belowMinimumCount={belowMinimumCount}
        lateArrivalsThisWeek={11}
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <Card className="ds-bg-card rounded-2xl border-border shadow-xs lg:col-span-8">
          <CardContent className="space-y-4 p-5">
            <StudentsFilters
              selectedCohort={selectedCohort}
              searchQuery={searchQuery}
              onCohortChange={setSelectedCohort}
              onSearchChange={setSearchQuery}
            />

            <StudentsTable
              students={filteredStudents}
              selectedStudentId={selectedStudent?.id ?? null}
              onSelectStudent={setSelectedStudentId}
            />
          </CardContent>
        </Card>

        <div className="lg:col-span-4">
          {selectedStudent && <StudentDetailsPanel student={selectedStudent} />}
        </div>
      </div>
    </section>
  );
};

export default StudentsSection;
