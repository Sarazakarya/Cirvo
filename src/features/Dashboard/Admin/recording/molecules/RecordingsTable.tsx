"use client";

import { useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import EmptyState from "@/core/ui-states/EmptyState";
import { COLUMNS } from "../data/recordings";
import RecordingRow from "../molecules/RecordingRow";
import type { Recording } from "../types/RecordingType";

interface Props {
  recordings: Recording[];
  onRetry?: (id: string) => void;
}

const RecordingsTable = ({ recordings, onRetry }: Props) => {
  const t = useTranslations("dashboard.recordings.columns");

  return (
    <Panel className="overflow-x-auto">
      <Table className="min-w-190">
        <TableHeader>
          <TableRow>
            {COLUMNS.map((column) => (
              <TableHead
                key={column}
                className="ds-text-xs ds-text-secondary text-start font-medium"
              >
                {t(column)}
              </TableHead>
            ))}
            <TableHead />
          </TableRow>
        </TableHeader>

        <TableBody>
          {recordings.length > 0 ? (
            recordings.map((recording) => (
              <RecordingRow
                key={recording.id}
                recording={recording}
                onRetry={onRetry}
              />
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={COLUMNS.length + 1} className="p-0">
                <EmptyState
                  className="min-h-72"
                  message={t("emptyState.message")}
                  title={t("emptyState.title")}
                />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Panel>
  );
};

export default RecordingsTable;
