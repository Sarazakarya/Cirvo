import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";

interface Props {
  title: string;
  variant: "usual" | "cirvo";
  children: ReactNode;
}

const CompareCard = ({ title, variant, children }: Props) => (
  <div
    className={cn(
      "space-y-6 rounded-2xl border p-6",
      variant === "cirvo"
        ? "border-transparent bg-[#0c0f2e]"
        : "ds-bg-card border-border",
    )}
  >
    <h3
      className={cn(
        "text-center text-sm font-bold",
        variant === "cirvo" ? "text-white" : "ds-text-primary",
      )}
    >
      {title}
    </h3>

    <ul className="space-y-5">{children}</ul>
  </div>
);

export default CompareCard;
