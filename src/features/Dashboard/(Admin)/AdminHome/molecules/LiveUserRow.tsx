import SolidAvatar from "../atoms/SolidAvatar";
import StatusDot from "../atoms/StatusDot";

interface Props {
  name: string;
  initials: string;
  colorClass: string;
  place: string;
  busy: boolean;
}

const LiveUserRow = ({ name, initials, colorClass, place, busy }: Props) => (
  <li className="flex items-center gap-3">
    <SolidAvatar initials={initials} colorClass={colorClass} />

    <div className="min-w-0 flex-1">
      <p className="ds-text-sm ds-text-primary truncate font-semibold">
        {name}
      </p>
      <p className="ds-text-xs ds-text-secondary truncate">{place}</p>
    </div>

    <StatusDot className={busy ? "bg-warning" : "bg-success"} />
  </li>
);

export default LiveUserRow;
