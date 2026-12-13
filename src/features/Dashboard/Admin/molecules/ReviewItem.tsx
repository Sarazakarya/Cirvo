import StatusChip from "@/features/Home/HomePage/atoms/StatusChip";
import SolidAvatar from "../atoms/SolidAvatar";

interface Props {
  name: string;
  initials: string;
  colorClass: string;
  chipLabel: string;
  chipVariant: "info" | "purple" | "warning" | "danger";
  detail: string;
}

const ReviewItem = ({
  name,
  initials,
  colorClass,
  chipLabel,
  chipVariant,
  detail,
}: Props) => (
  <li className="flex items-start gap-3">
    <SolidAvatar initials={initials} colorClass={colorClass} />

    <div className="min-w-0 space-y-1">
      <StatusChip variant={"info"}>{chipLabel}</StatusChip>
      <p className="ds-text-sm ds-text-primary font-semibold">{name}</p>
      <p className="ds-text-xs ds-text-secondary">{detail}</p>
    </div>
  </li>
);

export default ReviewItem;
