import { useLocale, useTranslations } from "next-intl";
import ConnectedCell from "./ConnectedCell";
import MemberCell from "./MemberCell";
import { AttendanceRow } from "../types/attendancetype";
import { formatClock, toMinutes } from "../data/date";
import StatusChip from "@/features/Home/HomePage/atoms/StatusChip";
import { Button } from "@/components/ui/button";
import { STATUS_VARIANT } from "../data/attendance";

const AttendanceTableRow = ({ row }: { row: AttendanceRow }) => {
  const t = useTranslations("dashboard.attendance");
  const tp = useTranslations("dashboard.people");
  const locale = useLocale();

  const sessionMinutes = toMinutes(row.end) - toMinutes(row.start);

  return (
    <tr className="ds-text-xs ds-text-primary border-t border-border">
      <td className="px-3 py-3">
        <MemberCell
          name={tp(`${row.person}.name`)}
          initials={tp(`${row.person}.initials`)}
          colorClass={row.colorClass}
          role={t(`roles.${row.role}`)}
        />
      </td>

      <td className="px-3 py-3">{t(`teams.${row.team}`)}</td>

      <td className="px-3 py-3 whitespace-nowrap">
        {formatClock(row.start, locale)} – {formatClock(row.end, locale)}
      </td>

      <td className="px-3 py-3 whitespace-nowrap">
        {row.firstJoin ? formatClock(row.firstJoin, locale) : "—"}
      </td>

      <td className="px-3 py-3">{row.lateness}</td>

      <td className="px-3 py-3">
        <ConnectedCell minutes={row.connectedMin} totalMinutes={sessionMinutes} />
      </td>

      <td className="px-3 py-3">{row.disconnects}</td>

      <td className="px-3 py-3">
        <StatusChip variant={STATUS_VARIANT[row.status]}>{t(`statuses.${row.status}`)}</StatusChip>
      </td>

      <td className="px-3 py-3 text-end">
        <Button type="button" variant="outline" size="sm">
          {t("adjust")}
        </Button>
      </td>
    </tr>
  );
};

export default AttendanceTableRow;
