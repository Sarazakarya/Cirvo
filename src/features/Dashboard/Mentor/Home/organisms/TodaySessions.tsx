import { useLocale, useTranslations } from "next-intl";
import SessionItem from "../molecules/SessionItem";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import Title from "@/shared/components/atoms/Title";
import type { Session } from "../api/mentorHome";

const TodaySessions = ({ sessions }: { sessions: Session[] }) => {
  const t = useTranslations("dashboard.mentorHome.sessions");
  const locale = useLocale();
  const time = (iso: string) =>
    new Date(iso).toLocaleTimeString(locale, { timeStyle: "short" });

  return (
    <Panel className="space-y-2">
      <Title as="h3" size="sm" variant="primary" className="font-semibold">
        {t("title")}
      </Title>

      <ul>
        {sessions.map((s) => (
          <SessionItem
            key={s.scheduled_session_id}
            title={s.schedule_name}
            slot={`${time(s.starts_at)} – ${time(s.ends_at)}`}
            barClass="bg-primary"
            chip={
              <span className="ds-text-secondary text-xs">{s.expected}</span>
            }
          />
        ))}
      </ul>
    </Panel>
  );
};

export default TodaySessions;
