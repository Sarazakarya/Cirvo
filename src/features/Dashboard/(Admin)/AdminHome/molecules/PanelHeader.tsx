import Logoimg from "@/features/Home/HomePage/atoms/Logoimg";
import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

const PanelHeader = ({ title, subtitle, action }: Props) => (
  <div className="flex flex-wrap items-start justify-between gap-3">
    <div>
      <Logoimg />
      {subtitle && (
        <p className="ds-text-xs ds-text-secondary mt-0.5">{subtitle}</p>
      )}
    </div>
    {action}
  </div>
);

export default PanelHeader;
