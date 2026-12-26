"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/services/ApiClient";
import { toYMD } from "@/shared/utils/data";
import type { RequestEditFormValues } from "../schemas/requestEditSchema";
import type { StudentAttendanceItem } from "../types/StudentAttendanceType";

type ApiRecord = {
  scheduled_session_id: string;
  attendance_session_id: string | null;
  membership: { id: string; name: string; role: string };
  starts_at: string;
  ends_at: string;
  status: string;
  counted_late_seconds: number | null;
  connected_seconds: number | null;
  first_join_at: string | null;
};

const duration = (seconds: number) =>
  `${Math.floor(seconds / 3600)}h ${Math.round((seconds % 3600) / 60)}m`;

const useStudentsAttendance = (orgId: string) => {
  const t = useTranslations("dashboard.studentsAttendance");
  const locale = useLocale();
  const [selectedStudent, setSelectedStudent] =
    useState<StudentAttendanceItem | null>(null);
  const [requested, setRequested] = useState<string[]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const today = toYMD(new Date());

  const query = useQuery({
    queryKey: ["mentor-attendance", orgId, today],
    queryFn: () =>
      apiClient.get<{ data: ApiRecord[] }>(`/orgs/${orgId}/attendance`, {
        from: today,
        to: today,
      }),
    refetchInterval: 30000,
  });

  const records = (query.data?.data ?? []).filter(
    (r) => r.membership.role === "student",
  );

  const time = (iso: string) =>
    new Date(iso).toLocaleTimeString(locale, {
      hour: "2-digit",
      minute: "2-digit",
    });

  const rows = records.map((r) => {
    const id = r.attendance_session_id ?? r.scheduled_session_id;
    return {
      id,
      name: r.membership.name,
      initials: r.membership.name.trim().slice(0, 2).toUpperCase(),
      avatarBg: "bg-primary",
      schedule: `${time(r.starts_at)} – ${time(r.ends_at)}`,
      firstJoin: r.first_join_at ? time(r.first_join_at) : "—",
      latenessMinutes:
        r.counted_late_seconds === null
          ? null
          : Math.round(r.counted_late_seconds / 60),
      connectedDuration: duration(r.connected_seconds ?? 0),
      status: r.status as StudentAttendanceItem["status"],
      requestedEdit: requested.includes(id),
    } as StudentAttendanceItem;
  });

  const summary = {
    presentCount: records.filter((r) => r.first_join_at).length,
    totalCount: records.length,
    lateCount: records.filter((r) => r.status === "late").length,
    absentCount: records.filter((r) => r.status === "absent").length,
    avgConnected: duration(
      records.length
        ? records.reduce((n, r) => n + (r.connected_seconds ?? 0), 0) /
            records.length
        : 0,
    ),
  };

  const handleSubmitRequestEdit = async (
    id: string,
    values: RequestEditFormValues,
  ) => {
    const record = records.find((r) => r.attendance_session_id === id);
    if (!record) {
      setFeedbackMessage("لسه مفيش سجل حضور للجلسة دي");
      return;
    }

    try {
      await apiClient.post(`/orgs/${orgId}/correction-requests`, {
        attendance_session_id: id,
        reason: `[${values.requestedStatus}] ${values.reason}`,
      });
      setRequested((prev) => [...prev, id]);
      setFeedbackMessage("الطلب اتبعت للأدمن");
    } catch (error) {
      console.error(error);
      setFeedbackMessage("الباك رفض الطلب");
    }
  };

  const handleExportCsv = () => {
    const csv = [
      ["Name", "Schedule", "First join", "Late", "Connected", "Status"],
      ...rows.map((r) => [
        r.name,
        r.schedule,
        r.firstJoin,
        r.latenessMinutes ?? "",
        r.connectedDuration,
        r.status,
      ]),
    ]
      .map((row) =>
        row.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-${today}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return {
    t,
    rows,
    summary,
    isPending: query.isPending,
    selectedStudent,
    feedbackMessage,
    setSelectedStudent,
    handleExportCsv,
    handleSubmitRequestEdit,
  };
};

export default useStudentsAttendance;
