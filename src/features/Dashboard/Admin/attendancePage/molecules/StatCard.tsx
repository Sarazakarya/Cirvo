import StatusChip from "@/features/Home/HomePage/atoms/StatusChip";
import { StatusChipVariant } from "../types/attendancetype";


interface Props {
  label: string;
  value: number;
  variant: StatusChipVariant;
}

const StatCard = ({ label, value, variant }: Props) => (
  <div className="ds-bg-card space-y-3 rounded-xl border border-border p-4 shadow-sm">
    <StatusChip variant={variant}>{label}</StatusChip>
    <p className="ds-text-primary text-4xl leading-none font-bold">{value}</p>
  </div>
);

export default StatCard;
