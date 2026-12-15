import { useLocale } from "next-intl";
import Panel from "../atoms/Panel";
import AttendanceByDate from "../molecules/AttendanceByDate";
import { formatDate } from "../data/date";

const AttendanceByDateCard = () => {
  const locale = useLocale();

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  } as const;

  return (
    <Panel>
      <AttendanceByDate
        dateLabels={{
          today: formatDate(today, locale, options),
          yesterday: formatDate(yesterday, locale, options),
        }}
      />
    </Panel>
  );
};

export default AttendanceByDateCard;
