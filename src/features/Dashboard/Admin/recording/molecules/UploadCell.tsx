import { useTranslations } from "next-intl";
import Text from "@/shared/components/atoms/Text";
import type { Recording } from "../types/RecordingType";
import UploadStatusBadge from "./UploadStatusBadge";

const UploadCell = ({ recording }: { recording: Recording }) => {
  const t = useTranslations("dashboard.recordings");

  return (
    <div className="space-y-1.5">
      <UploadStatusBadge
        status={recording.status}
        label={t(`status.${recording.status}`)}
      />

      {(recording.status === "uploading" ||
        recording.status === "retrying") && (
        <div className="bg-muted h-1 w-24 overflow-hidden rounded-full">
          <div
            className="from-brand to-info h-full rounded-full bg-linear-to-r"
            style={{ width: `${recording.progress ?? 0}%` }}
          />
        </div>
      )}

      {recording.status === "uploading" && (
        <Text size="xs">{recording.progress ?? 0}%</Text>
      )}

      {recording.status === "retrying" && (
        <Text size="xs">
          {t("retryInfo", {
            attempt: recording.attempt ?? 1,
            max: recording.maxAttempts ?? 5,
            seconds: recording.nextRetrySeconds ?? 30,
          })}
        </Text>
      )}

      {recording.status === "failed" && (
        <Text size="xs" variant="red">
          {t("errors.driveFull")}
        </Text>
      )}
    </div>
  );
};

export default UploadCell;
