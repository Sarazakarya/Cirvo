import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";

type Variant =
  | "success"
  | "info"
  | "warning"
  | "neutral"
  | "danger"
  | "purple";

const styles: Record<Variant, string> = {
  success: "ds-bg-success-soft ds-text-success",
  info: "ds-bg-info-soft ds-text-info",
  warning: "ds-bg-warning-soft ds-text-warning",
  neutral: "ds-bg-muted ds-text-secondary",
  danger: "bg-red-100 text-red-700",
  purple: "bg-purple-100 text-purple-700",
};

interface Props {
  variant?: Variant;
  children: ReactNode;
}

const StatusChip = ({ variant = "neutral", children }: Props) => (
  <span
    className={cn(
      "ds-text-xs inline-flex shrink-0 items-center rounded-full px-2 py-0.5 font-medium",
      styles[variant],
    )}
  >
    {children}
  </span>
);

export default StatusChip;
