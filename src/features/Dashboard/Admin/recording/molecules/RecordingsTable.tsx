import { useTranslations } from "next-intl";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import { COLUMNS } from "../data/recordings";
import RecordingRow from "../molecules/RecordingRow";
import type { Recording } from "../types/RecordingType";

interface Props {
  recordings: Recording[];
  onRetry: (id: string) => void;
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
          {recordings.map((recording) => (
            <RecordingRow
              key={recording.id}
              recording={recording}
              onRetry={onRetry}
            />
          ))}
        </TableBody>
      </Table>
    </Panel>
  );
};

export default RecordingsTable;
