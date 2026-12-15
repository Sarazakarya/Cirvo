import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

const PanelHeader = ({ title, subtitle, action }: Props) => (
  <div className="flex flex-wrap items-start justify-between gap-3">
    <div>
      <h3 className="ds-text-sm ds-text-primary font-semibold">{title}</h3>
      {subtitle && (
        <p className="ds-text-xs ds-text-secondary mt-0.5">{subtitle}</p>
      )}
    </div>
    {action}
  </div>
);

export default PanelHeader;
