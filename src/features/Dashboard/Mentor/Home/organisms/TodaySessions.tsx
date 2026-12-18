import { useLocale, useTranslations } from "next-intl";

import SessionItem from "../molecules/SessionItem";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import { SESSION_STATUS_VARIANT, TODAY_SESSIONS } from "../data/mentorHome";

import { formatClock } from "@/features/Dashboard/Admin/attendancePage/data/date";
import StatusChip from "@/features/Home/HomePage/atoms/StatusChip";

import Title from "@/shared/components/atoms/Title";

const TodaySessions = () => {
  const t = useTranslations("dashboard.mentorHome.sessions");
  const tr = useTranslations("dashboard.virtualOffice.rooms");
  const locale = useLocale();

  return (
    <Panel className="space-y-2">
      <Title as="h3" size="sm" variant="primary" className="font-semibold">
        {t("title")}
      </Title>

      <ul>
        {TODAY_SESSIONS.map((session) => (
          <SessionItem
            key={session.id}
            title={t(session.title)}
            slot={t("slot", {
              start: formatClock(session.start, locale),
              end: formatClock(session.end, locale),
              room: tr(session.room),
            })}
            barClass={session.barClass}
            chip={
              <StatusChip variant={SESSION_STATUS_VARIANT[session.status]}>
                {t(`status.${session.status}`)}
              </StatusChip>
            }
          />
        ))}
      </ul>
    </Panel>
  );
};

export default TodaySessions;
