import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";

interface Props {
  children: ReactNode;
  className?: string;
}

// white box with a border: the base of every dashboard card
const Panel = ({ children, className }: Props) => (
  <section className={cn("ds-bg-card rounded-xl border border-border p-4 shadow-sm sm:p-5", className)}>
    {children}
  </section>
);

export default Panel;
