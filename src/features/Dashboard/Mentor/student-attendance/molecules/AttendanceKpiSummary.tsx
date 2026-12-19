"use client";
import useAttendanceKpiSummary from "../hooks/useAttendanceKpiSummary";
import AttendanceKpiCard from "./AttendanceKpiCard";

interface AttendanceKpiSummaryProps {
  presentCount: number;
  totalCount: number;
  lateCount: number;
  absentCount: number;
  avgConnected: string;
}

const AttendanceKpiSummary = (props: AttendanceKpiSummaryProps) => {
  const { cards } = useAttendanceKpiSummary(props);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <AttendanceKpiCard
          key={card.id}
          label={card.label}
          value={card.value}
          description={card.description}
          descriptionClassName={card.descriptionClassName}
        />
      ))}
    </div>
  );
};

export default AttendanceKpiSummary;
