import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import PanelHeader from "../molecules/PanelHeader";
import { TEAM_SCORES } from "../data/adminOverview";
import TeamScoreRow from "../molecules/TeamScoreRow";

const TeamsComparedCard = () => {
  const t = useTranslations("dashboard.overview.teamsCompared");
  const tt = useTranslations("dashboard.overview.teams");

  return (
    <Panel className="space-y-5">
      <PanelHeader
        title={t("title")}
        action={
          <span className="ds-text-xs ds-text-secondary">{t("period")}</span>
        }
      />

      <ul className="space-y-4">
        {TEAM_SCORES.map((team) => (
          <TeamScoreRow
            key={team.key}
            name={tt(team.key)}
            value={team.value}
            suffix={t("punctual")}
            colorClass={team.color}
          />
        ))}
      </ul>

      <p className="ds-bg-muted ds-text-xs ds-text-secondary rounded-lg p-3">
        {t("note")}
      </p>
    </Panel>
  );
};

export default TeamsComparedCard;
