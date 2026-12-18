import { useTranslations } from "next-intl";
import StatTile from "../molecules/StatTile";
import { STATS } from "../data/mentorHome";

const MentorStats = () => {
  const t = useTranslations("dashboard.mentorHome.stats");

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile
        label={t("presentNow")}
        value={STATS.presentNow}
        hint={t("ofTotal", { total: STATS.total })}
        hintClassName="ds-text-success"
      />
      <StatTile
        label={t("lateToday")}
        value={STATS.lateToday}
        hint={t("afterGrace")}
        hintClassName="ds-text-warning"
      />
      <StatTile
        label={t("attendanceMonth")}
        value={`${STATS.attendanceMonth}%`}
        hint={t("minimum", { value: STATS.minimumAttendance })}
        hintClassName="ds-text-success"
      />
      <StatTile
        label={t("recordings")}
        value={STATS.recordingsThisWeek}
        hint={t("uploadedToDrive")}
      />
    </div>
  );
};

export default MentorStats;
