interface Bar {
  label: string;
  value: number;
}

interface Props {
  title: string;
  headline: string;
  productLabel: string;
  description: string;
  bars: Bar[];
}

const BeliefPanel = ({ title, headline, productLabel, description, bars }: Props) => {
  return (
    <div className="rounded-2xl bg-[#0e1535] bg-[radial-gradient(circle_at_85%_0%,rgba(148,163,255,0.35),transparent_45%)] p-6 text-white">
      <p className="text-xs font-semibold text-white/80">{title}</p>
      <h3 className="mt-4 text-lg font-bold sm:text-xl">{headline}</h3>

      <div className="mt-6 grid gap-5 rounded-xl bg-white/5 p-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold">{productLabel}</p>
          <p className="mt-2 text-xs leading-5 text-white/70">{description}</p>
        </div>

        {bars.length > 0 && (
          <div className="space-y-3">
            {bars.map((bar) => (
              <div key={bar.label}>
                <p className="text-[10px] text-white/70">{bar.label}</p>
                <div className="mt-1 h-1.5 rounded-full bg-white/15">
                  <div className="h-full rounded-full bg-info" style={{ width: `${bar.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BeliefPanel;
