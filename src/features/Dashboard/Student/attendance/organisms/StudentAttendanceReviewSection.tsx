"use client";
import { useTranslations } from "next-intl";
import { ErrorState } from "@/core/ui-states";
import AttendanceKpiRow from "../molecules/AttendanceKpiRow";
import AttendanceMonthCalendar from "../molecules/AttendanceMonthCalendar";

import RequestReviewModal from "../molecules/RequestReviewModal";
import RecentSessionsCard from "../molecules/RecentSessionsCard";
import StudentAttendanceReviewHeader from "../molecules/StudentAttendanceReviewHeader";
import useStudentAttendanceReview from "../hooks/useStudentAttendanceReview";
import type { RequestReviewFormValues } from "../schemas/requestReviewSchema";
import AttendanceSkeleton from "../molecules/AttendanceSkeleton";

const StudentAttendanceReviewSection = () => {
  const t = useTranslations("dashboard.studentAttendanceReview");

  const {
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
    handleSubmitReview,
    isPending,
    isError,
  } = useStudentAttendanceReview();

  const onSubmitReview = async (values: RequestReviewFormValues) => {
    await handleSubmitReview(values);

    const target = sessions.find((session) => session.id === values.sessionId);
    if (!target) return;

    setNotice(
      t("reviewSentNotice", {
        date: target.dateLabel,
        status: t(`status.${target.status}`),
      }),
    );
  };

  if (isPending) return <AttendanceSkeleton />;
  if (isError) return <ErrorState />;

  return (
    <section className="space-y-5">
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

      <AttendanceKpiRow data={kpi} />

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
