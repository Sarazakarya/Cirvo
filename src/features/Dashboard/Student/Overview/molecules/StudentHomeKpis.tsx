"use client";

import { useTranslations } from "next-intl";
import StudentHomeKpiCard from "./StudentHomeKpiCard";

export interface StudentHomeKpisProps {
  attendanceRate: number;
  timesLate: number;
  connectedHours: number;
  sessionsLeft: number;
}

const StudentHomeKpis = ({
  attendanceRate,
  timesLate,
  connectedHours,
  sessionsLeft,
}: StudentHomeKpisProps) => {
  const t = useTranslations("dashboard.studentHome.kpi");

  const cards = [
    {
      id: "rate",
      label: t("rate.label"),
      value: `${attendanceRate}%`,
      description: t("rate.threshold"),
      featured: true,
    },
    {
      id: "timesLate",
      label: t("timesLate.label"),
      value: timesLate,
      description: t("timesLate.period"),
      descriptionClassName: "text-[#b45309]",
    },
    {
      id: "connectedHours",
      label: t("connectedHours.label"),
      value: `${connectedHours}h`,
      description: t("connectedHours.scheduled"),
    },
    {
      id: "sessionsLeft",
      label: t("sessionsLeft.label"),
      value: sessionsLeft,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StudentHomeKpiCard key={card.id} {...card} />
      ))}
    </div>
  );
};

export default StudentHomeKpis;
