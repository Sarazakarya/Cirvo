
import { useLocale, useTranslations } from "next-intl";
import Panel from "@/features/Dashboard/Admin/atoms/Panel";
import Text from "@/shared/components/atoms/Text";
import HourLabel from "../atoms/HourLabel";
import { HOLIDAYS, HOURS } from "../data/schedules";
import DayColumn from "../molecules/DayColumn";
import type { ScheduleEvent, WeekDay } from "../types/ScheduleType";
import { formatHourLabel } from "../utils/scheduleHelpers";

interface Props {
  weekDays: WeekDay[];
  events: ScheduleEvent[];
}

const GRID = "grid grid-cols-[3.5rem_repeat(7,minmax(0,1fr))]";

const WeekCalendar = ({ weekDays, events }: Props) => {
  const t = useTranslations("dashboard.schedules");
  const locale = useLocale();

  return (
    <Panel className="overflow-x-auto p-0 sm:p-0">
      <div className="min-w-190">
        <div className={`${GRID} border-b border-border`}>
          <div />

          {weekDays.map(({ key, date }) => (
            <div key={key} className="border-s border-border py-3 text-center">
              <Text size="xs" variant="primary" className="font-medium">
                {t(`days.${key}`)} {date}
              </Text>
            </div>
          ))}
        </div>

        <div className={GRID}>
          <div>
            {HOURS.map((hour) => (
              <HourLabel
                key={hour}
                label={formatHourLabel(hour, locale)}
              />
            ))}
          </div>

          {weekDays.map((day, index) => (
            <DayColumn
              key={day.key}
              events={events.filter((event) => event.day === index)}
              holidays={HOLIDAYS.filter((holiday) => holiday.day === index)}
            />
          ))}
        </div>
      </div>
    </Panel>
  );
};

export default WeekCalendar;
