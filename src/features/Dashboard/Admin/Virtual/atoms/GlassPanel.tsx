import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";

interface Props {
  children: ReactNode;
  className?: string;
}

const GlassPanel = ({ children, className }: Props) => (
  <div
    className={cn(
      "rounded-xl border border-white/10 bg-[#0c0f2e]/80 text-white shadow-lg backdrop-blur",
      className,
    )}
  >
    {children}
  </div>
);

export default GlassPanel;
