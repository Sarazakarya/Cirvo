"use client";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils/utils";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { StudentItem } from "../types/StudentType";
import { dayColorMap, statusBadgeMap } from "../data/utils";

interface StudentDetailsPanelProps {
  student: StudentItem | null;
  onOpenReport?: (student: StudentItem) => void;
  onSendMessage?: (student: StudentItem) => void;
}

const StudentDetailsPanel = ({
  student,
  onOpenReport,
  onSendMessage,
}: StudentDetailsPanelProps) => {
  const t = useTranslations("dashboard.students");

  if (!student) return null;

  return (
    <Card className="ds-bg-card sticky top-6 rounded-2xl border-border shadow-xs">
      <CardContent className="p-6">
        <div className="flex items-center gap-3.5">
          <div
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white",
              student.avatarBg,
            )}
          >
            {student.initials}
          </div>

          <div className="min-w-0">
            <Title
              as="h3"
              size="base"
              variant="primary"
              className="truncate font-bold"
            >
              {student.name}
            </Title>

            <Text size="xs" variant="secondary" className="truncate">
              {t("details.subtitle", { cohort: student.cohort })}
            </Text>

            <span
              className={cn(
                "mt-1.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                statusBadgeMap[student.status],
              )}
            >
              <span className="size-1.5 rounded-full bg-current" />
              {t(`status.${student.status}`)}
            </span>
          </div>
        </div>

        <div className="mt-6 divide-y divide-border text-xs">
          <div className="flex items-center justify-between py-2.5">
            <Text size="xs" variant="secondary">
              {t("details.mentor")}
            </Text>
            <Text size="xs" variant="primary" className="font-medium">
              {student.mentor}
            </Text>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <Text size="xs" variant="secondary">
              {t("details.mobile")}
            </Text>
            <Text size="xs" variant="primary" className="font-medium">
              <span dir="ltr">{student.phone}</span>
            </Text>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <Text size="xs" variant="secondary">
              {t("details.joined")}
            </Text>
            <Text size="xs" variant="primary" className="font-medium">
              {student.joinedDate}
            </Text>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <Text size="xs" variant="secondary">
              {t("details.lastSeen")}
            </Text>
            <Text size="xs" variant="primary" className="font-medium">
              {student.lastSeen}
            </Text>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 border-y border-border py-4 text-center">
          <div>
            <Title size="base" variant="green">
              {student.attendanceRate}%
            </Title>
            <Text size="xs" variant="secondary">
              {t("details.attendance")}
            </Text>
          </div>

          <div>
            <Title size="base" variant="primary">
              {student.connectedHours}h
            </Title>
            <Text size="xs" variant="secondary">
              {t("details.connected")}
            </Text>
          </div>

          <div>
            <Title size="base" variant="orange">
              {student.lateCount}
            </Title>
            <Text size="xs" variant="secondary">
              {t("details.late")}
            </Text>
          </div>
        </div>

        <div className="mt-5">
          <Text size="xs" variant="primary" className="font-semibold">
            {t("details.last4Weeks")}
          </Text>

          <div className="mt-3 grid grid-cols-6 gap-1.5">
            {student.last4Weeks.map((day, idx) => (
              <span
                key={`${student.id}-day-${idx}`}
                className={cn("h-4 rounded-[4px]", dayColorMap[day])}
              />
            ))}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-3">
            <Text
              size="xs"
              variant="secondary"
              className="inline-flex items-center gap-1"
            >
              <span className="size-2 rounded-full bg-[#16a36a]" />
              {t("legend.onTime")}
            </Text>

            <Text
              size="xs"
              variant="secondary"
              className="inline-flex items-center gap-1"
            >
              <span className="size-2 rounded-full bg-[#b45309]" />
              {t("legend.late")}
            </Text>

            <Text
              size="xs"
              variant="secondary"
              className="inline-flex items-center gap-1"
            >
              <span className="size-2 rounded-full bg-[#dc2626]" />
              {t("legend.absent")}
            </Text>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          <Button
            asChild
            type="button"
            onClick={() => onOpenReport?.(student)}
            className="h-10 w-full rounded-xl bg-gradient-to-r from-[#6254e7] to-[#3b82f6] text-xs font-semibold text-white shadow-xs hover:opacity-95"
          >
            {t("details.openReport")}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => onSendMessage?.(student)}
            className="h-10 w-full rounded-xl text-xs font-medium"
          >
            {t("details.sendMessage")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentDetailsPanel;
