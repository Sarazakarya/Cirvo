import type { ReactNode } from "react";

const PillBadge = ({ children }: { children: ReactNode }) => (
  <span className="ds-bg-brand-soft ds-text-brand inline-flex rounded-full px-3 py-1 text-xs font-medium">
    {children}
  </span>
);

export default PillBadge;
