import { useState } from "react";
import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import type { AttendanceRecord } from "../api/overView";
import { toYMD } from "../hooks/useOverView";

const AttendanceByDateCard = ({ records }: { records: AttendanceRecord[] }) => {
  const t = useTranslations("dashboard.overview.cards");
  const [date, setDate] = useState(toYMD(new Date()));

  const rows = records.filter((r) => r.local_date === date);

  return (
    <Panel className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Title>{t("attendance")}</Title>

        <input
          type="date"
          value={date}
          max={toYMD(new Date())}
          onChange={(e) => setDate(e.target.value)}
          className="ds-text-primary rounded-lg border border-border bg-transparent px-3 py-1.5 text-xs"
        />
      </div>

      {rows.length === 0 ? (
        <Text className="ds-text-secondary">{t("empty")}</Text>
      ) : (
        <ul className="max-h-64 divide-y divide-border overflow-y-auto">
          {rows.map((r) => (
            <li
              key={`${r.scheduled_session_id}-${r.membership.id}`}
              className="flex justify-between gap-3 py-2"
            >
              <Text className="ds-text-primary">{r.membership.name}</Text>
              <Text className="ds-text-secondary">{r.schedule_name}</Text>
              <Text className="ds-text-secondary">
                {`${r.status}`}
              </Text>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
};

export default AttendanceByDateCard;
