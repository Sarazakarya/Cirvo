"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/utils";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { AttendancePeriod } from "../types/StudentAttendanceReviewType";

interface StudentAttendanceReviewHeaderProps {
  period: AttendancePeriod;
  onPeriodChange: (period: AttendancePeriod) => void;
  onRequestReview: () => void;
}

const StudentAttendanceReviewHeader = ({
  period,
  onPeriodChange,
  onRequestReview,
}: StudentAttendanceReviewHeaderProps) => {
  const t = useTranslations("dashboard.studentAttendanceReview");

  return (
    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
      <div>
        <Title
          as="h1"
          size="2xl"
          variant="primary"
          className="font-bold tracking-tight"
        >
          {t("title")}
        </Title>

        <Text size="xs" variant="secondary" className="mt-1">
          {t("subtitle")}
        </Text>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Button type="button" onClick={onRequestReview} variant={"gradient"}>
          {t("requestReview")}
        </Button>

        <div className="border-border bg-muted/60 inline-flex items-center rounded-xl border p-0.5">
          {(["this_month", "last_month"] as const).map((key) => {
            const active = period === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => onPeriodChange(key)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium transition",
                  active
                    ? "ds-bg-card ds-text-primary shadow-xs"
                    : "ds-text-secondary hover:ds-text-primary",
                )}
              >
                {t(`periods.${key}`)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StudentAttendanceReviewHeader;
