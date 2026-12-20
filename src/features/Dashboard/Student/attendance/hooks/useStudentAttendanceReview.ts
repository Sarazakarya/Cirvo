import { useState } from "react";

import { INITIAL_RECENT_SESSIONS } from "../data/studentAttendanceReview";

import type { RequestReviewFormValues } from "../schemas/requestReviewSchema";

import type {
  AttendancePeriod,
  RecentSessionItem,
} from "../types/StudentAttendanceReviewType";

const useStudentAttendanceReview = () => {
  const [period, setPeriod] = useState<AttendancePeriod>("this_month");

  const [sessions, setSessions] = useState<RecentSessionItem[]>(
    INITIAL_RECENT_SESSIONS,
  );

  const [modalOpen, setModalOpen] = useState(false);

  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    INITIAL_RECENT_SESSIONS[1]?.id ?? "",
  );

  const [notice, setNotice] = useState<string | null>(null);

  const handleOpenModal = (sessionId?: string) => {
    setSelectedSessionId(sessionId ?? sessions[1]?.id ?? sessions[0]?.id ?? "");

    setModalOpen(true);
  };

  const handleSubmitReview = (values: RequestReviewFormValues) => {
    setSessions((prev) =>
      prev.map((item) =>
        item.id === values.sessionId
          ? { ...item, reviewRequestSent: true }
          : item,
      ),
    );

    return {
      sessionId: values.sessionId,
      requestedStatus: values.requestedStatus,
    };
  };

  return {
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
  };
};

export default useStudentAttendanceReview;
