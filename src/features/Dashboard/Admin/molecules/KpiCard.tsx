import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";

interface Props {
  label: string;
  value: number;
  hint: ReactNode;
  featured?: boolean; 
  labelClassName?: string; 
  className?: string;
}

const KpiCard = ({ label, value, hint, featured = false, labelClassName, className }: Props) => (
  <div
    className={cn(
      "flex flex-col justify-between gap-4 rounded-xl border p-4 sm:p-5",
      featured
        ? "border-transparent bg-linear-to-br from-[#2f9bff] via-[#4f86ff] to-[#8b6cff] text-white shadow-md"
        : "ds-bg-card border-border shadow-sm",
      className,
    )}
  >
    <p className={cn("ds-text-sm font-medium", featured ? "text-white/90" : "ds-text-primary", labelClassName)}>
      {label}
    </p>

    <p className="text-4xl leading-none font-bold">{value}</p>

    <p className={cn("ds-text-xs", featured ? "text-white/80" : "ds-text-secondary")}>{hint}</p>
  </div>
);

export default KpiCard;
