import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import Title from "@/shared/components/atoms/Title";
import InviteLinkButton from "./InviteLinkButton";

interface Props {
  orgId: string;
  workspace: string;
  canInvite: boolean;
}

const VirtualOfficeHeader = ({ orgId, workspace, canInvite }: Props) => {
  const t = useTranslations("dashboard.virtualOffice");

  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-1">
        <Title as="h1" size="2xl" variant="primary">
          {t("title")}
        </Title>

        <p className="ds-text-sm ds-text-secondary">
          {t("subtitle", { workspace })}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="lg">
          {t("resetView")}
        </Button>

        {canInvite && <InviteLinkButton orgId={orgId} />}
      </div>
    </div>
  );
};

export default VirtualOfficeHeader;
