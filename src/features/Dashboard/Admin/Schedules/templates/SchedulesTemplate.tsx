import SchedulesBoard from "../organisms/SchedulesBoard";
import SchedulesHeader from "../organisms/SchedulesHeader";
import { getWeekDays } from "../utils/scheduleHelpers";

interface Props {
  timezone: string;
  orgId?: string;
}

const SchedulesTemplate = ({ timezone, orgId }: Props) => (
  <div>
    <SchedulesHeader timezone={timezone} />
    <SchedulesBoard
      weekDays={getWeekDays(new Date())}
      orgId={orgId}
      timezone={timezone}
    />
  </div>
);

export default SchedulesTemplate;
