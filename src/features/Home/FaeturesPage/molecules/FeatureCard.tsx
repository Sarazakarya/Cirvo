import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";

interface Props {
  icon: ReactNode;
  title: string;
  description: string;
  children?: ReactNode;
  className?: string;
}

const FeatureCard = ({
  icon,
  title,
  description,
  children,
  className,
}: Props) => (
  <div
    className={cn(
      "ds-bg-card flex flex-col gap-4 rounded-2xl border border-border p-5 shadow-sm",
      className,
    )}
  >
    <div className="space-y-1.5">
      <div className="flex items-center gap-2.5">
        <span className="ds-bg-brand-soft ds-text-brand flex size-8 items-center justify-center rounded-lg">
          {icon}
        </span>
        <h3 className="ds-text-sm ds-text-primary font-semibold">{title}</h3>
      </div>
      <p className="ds-text-xs ds-text-secondary">{description}</p>
    </div>

    {children}
  </div>
);

export default FeatureCard;
