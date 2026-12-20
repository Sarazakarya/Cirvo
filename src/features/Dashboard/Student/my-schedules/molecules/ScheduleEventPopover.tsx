"use client";

import Link from "next/link";
import { Clock, MapPin, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { SCHEDULE_DAYS } from "../data/studentSchedule";
import { StudentScheduleEvent } from "../types/StudentScheduleType";

interface ScheduleEventPopoverProps {
  event: StudentScheduleEvent | null;
  onClose: () => void;
}

const ScheduleEventPopover = ({
  event,
  onClose,
}: ScheduleEventPopoverProps) => {
  const t = useTranslations("dashboard.studentSchedule");

  if (!event) return null;

  const dayMeta = SCHEDULE_DAYS[event.dayIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="ds-bg-card border-border w-full max-w-sm rounded-2xl border p-5 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex rounded-full bg-[#edf5ff] px-2.5 py-0.5 text-[11px] font-medium text-[#2563eb]">
              {t(`days.${dayMeta.key}`)} {dayMeta.dateLabel}{" "}
              {dayMeta.monthLabel}
            </span>

            <Title
              as="h3"
              size="lg"
              variant="primary"
              className="mt-2 font-bold"
            >
              {t(`events.${event.titleKey}`)}
            </Title>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="ds-text-secondary hover:ds-text-primary rounded-lg p-1"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2">
            <Clock className="ds-text-secondary size-4 shrink-0" />
            <Text size="xs" variant="secondary">
              <span dir="ltr">{event.timeRange}</span>
            </Text>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="ds-text-secondary size-4 shrink-0" />
            <Text size="xs" variant="secondary">
              {t(`locations.${event.locationKey}`)}
            </Text>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            className="h-9 rounded-lg px-4 text-xs"
          >
            {t("close")}
          </Button>

          <Button
            asChild
            size="sm"
            className="h-9 rounded-lg bg-[#2563eb] px-4 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
          >
            <Link href="/student/virtual-office">{t("enterOffice")}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleEventPopover;
