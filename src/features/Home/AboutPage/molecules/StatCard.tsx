interface Props {
  value: string;
  label: string;
}

const StatCard = ({ value, label }: Props) => {
  return (
    <div className="bg-card border-border rounded-xl border p-5 text-center shadow-sm">
      <p className="ds-text-brand text-2xl font-bold sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs font-medium text-muted-foreground">{label}</p>
    </div>
  );
};

export default StatCard;
