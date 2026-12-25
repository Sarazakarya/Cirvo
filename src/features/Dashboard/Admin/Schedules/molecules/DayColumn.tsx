import { useLocale, useTranslations } from "next-intl";
import HolidayBlock from "../atoms/HolidayBlock";
import { HOUR_HEIGHT, HOURS } from "../data/schedules";
import type { ScheduleEvent } from "../types/ScheduleType";
import {
  formatTime,
  getColorClass,
  getHeight,
  getTop,
} from "../utils/scheduleHelpers";
import CalendarEvent from "./CalendarEvent";

interface Props {
  events: ScheduleEvent[];
  holidays: { start: number; end: number }[];
}

const DayColumn = ({ events, holidays }: Props) => {
  const t = useTranslations("dashboard.schedules");
  const locale = useLocale();

  return (
    <div className="relative border-s border-border">
      {HOURS.map((hour) => (
        <div
          key={hour}
          className="border-b border-border"
          style={{ height: HOUR_HEIGHT }}
        />
      ))}

      {holidays.map(({ start, end }) => (
        <HolidayBlock
          key={start}
          label={t("holiday")}
          top={getTop(start)}
          height={getHeight(start, end)}
        />
      ))}

      {events.map((event) => {
        const title =
          event.title ?? event.memberName ?? event.target ?? "Schedule";
        const colorTarget = event.target ?? "officeHours";

        return (
          <CalendarEvent
            key={event.id}
            title={title}
            timeRange={`${formatTime(event.start, locale)} – ${formatTime(event.end, locale)}`}
            graceLabel={t("grace", { minutes: event.grace })}
            colorClass={getColorClass(colorTarget)}
            top={getTop(event.start) + 2}
            height={getHeight(event.start, event.end) - 4}
          />
        );
      })}
    </div>
  );
};

export default DayColumn;
