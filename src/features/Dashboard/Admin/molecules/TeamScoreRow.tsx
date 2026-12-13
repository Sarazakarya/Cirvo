import { cn } from "@/lib/utils/utils";

interface Props {
  name: string;
<<<<<<< HEAD
  value: number;
  suffix: string; 
=======
  value: number; // %
  suffix: string; // "punctual"
>>>>>>> e50aa6456d848db7cc9598b3b2c4bc371b004f83
  colorClass: string;
}

const TeamScoreRow = ({ name, value, suffix, colorClass }: Props) => (
  <li className="space-y-1.5">
    <div className="flex items-center justify-between gap-2">
      <span className="ds-text-sm ds-text-primary font-medium">{name}</span>
      <span className="ds-text-xs ds-text-secondary">
        <span className="ds-text-primary font-semibold">{value}%</span> {suffix}
      </span>
    </div>

    <div className="ds-bg-muted h-1.5 rounded-full">
      <div
        className={cn("h-full rounded-full", colorClass)}
        style={{ width: `${value}%` }}
      />
    </div>
  </li>
);

export default TeamScoreRow;
