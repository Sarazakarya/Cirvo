import { useLocale, useTranslations } from "next-intl";
import Text from "@/shared/components/atoms/Text";

import type { MentorSession } from "../types/SessionType";
import { formatDayLabel, formatTime } from "../data/sessionHelpers";
import SessionAction from "./SessionAction";
import SessionColorBar from "../atoms/SessionColorBar";
import SessionStatusBadge from "../atoms/SessionStatusBadge";

const SessionRow = ({ session }: { session: MentorSession }) => {
  const t = useTranslations("dashboard.mySessions");
  const locale = useLocale();

  const getSummary = () => {
    if (session.status !== "done")
      return t("summary.expected", { count: session.expected });
    if (session.kind === "office")
      return t("summary.joined", { count: session.attended });
    return t("summary.attended", {
      attended: session.attended,
      total: session.expected,
    });
  };

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-border px-4 py-5">
      <Text size="xs" className="w-14 shrink-0">
        {formatDayLabel(session.date, locale)}
      </Text>

      <SessionColorBar color={session.color} />

      <div className="min-w-0 flex-1 basis-56">
        <Text size="xs" variant="primary" className="font-medium">
          {session.title}
        </Text>
        <Text size="xs">
          {t("timeAndRoom", {
            range: `${formatTime(session.start, locale)} – ${formatTime(session.end, locale)}`,
            room: session.room,
          })}
        </Text>
      </div>

      <Text size="xs" className="shrink-0">
        {getSummary()}
      </Text>

      <div className="ms-auto flex shrink-0 items-center gap-3">
        <SessionStatusBadge
          status={session.status}
          label={t(`status.${session.status}`)}
        />
        <SessionAction session={session} />
      </div>
    </li>
  );
};

export default SessionRow;
