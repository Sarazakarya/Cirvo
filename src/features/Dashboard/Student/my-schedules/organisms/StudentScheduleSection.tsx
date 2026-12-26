"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ErrorState } from "@/core/ui-states";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { type ScheduleEvent } from "../types/StudentScheduleType";
import type { ScheduleWeekKey } from "../types/StudentScheduleType";
import ScheduleEventPopover from "../molecules/ScheduleEventPopover";
import ScheduleWeekSwitcher from "../molecules/ScheduleWeekSwitcher";
import StudentScheduleSkeleton from "../molecules/StudentScheduleSkeleton";
import StudentScheduleCalendar from "../molecules/StudentScheduleCalendar";
import { useStudentSchedule } from "../hooks/useStudentSchedule";

const StudentScheduleSection = () => {
  const t = useTranslations("dashboard.studentSchedule");
  const [week, setWeek] = useState<ScheduleWeekKey>("thisWeek");
  const [selected, setSelected] = useState<ScheduleEvent | null>(null);
  const { days, events, isPending, isError } = useStudentSchedule(week);

  return (
    <section className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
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

        <ScheduleWeekSwitcher value={week} onChange={setWeek} />
      </div>

      {isPending ? (
        <StudentScheduleSkeleton />
      ) : isError ? (
        <ErrorState />
      ) : (
        <StudentScheduleCalendar
          days={days}
          events={events}
          onSelectEvent={setSelected}
        />
      )}

      <ScheduleEventPopover
        event={selected}
        day={selected ? days[selected.dayIndex] : undefined}
        onClose={() => setSelected(null)}
      />
    </section>
  );
};

export default StudentScheduleSection;
