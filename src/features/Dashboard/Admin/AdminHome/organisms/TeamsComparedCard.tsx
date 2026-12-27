import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import type { AttendanceRecord, Team } from "../api/overView";
import type { Member } from "../hooks/useOverView";

interface Props {
  teams: Team[];
  records: AttendanceRecord[];
  members: Member[];
}

const TeamsComparedCard = ({ teams, members, records }: Props) => {
  const t = useTranslations("dashboard.overview.cards");

  return (
    <Panel className="space-y-4">
      <h2 className="ds-text-primary font-bold">{t("teams")}</h2>

      {teams.length === 0 && (
        <p className="ds-text-xs ds-text-secondary">{t("empty")}</p>
      )}

      {teams.map((team) => {
        const ids = members
          .filter((m) => m.teams?.some((item) => item.id === team.id))
          .map((m) => m.id);
        const rows = records.filter(
          (r) =>
            ids.includes(r.membership.id) &&
            ["on_time", "late", "absent", "partial"].includes(r.status),
        );
        const onTime = rows.filter((r) => r.status === "on_time").length;
        const rate = rows.length ? Math.round((onTime / rows.length) * 100) : 0;

        return (
          <div key={team.id} className="space-y-1">
            <div className="ds-text-xs ds-text-primary flex justify-between">
              <span>{team.name}</span>
              <span>{rate}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-2 rounded-full bg-blue-600"
                style={{ width: `${rate}%` }}
              />
            </div>
          </div>
        );
      })}
    </Panel>
  );
};

export default TeamsComparedCard;