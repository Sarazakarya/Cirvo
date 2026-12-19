"use client";

import { useTranslations } from "next-intl";

interface AttendanceKpiSummaryProps {
  presentCount: number;
  totalCount: number;
  lateCount: number;
  absentCount: number;
  avgConnected: string;
}

const useAttendanceKpiSummary = ({
  presentCount,
  totalCount,
  lateCount,
  absentCount,
  avgConnected,
}: AttendanceKpiSummaryProps) => {
  const t = useTranslations("dashboard.studentsAttendance.kpi");

  const cards = [
    {
      id: "present",
      label: t("present.label"),
      value: presentCount,
      description: t("present.ofTotal", { total: totalCount }),
      descriptionClassName: "text-[#16a36a]",
    },
    {
      id: "late",
      label: t("late.label"),
      value: lateCount,
    },
    {
      id: "absent",
      label: t("absent.label"),
      value: absentCount,
    },
    {
      id: "avgConnected",
      label: t("avgConnected.label"),
      value: avgConnected,
    },
  ];

  return { cards };
};

export default useAttendanceKpiSummary;
