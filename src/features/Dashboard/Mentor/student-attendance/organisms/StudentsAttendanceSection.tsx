"use client";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import AttendanceKpiSummary from "../molecules/AttendanceKpiSummary";
import StudentsAttendanceTable from "../molecules/StudentsAttendanceTable";
import RequestEditModal from "../molecules/RequestEditModal";
import useStudentsAttendance from "../hooks/useStudentsAttendance";
import StudentsAttendanceSkeleton from "../molecules/StudentsAttendanceSkeleton";

const StudentsAttendanceSection = ({ orgId }: { orgId: string }) => {
  const {
    t,
    rows,
    summary,
    isPending,
    selectedStudent,
    setSelectedStudent,
    handleExportCsv,
    handleSubmitRequestEdit,
  } = useStudentsAttendance(orgId);

  if (isPending) {
    return <StudentsAttendanceSkeleton />;
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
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

        <Button
          type="button"
          variant="outline"
          onClick={handleExportCsv}
          className="h-9 w-fit rounded-lg px-4 text-xs font-medium"
        >
          <Download className="mr-1.5 size-4 rtl:mr-0 rtl:ml-1.5" />
          {t("exportCsv")}
        </Button>
      </div>

      <AttendanceKpiSummary {...summary} />

      <StudentsAttendanceTable rows={rows} onRequestEdit={setSelectedStudent} />

      <RequestEditModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
        onSubmitEdit={handleSubmitRequestEdit}
      />
    </section>
  );
};

export default StudentsAttendanceSection;
