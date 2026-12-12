import { Phone } from "lucide-react";
import InitialsAvatar, { AvatarTone } from "../atoms/InitialsAvatar";

interface Row {
  name: string;
  initials: string;
  tone: AvatarTone;
  phone: string;
}

interface Props {
  title: string;
  columnLabel: string;
  emptyText: string;
  rows: Row[];
}

const AttendanceListPanel = ({
  title,
  columnLabel,
  emptyText,
  rows,
}: Props) => (
  <div className="space-y-2 rounded-lg border border-border p-2">
    <div className="ds-bg-muted ds-text-xs ds-text-secondary flex items-center justify-between rounded-md px-3 py-2 font-medium">
      <span className="ds-text-primary">{title}</span>
      <span>{columnLabel}</span>
    </div>

    {rows.length === 0 ? (
      <p className="ds-text-xs ds-text-disabled px-3 py-2">{emptyText}</p>
    ) : (
      <ul>
        {rows.map((row) => (
          <li key={row.name} className="flex items-center gap-3 px-3 py-2">
            <InitialsAvatar initials={row.initials} tone={row.tone} />
            <span className="ds-text-xs ds-text-primary flex-1 truncate font-medium">
              {row.name}
            </span>

            <span
              dir="ltr"
              className="ds-text-xs ds-text-brand flex items-center gap-1.5"
            >
              <Phone className="size-3" />
              {row.phone}
            </span>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default AttendanceListPanel;
