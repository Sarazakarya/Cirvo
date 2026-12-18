import { cn } from "@/lib/utils/utils";

interface Props {
  label: string;
  value: string | number;
  hint: string;
  hintClassName?: string;
}

const StatTile = ({ label, value, hint, hintClassName }: Props) => (
  <div className="ds-bg-card space-y-2 rounded-xl border border-border p-4 shadow-sm">
    <p className="ds-text-xs ds-text-secondary">{label}</p>
    <p className="ds-text-primary text-2xl leading-none font-bold">{value}</p>
    <p className={cn("ds-text-xs ds-text-secondary", hintClassName)}>{hint}</p>
  </div>
);

export default StatTile;
