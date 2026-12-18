import { useTranslations } from "next-intl";
import StatusDot from "../atoms/StatusDot";

const DriveStatusCard = ({ workspace }: { workspace: string }) => {
  const t = useTranslations("dashboard.shell");

  return (
    <div className="ds-bg-muted space-y-1 rounded-xl p-3">
      <p className="ds-text-xs ds-text-primary flex items-center gap-2 font-semibold">
        <StatusDot className="bg-[var(--color-success)]" />
        {t("driveConnected")}
      </p>
      <p className="ds-text-xs ds-text-secondary">
        {t("driveDescription", { workspace })}
      </p>
    </div>
  );
};

export default DriveStatusCard;
