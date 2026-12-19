import { cn } from "@/lib/utils/utils";
import { COLOR_CLASSES } from "../data/sessions";
import type { SessionColor } from "../types/SessionType";

const SessionColorBar = ({ color }: { color: SessionColor }) => {
  return (
    <span
      className={cn("h-8 w-1 shrink-0 rounded-full", COLOR_CLASSES[color])}
      aria-hidden="true"
    />
  );
};

export default SessionColorBar;
