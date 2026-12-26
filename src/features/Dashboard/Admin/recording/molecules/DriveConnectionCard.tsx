import { HardDrive } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import Text from "@/shared/components/atoms/Text";
import type { DriveAccount } from "../types/RecordingType";

interface Props {
  isConnected: boolean;
  account: DriveAccount;
  onDisconnect: () => void;
  onConnect: () => void;
  onChangeFolder: () => void;
}

// "Google Drive, connected" + buttons
const DriveConnectionCard = ({
  isConnected,
  account,
  onDisconnect,
  onConnect,
  onChangeFolder,
}: Props) => {
  const t = useTranslations("dashboard.recordings.drive");

  return (
    <Panel className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="ds-bg-info-soft ds-text-info flex size-9 shrink-0 items-center justify-center rounded-lg">
          <HardDrive className="size-4" />
        </span>

        <div>
          <Text size="sm" variant="primary" className="font-medium">
            {isConnected ? t("connectedTitle") : t("disconnectedTitle")}
          </Text>
          <Text size="xs">
            {isConnected
              ? `${account.email} · ${account.folder}`
              : t("disconnectedHint")}
          </Text>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
            isConnected
              ? "bg-green-500/10 text-green-600"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {isConnected ? t("connected") : t("notConnected")}
        </span>

        {isConnected ? (
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onChangeFolder}
            >
              {t("changeFolder")}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onDisconnect}
            >
              {t("disconnect")}
            </Button>
          </>
        ) : (
          <Button type="button" size="sm" onClick={onConnect}>
            {t("connect")}
          </Button>
        )}
      </div>
    </Panel>
  );
};

export default DriveConnectionCard;
