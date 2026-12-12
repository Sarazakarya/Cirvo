import StatusDot from "../atoms/StatusDot";

const LegendItem = ({
  label,
  colorClass,
}: {
  label: string;
  colorClass: string;
}) => (
  <span className="ds-text-xs ds-text-secondary flex items-center gap-1.5">
    <StatusDot className={colorClass} />
    {label}
  </span>
);

export default LegendItem;
