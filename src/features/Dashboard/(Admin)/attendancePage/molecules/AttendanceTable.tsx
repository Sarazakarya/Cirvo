import { useTranslations } from "next-intl";
import AttendanceTableRow from "./AttendanceTableRow";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Text from "@/shared/components/atoms/Text";
import { AttendanceRow } from "../types/attendancetype";

const COLUMNS = [
  "member",
  "team",
  "scheduled",
  "firstJoin",
  "lateness",
  "connected",
  "disconnects",
  "status",
] as const;

interface Props {
  rows: AttendanceRow[];
}

const AttendanceTable = ({ rows }: Props) => {
  const t = useTranslations("dashboard.attendance");

  return (
    <div className="overflow-x-auto">
      <Table className="min-w-[56rem]">
        <TableHeader>
          <TableRow className="ds-bg-muted">
            {COLUMNS.map((column) => (
              <TableHead key={column} className="ds-text-xs ds-text-secondary">
                {t(`columns.${column}`)}
              </TableHead>
            ))}

            <TableHead className="text-end">
              <Text className="sr-only">{t("columns.actions")}</Text>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={COLUMNS.length + 1}
                className="ds-text-sm ds-text-secondary p-8 text-center"
              >
                {t("empty")}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <AttendanceTableRow key={row.id} row={row} />
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AttendanceTable;