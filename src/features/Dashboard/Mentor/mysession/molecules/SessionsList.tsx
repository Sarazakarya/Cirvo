import { useTranslations } from "next-intl";

import Text from "@/shared/components/atoms/Text";
import SessionRow from "../molecules/SessionRow";
import type { MentorSession } from "../types/SessionType";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";

const SessionsList = ({ sessions }: { sessions: MentorSession[] }) => {
  const t = useTranslations("dashboard.mySessions");

  return (
    <Panel>
      {sessions.length === 0 ? (
        <Text size="sm" isCenter className="py-10">
          {t("empty")}
        </Text>
      ) : (
        <ul className="space-y-3">
          {sessions.map((session) => (
            <SessionRow key={session.id} session={session} />
          ))}
        </ul>
      )}
    </Panel>
  );
};

export default SessionsList;
