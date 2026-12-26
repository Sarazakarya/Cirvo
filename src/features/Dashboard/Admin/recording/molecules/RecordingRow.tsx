import { useLocale, useTranslations } from "next-intl";
import { FileIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import Text from "@/shared/components/atoms/Text";
import type { Recording } from "../types/RecordingType";
import UploadCell from "./UploadCell";
import {
  formatDate,
  formatDuration,
  formatSize,
} from "../data/recordingHelpers";

interface Props {
  recording: Recording;
  onRetry?: (id: string) => void;
}

const RecordingRow = ({ recording, onRetry }: Props) => {
  const t = useTranslations("dashboard.recordings");
  const locale = useLocale();

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <FileIcon />
          <div>
            <Text size="xs" variant="primary" className="font-medium">
              {recording.title}
            </Text>
            <Text size="xs">{formatDate(recording.date, locale)}</Text>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <Text size="xs" variant="primary">
          {recording.host}
        </Text>
      </TableCell>

      <TableCell>
        <Text size="xs" variant="primary">
          {formatDuration(recording.durationMinutes, t)}
        </Text>
      </TableCell>

      <TableCell>
        <Text size="xs" variant="primary">
          {formatSize(recording.sizeMb, t)}
        </Text>
      </TableCell>

      <TableCell>
        <UploadCell recording={recording} />
      </TableCell>

      <TableCell className="text-end">
        {recording.status === "uploaded" && (
          <a
            href={recording.driveUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            {t("actions.openInDrive")}
          </a>
        )}

        {recording.status === "failed" && onRetry && (
          <Button type="button" size="sm" onClick={() => onRetry(recording.id)}>
            {t("actions.retry")}
          </Button>
        )}
      </TableCell>
    </TableRow>
  );
};

export default RecordingRow;
