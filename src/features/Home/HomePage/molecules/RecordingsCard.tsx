import { Video } from "lucide-react";
import { useTranslations } from "next-intl";
import StatusChip from "../atoms/StatusChip";
import Text from "@/shared/components/atoms/Text";

const FILES = [
  { key: "standup", status: "uploaded", progress: null },
  { key: "critique", status: "uploading", progress: 60 },
  { key: "office", status: "retrying", progress: 20 },
] as const;

const CHIP_VARIANT = {
  uploaded: "success",
  uploading: "info",
  retrying: "warning",
} as const;

const RecordingsCard = () => {
  const t = useTranslations("home.recordings");

  return (
    <div className="ds-panel-cyan rounded-3xl p-4 sm:p-6">
      <ul className="ds-bg-card space-y-3 rounded-2xl p-4 shadow-sm sm:p-5">
        {FILES.map((file) => (
          <li
            key={file.key}
            className="bg-muted border-border flex items-center gap-3 rounded-xl border p-3"
          >
            {/* icon */}
            <span className="ds-bg-info-soft ds-text-info flex size-9 shrink-0 items-center justify-center rounded-lg">
              <Video className="size-4" />
            </span>

            <div className="min-w-0 flex-1 space-y-1">
              <Text
                size="sm"
                variant="primary"
                className="truncate font-medium"
              >
                {t(`files.${file.key}.name`)}
              </Text>

              <Text
                size="xs"
                className={file.status === "retrying" ? "ds-text-warning" : ""}
              >
                {t(`files.${file.key}.meta`)}
              </Text>

              {file.progress !== null && (
                <div className="bg-brand-100 h-1.5 overflow-hidden rounded-full">
                  <div
                    className="from-brand to-info h-full rounded-full bg-linear-to-r"
                    style={{ width: `${file.progress}%` }}
                  />
                </div>
              )}
            </div>

            {/* status */}
            <StatusChip variant={CHIP_VARIANT[file.status]}>
              {t(`status.${file.status}`)}
            </StatusChip>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecordingsCard;
