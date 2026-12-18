"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import useSchedulesBoard from "../hooks/useSchedulesBoard";
import ScheduleFilterTabs from "../molecules/ScheduleFilterTabs";
import type { WeekDay } from "../types/ScheduleType";
import NewScheduleDialog from "./NewScheduleDialog";
import WeekCalendar from "./WeekCalendar";

const SchedulesBoard = ({ weekDays }: { weekDays: WeekDay[] }) => {
  const t = useTranslations("dashboard.schedules");
  const { filter, setFilter, visibleEvents, dialogOpen, setDialogOpen, addSchedule } = useSchedulesBoard();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ScheduleFilterTabs value={filter} onChange={setFilter} />

        <Button type="button" size="lg" variant={"gradient"} onClick={() => setDialogOpen(true)}>
          <Plus className="size-4" />
          {t("new")}
        </Button>
      </div>

      <WeekCalendar weekDays={weekDays} events={visibleEvents} />

      <NewScheduleDialog open={dialogOpen} onOpenChange={setDialogOpen} onCreate={addSchedule} />
    </div>
  );
};

export default SchedulesBoard;
