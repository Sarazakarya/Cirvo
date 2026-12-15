interface Props {
  value: number;
}

const ProgressBar = ({ value }: Props) => (
  <div className="ds-bg-muted h-1.5 w-full rounded-full" role="presentation">
    <div
      className="h-full rounded-full bg-gradient-to-r from-[#7c6cf0] to-[#2f9bff]"
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
);

export default ProgressBar;
