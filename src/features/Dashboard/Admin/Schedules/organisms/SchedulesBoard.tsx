"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import useSchedulesBoard from "../hooks/useSchedulesBoard";
import ScheduleFilterTabs from "../molecules/ScheduleFilterTabs";
import SchedulesSkeleton from "../molecules/SchedulesSkeleton";
import type { WeekDay } from "../types/ScheduleType";
import NewScheduleDialog from "./NewScheduleDialog";
import WeekCalendar from "./WeekCalendar";

interface Props {
  weekDays: WeekDay[];
  orgId?: string;
  timezone?: string;
}

const SchedulesBoard = ({ weekDays, orgId, timezone }: Props) => {
  const t = useTranslations("dashboard.schedules");
  const {
    filter,
    setFilter,
    visibleEvents,
    dialogOpen,
    setDialogOpen,
    addSchedule,
    isLoadingSchedules,
    isCreatingSchedule,
  } = useSchedulesBoard(orgId);

  if (isLoadingSchedules) {
    return <SchedulesSkeleton />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ScheduleFilterTabs value={filter} onChange={setFilter} />

        <Button
          type="button"
          size="lg"
          variant="gradient"
          disabled={isCreatingSchedule}
          onClick={() => setDialogOpen(true)}
        >
          <Plus className="size-4" />
          {t("new")}
        </Button>
      </div>

      <WeekCalendar weekDays={weekDays} events={visibleEvents} />

      <NewScheduleDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreate={addSchedule}
        timezone={timezone}
      />
    </div>
  );
};

export default SchedulesBoard;
