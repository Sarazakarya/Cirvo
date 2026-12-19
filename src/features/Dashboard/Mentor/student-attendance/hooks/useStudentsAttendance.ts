"use client";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { studentsAttendanceList } from "../data/studentsAttendance";
import type { RequestEditFormValues } from "../schemas/requestEditSchema";
import type { StudentAttendanceItem } from "../types/StudentAttendanceType";

const useStudentsAttendance = () => {
  const t = useTranslations("dashboard.studentsAttendance");

  const [rows, setRows] = useState<StudentAttendanceItem[]>(
    studentsAttendanceList,
  );

  const [selectedStudent, setSelectedStudent] =
    useState<StudentAttendanceItem | null>(null);

  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const summary = useMemo(() => {
    const presentCount = rows.filter(
      (row) => row.status === "on_time" || row.status === "partial",
    ).length;

    const lateCount = rows.filter((row) => row.status === "late").length;

    const absentCount = rows.filter((row) => row.status === "absent").length;

    return {
      presentCount,
      totalCount: rows.length,
      lateCount,
      absentCount,
      avgConnected: "3h 12m",
    };
  }, [rows]);

  const handleExportCsv = () => {
    const headers = [
      "Student",
      "Schedule",
      "First join",
      "Lateness",
      "Connected",
      "Status",
    ];

    const csvRows = rows.map((row) => [
      row.name,
      row.schedule,
      row.firstJoin,
      row.latenessMinutes === null ? "—" : `${row.latenessMinutes} min`,
      row.connectedDuration,
      row.status,
    ]);

    const escapeCsvValue = (value: string) => `"${value.replace(/"/g, '""')}"`;

    const csv = [headers, ...csvRows]
      .map((row) => row.map(escapeCsvValue).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "students-attendance-today.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleSubmitRequestEdit = (
    studentId: string,
    values: RequestEditFormValues,
  ) => {
    const target = rows.find((row) => row.id === studentId);

    setRows((prev) =>
      prev.map((item) =>
        item.id === studentId ? { ...item, requestedEdit: true } : item,
      ),
    );

    setFeedbackMessage(
      t("requestSentNotice", {
        name: target?.name ?? "",
        status: t(`status.${values.requestedStatus}`),
      }),
    );

    setSelectedStudent(null);
  };

  return {
    t,
    rows,
    summary,
    selectedStudent,
    feedbackMessage,
    setSelectedStudent,
    handleExportCsv,
    handleSubmitRequestEdit,
  };
};

export default useStudentsAttendance;
