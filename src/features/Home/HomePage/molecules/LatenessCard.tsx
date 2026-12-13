import { useTranslations } from "next-intl";
import StatusChip from "../atoms/StatusChip";

const LatenessCard = () => {
  const t = useTranslations("home.lateness.card");

  const fields = [
    { label: t("scheduled"), value: t("scheduledValue") },
    { label: t("grace"), value: t("graceValue") },
    { label: t("firstJoin"), value: t("firstJoinValue") },
  ];

  return (
    <div className="ds-bg-brand-soft rounded-3xl p-4 sm:p-6">
      <div className="ds-bg-card space-y-4 rounded-2xl border border-border p-4 shadow-sm">
        <div className="grid grid-cols-3 gap-3">
          {fields.map((field) => (
            <div key={field.label} className="space-y-1.5">
              <p className="ds-text-xs ds-text-secondary">{field.label}</p>
              <p className="ds-bg-muted ds-text-sm ds-text-primary rounded-lg px-3 py-2">
                {field.value}
              </p>
            </div>
          ))}
        </div>

        <div className="ds-bg-brand-soft space-y-3 rounded-xl p-4">
          <div className="flex items-start justify-between gap-3">
            <span className="ds-text-primary text-4xl leading-none font-bold">
              5
            </span>
            <StatusChip variant="warning">{t("late")}</StatusChip>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
            <p className="ds-text-xs ds-text-secondary">
              {t("countedMinutes")}
            </p>
            <p className="ds-text-xs ds-text-secondary">{t("formula")}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatenessCard;
