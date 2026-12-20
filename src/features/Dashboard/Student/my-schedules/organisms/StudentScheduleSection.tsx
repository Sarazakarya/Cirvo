"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { studentScheduleEvents } from "../data/studentSchedule";
import {
  ScheduleWeekKey,
  StudentScheduleEvent,
} from "../types/StudentScheduleType";

import ScheduleEventPopover from "../molecules/ScheduleEventPopover";
import ScheduleWeekSwitcher from "../molecules/ScheduleWeekSwitcher";
import StudentScheduleCalendar from "../molecules/StudentScheduleCalendar";
const StudentScheduleSection = () => {
  const t = useTranslations("dashboard.studentSchedule");

  const [week, setWeek] = useState<ScheduleWeekKey>("thisWeek");
  const [selectedEvent, setSelectedEvent] =
    useState<StudentScheduleEvent | null>(null);

  const events = studentScheduleEvents.filter((event) => event.week === week);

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

      <StudentScheduleCalendar
        week={week}
        events={events}
        onSelectEvent={setSelectedEvent}
      />

      <ScheduleEventPopover
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
};

export default StudentScheduleSection;
