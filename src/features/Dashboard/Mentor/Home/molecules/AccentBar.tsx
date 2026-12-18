import { cn } from "@/lib/utils/utils";

const AccentBar = ({ colorClass }: { colorClass: string }) => (
  <span className={cn("block h-10 w-1 shrink-0 rounded-full", colorClass)} aria-hidden="true" />
);

export default AccentBar;
