import { useTranslations } from "next-intl";
import ProgressBar from "./ProgressBar";
interface Props {
  minutes: number;
  totalMinutes: number;
}

const ConnectedCell = ({ minutes, totalMinutes }: Props) => {
  const t = useTranslations("dashboard.attendance.duration");

  if (minutes === 0) return <span className="ds-text-secondary">—</span>;

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  const label =
    hours === 0
      ? t("minutes", { minutes: rest })
      : rest === 0
        ? t("hours", { hours })
        : t("hoursMinutes", { hours, minutes: rest });

  return (
    <div className="w-28 space-y-1.5">
      <p className="ds-text-xs ds-text-primary">{label}</p>
      <ProgressBar value={(minutes / totalMinutes) * 100} />
    </div>
  );
};

export default ConnectedCell;
