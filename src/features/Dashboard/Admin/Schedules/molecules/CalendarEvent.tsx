
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";

interface Props {
  title: string;
  timeRange: string;
  graceLabel: string;
  colorClass: string;
  top: number;
  height: number;
}

const CalendarEvent = ({
  title,
  timeRange,
  graceLabel,
  colorClass,
  top,
  height,
}: Props) => {
  return (
    <div
      className={cn("absolute inset-x-1 overflow-hidden rounded-md p-2", colorClass)}
      style={{ top, height }}
    >
      <Text size="xs" variant="white" className="truncate font-semibold">
        {title}
      </Text>

      <Text size="xs" variant="white" className="truncate text-white/80">
        {timeRange}
      </Text>

      <Text size="xs" variant="white" className="truncate text-white/80">
        {graceLabel}
      </Text>
    </div>
  );
};

export default CalendarEvent;
