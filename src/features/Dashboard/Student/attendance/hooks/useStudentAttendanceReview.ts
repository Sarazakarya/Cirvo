// attendance/hooks/useStudentAttendanceReview.ts
"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import apiClient from "@/services/ApiClient";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import {
  getAttendance,
  getReviewRequests,
  postReviewRequest,
} from "../api/attendanceApi";
import type { RequestReviewFormValues } from "../schemas/requestReviewSchema";
import type {
  AttendancePeriod,
  RecentSessionItem,
} from "../types/StudentAttendanceReviewType";

const toYMD = (date: Date) => date.toLocaleDateString("en-CA");

function getRange(period: AttendancePeriod) {
  const now = new Date();
  const month = now.getMonth() - (period === "last_month" ? 1 : 0);

  // Day 0 of the next month is the last day of this one
  const from = new Date(now.getFullYear(), month, 1);
  const to =
    period === "last_month" ? new Date(now.getFullYear(), month + 1, 0) : now;

  return { from: toYMD(from), to: toYMD(to) };
}

const useStudentAttendanceReview = () => {
  const locale = useLocale();
  const t = useTranslations("dashboard.studentAttendanceReview");
  const { showAlert } = useAlert();
  const [period, setPeriod] = useState<AttendancePeriod>("this_month");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSessionId, setSelectedSessionId] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const { from, to } = getRange(period);

  const me = useApiQuery({
    queryKey: ["account"],
    queryFn: () =>
      apiClient.get<{
        data: { memberships: { organization: { id: string } }[] };
      }>("/me"),
  });
  const orgId = me.data?.data.memberships[0]?.organization.id;

  const attendance = useApiQuery({
    queryKey: ["attendance", orgId, from, to],
    queryFn: () => getAttendance(from, to, orgId!),
    options: { enabled: Boolean(orgId) },
  });

  const requests = useApiQuery({
    queryKey: ["review-requests", orgId],
    queryFn: () => getReviewRequests(orgId!),
    options: { enabled: Boolean(orgId) },
  });

  const sendReview = useApiMutation<RequestReviewFormValues, unknown>({
    mutationFn: (values) =>
      postReviewRequest(orgId!, {
        attendance_session_id: values.sessionId,
        reason: values.reason,
      }),
    options: {
      onSuccess: () => {
        showAlert("success", t("reviewSent"));
        void requests.refetch();
      },
      onError: (error) => showAlert("error", error.message),
    },
  });

  const records = attendance.data?.data ?? [];
  const pendingIds = new Set(
    requests.data?.data.map((request) => request.attendance.id),
  );

  const sessions: RecentSessionItem[] = records.map((record) => ({
    id: record.id,
    dateLabel: new Date(
      `${record.scheduled_session.local_date}T00:00:00`,
    ).toLocaleDateString(locale, { day: "numeric", month: "short" }),
    title: record.scheduled_session.room?.name ?? "—",
    status: record.status,
    lateMinutes: Math.round((record.counted_late_seconds ?? 0) / 60),
    reviewRequestSent: pendingIds.has(record.id),
  }));

  const count = (status: string) =>
    records.filter((record) => record.status === status).length;
  const counted = records.length - count("excused");
  const attended = count("on_time") + count("late") + count("partial");

  const kpi = {
    rate: counted ? Math.round((attended / counted) * 100) : 0,
    onTime: count("on_time"),
    late: count("late"),
    absent: count("absent"),
    excused: count("excused"),
  };

  const handleOpenModal = (sessionId?: string) => {
    setSelectedSessionId(sessionId ?? sessions[0]?.id ?? "");
    setModalOpen(true);
  };

  const isError = me.isError || attendance.isError || requests.isError;
  const isPending = !isError && (!attendance.data || !requests.data);

  return {
    period,
    setPeriod,
    sessions,
    kpi,
    modalOpen,
    setModalOpen,
    selectedSessionId,
    notice,
    setNotice,
    handleOpenModal,
    handleSubmitReview: sendReview.mutateAsync,
    isPending,
    isError,
  };
};

export default useStudentAttendanceReview;
