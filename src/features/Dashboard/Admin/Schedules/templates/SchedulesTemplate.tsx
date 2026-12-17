import SchedulesBoard from "../organisms/SchedulesBoard";
import SchedulesHeader from "../organisms/SchedulesHeader";
import { getWeekDays } from "../utils/scheduleHelpers";

interface Props {
  timezone: string;
}

const SchedulesTemplate = ({ timezone }: Props) => (
  <div className="mx-auto max-w-6xl space-y-6">
    <SchedulesHeader timezone={timezone} />
    <SchedulesBoard weekDays={getWeekDays(new Date())} />
  </div>
);

export default SchedulesTemplate;
