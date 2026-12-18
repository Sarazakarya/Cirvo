import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Text from "@/shared/components/atoms/Text";
import { StudentItem, StudentStatus } from "../types/StudentType";
import { getBarColor, statusBadgeStyle } from "../data/utils";

interface Props {
  students: StudentItem[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
}

const StudentsTable = ({
  students,
  selectedStudentId,
  onSelectStudent,
}: Props) => {
  const t = useTranslations("dashboard.students");

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-xs">{t("table.student")}</TableHead>
            <TableHead className="text-xs">{t("table.cohort")}</TableHead>
            <TableHead className="text-xs">{t("table.mentor")}</TableHead>
            <TableHead className="text-xs">{t("table.attendance")}</TableHead>
            <TableHead className="text-xs">{t("table.late")}</TableHead>
            <TableHead className="text-xs">{t("table.status")}</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {students.map((student) => {
            const isSelected = selectedStudentId === student.id;

            return (
              <TableRow
                key={student.id}
                onClick={() => onSelectStudent(student.id)}
                className={cn(
                  "cursor-pointer transition",
                  isSelected
                    ? "bg-[#dcd8ff] hover:bg-[#d2cdff] dark:bg-[#2a2752] dark:hover:bg-[#322e61]"
                    : "hover:bg-muted/50",
                )}
              >
                <TableCell className="py-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white",
                        student.avatarBg,
                      )}
                    >
                      {student.initials}
                    </span>

                    <div className="min-w-0">
                      <Text
                        size="xs"
                        variant="primary"
                        className="truncate font-semibold"
                      >
                        {student.name}
                      </Text>
                      <Text size="xs" variant="secondary" className="truncate">
                        <span dir="ltr">{student.phone}</span>
                      </Text>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <Text size="xs" variant="primary" className="font-medium">
                    {student.cohort}
                  </Text>
                </TableCell>

                <TableCell>
                  <Text size="xs" variant="primary">
                    {student.mentor}
                  </Text>
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-2">
                    <Text
                      size="xs"
                      variant="primary"
                      className="w-8 font-semibold"
                    >
                      {student.attendanceRate}%
                    </Text>

                    <div className="h-1.5 w-14 overflow-hidden rounded-full bg-muted">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          getBarColor(student.attendanceRate),
                        )}
                        style={{ width: `${student.attendanceRate}%` }}
                      />
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <Text
                    size="xs"
                    variant="primary"
                    className="font-semibold text-[#d97706]"
                  >
                    {student.lateCount}
                  </Text>
                </TableCell>

                <TableCell>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                      statusBadgeStyle[student.status],
                    )}
                  >
                    <span className="size-1.5 rounded-full bg-current" />
                    {t(`status.${student.status}`)}
                  </span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {students.length === 0 && (
        <Text size="sm" variant="secondary" className="py-8 text-center">
          {t("empty")}
        </Text>
      )}
    </div>
  );
};

export default StudentsTable;
