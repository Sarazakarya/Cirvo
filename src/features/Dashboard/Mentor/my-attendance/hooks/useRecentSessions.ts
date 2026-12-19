import { useTranslations } from "next-intl";
import { recentSessionsList } from "../data/mentorAttendance";

const useRecentSessions = () => {
  const t = useTranslations("dashboard.mentorAttendance");

  const getStatusLabel = (
    status: (typeof recentSessionsList)[number]["status"],
    lateMinutes?: number,
  ) => {
    return status === "late" && lateMinutes
      ? t("status.lateMinutes", { minutes: lateMinutes })
      : t(`status.${status}`);
  };

  return {
    t,
    sessions: recentSessionsList,
    getStatusLabel,
  };
};

export default useRecentSessions;
