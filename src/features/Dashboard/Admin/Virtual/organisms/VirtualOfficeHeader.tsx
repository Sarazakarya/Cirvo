import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import InviteLinkButton from "./InviteLinkButton";

interface Props {
  workspace: string;
  canInvite: boolean; 
}

const VirtualOfficeHeader = ({ workspace, canInvite }: Props) => {
  const t = useTranslations("dashboard.virtualOffice");

  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-1">
        <h2 className="ds-text-primary text-2xl font-bold">{t("title")}</h2>
        <p className="ds-text-sm ds-text-secondary">{t("subtitle", { workspace })}</p>
      </div>

      <div className="flex items-center gap-2">
        {/* UI only: the camera of the office is not connected yet */}
        <Button type="button" variant="outline" size="lg">
          {t("resetView")}
        </Button>

        {canInvite && <InviteLinkButton />}
      </div>
    </div>
  );
};

export default VirtualOfficeHeader;
