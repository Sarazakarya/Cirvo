"use client";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { cn } from "@/lib/utils/utils";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { statusBadgeMap } from "../data/utils";
import type { StudentAttendanceItem } from "../types/StudentAttendanceType";

interface Props {
  rows: StudentAttendanceItem[];
  onRequestEdit: (student: StudentAttendanceItem) => void;
}

const StudentsAttendanceTable = ({ rows, onRequestEdit }: Props) => {
  const t = useTranslations("dashboard.studentsAttendance");

  return (
    <Card className="ds-bg-card border-border rounded-2xl shadow-xs">
      <CardContent className="p-5">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/60 hover:bg-muted/60">
                <TableHead className="rounded-s-lg text-xs">
                  {t("table.student")}
                </TableHead>

                <TableHead className="text-xs">{t("table.schedule")}</TableHead>

                <TableHead className="text-xs">
                  {t("table.firstJoin")}
                </TableHead>

                <TableHead className="text-xs">{t("table.lateness")}</TableHead>

                <TableHead className="text-xs">
                  {t("table.connected")}
                </TableHead>

                <TableHead className="text-xs">{t("table.status")}</TableHead>

                <TableHead className="rounded-e-lg text-end text-xs">
                  <span className="sr-only">{t("table.action")}</span>
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {rows.length > 0 ? (
                rows.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white",
                            student.avatarBg,
                          )}
                        >
                          {student.initials}
                        </span>

                        <div className="min-w-0">
                          <Title
                            as="h3"
                            size="sm"
                            variant="primary"
                            className="truncate font-semibold"
                          >
                            {student.name}
                          </Title>

                          <Text
                            size="xs"
                            variant="secondary"
                            className="truncate text-[11px]"
                          >
                            {t("roleStudent")}
                          </Text>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell
                      dir="ltr"
                      className="text-xs whitespace-nowrap rtl:text-right"
                    >
                      {student.schedule}
                    </TableCell>

                    <TableCell
                      dir="ltr"
                      className="text-xs whitespace-nowrap rtl:text-right"
                    >
                      {student.firstJoin}
                    </TableCell>

                    <TableCell className="text-xs whitespace-nowrap">
                      {student.latenessMinutes === null
                        ? "—"
                        : student.latenessMinutes === 0
                          ? "0"
                          : t("minutesValue", {
                              count: student.latenessMinutes,
                            })}
                    </TableCell>

                    <TableCell
                      dir="ltr"
                      className="text-xs whitespace-nowrap rtl:text-right"
                    >
                      {student.connectedDuration}
                    </TableCell>

                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
                          statusBadgeMap[student.status],
                        )}
                      >
                        <span className="size-1.5 rounded-full bg-current" />
                        {t(`status.${student.status}`)}
                      </span>
                    </TableCell>

                    <TableCell className="text-end">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => onRequestEdit(student)}
                        className="h-8 rounded-lg px-3 text-xs font-medium whitespace-nowrap"
                      >
                        {student.requestedEdit
                          ? t("requested")
                          : t("requestEdit")}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-40 text-center">
                    <Text size="sm" variant="secondary">
                      No attendance records found.
                    </Text>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentsAttendanceTable;
