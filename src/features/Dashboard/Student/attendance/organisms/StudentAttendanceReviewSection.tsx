"use client";

import { useTranslations } from "next-intl";

import { ATTENDANCE_KPI_BY_PERIOD } from "../data/studentAttendanceReview";

import AttendanceKpiRow from "../molecules/AttendanceKpiRow";
import AttendanceMonthCalendar from "../molecules/AttendanceMonthCalendar";
import RequestReviewModal from "../molecules/RequestReviewModal";
import RecentSessionsCard from "../molecules/RecentSessionsCard";
import StudentAttendanceReviewHeader from "../molecules/StudentAttendanceReviewHeader";

import type { RequestReviewFormValues } from "../schemas/requestReviewSchema";

import useStudentAttendanceReview from "../hooks/useStudentAttendanceReview";

const StudentAttendanceReviewSection = () => {
  const t = useTranslations("dashboard.studentAttendanceReview");

  const {
    period,
    setPeriod,
    sessions,
    modalOpen,
    setModalOpen,
    selectedSessionId,
    notice,
    setNotice,
    handleOpenModal,
    handleSubmitReview,
  } = useStudentAttendanceReview();

  const onSubmitReview = (values: RequestReviewFormValues) => {
    const result = handleSubmitReview(values);

    const target = sessions.find((session) => session.id === result.sessionId);

    setNotice(
      t("reviewSentNotice", {
        date: target?.dateLabel ?? "",
        status: t(`status.${result.requestedStatus}`),
      }),
    );
  };

  return (
    <section className="mx-auto w-full max-w-6xl space-y-5 px-6 py-7">
      <StudentAttendanceReviewHeader
        period={period}
        onPeriodChange={setPeriod}
        onRequestReview={() => handleOpenModal()}
      />

      {notice && (
        <p className="rounded-xl bg-[#e5efff] px-4 py-2.5 text-xs font-medium text-[#2563eb]">
          {notice}
        </p>
      )}

      <AttendanceKpiRow data={ATTENDANCE_KPI_BY_PERIOD[period]} />

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <AttendanceMonthCalendar />
        </div>

        <div className="lg:col-span-6">
          <RecentSessionsCard
            sessions={sessions}
            onRequestReview={handleOpenModal}
          />
        </div>
      </div>

      <RequestReviewModal
        open={modalOpen}
        sessions={sessions}
        initialSessionId={selectedSessionId}
        onClose={() => setModalOpen(false)}
        onSubmitReview={onSubmitReview}
      />
    </section>
  );
};

export default StudentAttendanceReviewSection;
