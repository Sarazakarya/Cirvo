interface Props {
  number: number;
  title: string;
  description: string;
}

const StepCard = ({ number, title, description }: Props) => (
  <div className="bg-muted space-y-2 rounded-xl p-5">
    <p className="ds-text-brand text-2xl font-bold">{number}</p>
    <h3 className="ds-text-primary font-semibold">{title}</h3>
    <p className="ds-text-sm ds-text-secondary">{description}</p>
  </div>
);

export default StepCard;
