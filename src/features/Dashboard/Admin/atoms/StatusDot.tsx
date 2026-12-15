import { cn } from "@/lib/utils/utils";

const StatusDot = ({ className }: { className: string }) => (
  <span className={cn("size-2 shrink-0 rounded-full", className)} aria-hidden="true" />
);

export default StatusDot;
