import { cn } from "@/lib/utils/utils";
import type { SessionStatus } from "../types/SessionType";
import { COLORS } from "../data/utils";

interface Props {
  status: SessionStatus;
  label: string;
}

const SessionStatusBadge = ({ status, label }: Props) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
        COLORS[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
};

export default SessionStatusBadge;
