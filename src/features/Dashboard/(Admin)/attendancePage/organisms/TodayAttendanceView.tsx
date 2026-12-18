"use client";
import { useTranslations } from "next-intl";
import { useAttendance } from "../hooks/useAttendance";
import ExportCsvDialog from "../molecules/ExportCsvDialog";
import AttendanceFilters from "../molecules/AttendanceFilters";
import Panel from "../../AdminHome/atoms/Panel";
import AttendanceStats from "../molecules/AttendanceStats";
import AttendanceTable from "../molecules/AttendanceTable";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const TodayAttendanceView = () => {
  const t = useTranslations("dashboard.attendance");
  const { filters, setFilter, rows, stats } = useAttendance();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <Title as="h1" size="2xl">
            {t("title")}
          </Title>

          <Text size="sm" variant="secondary">
            {t("subtitle")}
          </Text>
        </div>

        <ExportCsvDialog rows={rows} />
      </div>

      <AttendanceStats stats={stats} />

      <Panel className="space-y-4">
        <AttendanceFilters filters={filters} onChange={setFilter} />
        <AttendanceTable rows={rows} />
      </Panel>
    </div>
  );
};

export default TodayAttendanceView;
