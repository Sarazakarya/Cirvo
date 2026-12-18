import Text from "@/shared/components/atoms/Text";
import { HOUR_HEIGHT } from "../data/schedules";

const HourLabel = ({ label }: { label: string }) => {
  return (
    <div className="relative" style={{ height: HOUR_HEIGHT }}>
      <div className="absolute -top-2 end-2">
        <Text size="xs">{label}</Text>
      </div>
    </div>
  );
};

export default HourLabel;
